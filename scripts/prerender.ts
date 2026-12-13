/**
 * vite build 뒤에 글마다 dist/article/<slug>.html을 만든다.
 *
 * 앱은 한 장짜리 index.html로 도는 SPA라서, JS를 돌리지 않는 크롤러(네이버 Yeti, AI 크롤러 등)는
 * 어느 글 주소로 들어와도 빈 껍데기와 홈의 제목·canonical만 본다. 여기서 글마다 제목·설명·
 * canonical·og·구조화 데이터와 본문 텍스트를 미리 박아 두면, JS 없이도 그 글로 읽힌다.
 * 브라우저에서는 React가 #root를 그대로 다시 그리므로 사용자 화면은 앱과 같다.
 *
 * 글 페이지마다 넣는 것 (SEO·AEO·GEO)
 *  - head: title·description·canonical·og(article:*)·twitter·keywords·author
 *  - JSON-LD @graph: WebPage + ImageObject + BreadcrumbList + Article + FAQPage(있을 때) + ItemList(상품이 있을 때)
 *  - 정적 본문: 이동 경로, 대표 이미지, 게시·수정일, 핵심 요약(답변 먼저), 소제목 본문, 소개한 선물, FAQ, 관련 글
 * 사이트 전체로 만드는 것
 *  - dist/sitemap.xml: 글 목록에서 자동 생성(수정일·대표 이미지 포함), public/sitemap.xml의 글 외 주소는 그대로 유지
 *  - dist/llms.txt: AI 검색이 사이트와 글을 한 번에 파악하도록 정리한 목록
 *  - dist/guide/<slug>/index.html: 손으로 만든 시즌 가이드에 빠진 robots·og:locale·이동 경로만 보충
 *
 * 수정일(dateModified)은 git blame으로 글 블록의 마지막 내용 수정일을 구한다. 얕은 clone이면 게시일을 쓴다.
 * firebase.json의 cleanUrls가 /article/<slug> 요청을 article/<slug>.html로 연결한다.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { INITIAL_ARTICLES } from '../src/data/articles';
import { AFFILIATE_DISCLOSURE } from '../src/data/affiliate/catalog';
import type { Article } from '../src/types';

const DIST = 'dist';
const ORIGIN = 'https://present.tipspedia.kr';
const SITE_NAME = '선물저널 · 상상만해도 좋은사이';
const ORG_ID = `${ORIGIN}/#organization`;
const WEBSITE_ID = `${ORIGIN}/#website`;
const LOGO = `${ORIGIN}/og/sunmool-og.jpg`;
const template = readFileSync(`${DIST}/index.html`, 'utf8');

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const paragraphs = (text: string) =>
  text
    .split(/\n{2,}/)
    .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
    .join('');
const articleHref = (slug: string) => `/article/${slug}`;
const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
// replace()의 치환 문자열에서 $가 특수문자로 해석되지 않게 막는다.
const literal = (s: string) => s.replace(/\$/g, '$$$$');
const isoKst = (date: string) => (/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T09:00:00+09:00` : date);
const truncate = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n - 1)}…`);
const uniq = <T,>(xs: T[]) => [...new Set(xs)];

// 템플릿 모양이 바뀌어 치환이 조용히 빠지면 홈 canonical이 그대로 배포된다. 그럴 바엔 빌드를 멈춘다.
function replaceOnce(html: string, pattern: RegExp, replacement: string, label: string) {
  if (!pattern.test(html)) throw new Error(`prerender: index.html에서 ${label}을(를) 찾지 못했다`);
  return html.replace(pattern, replacement);
}

/* ───────────────────────── 수정일 (git blame) ───────────────────────── */

// 글 블록 안에서 내용과 상관없는 줄(조회수·노출 플래그·이미지 주소)은 수정일 계산에서 뺀다.
const IGNORE_FOR_MODIFIED = /^\s*(viewCount|isFeatured|isEditorPick|coverImage|avatar|readTimeMinutes)\s*:/;

function articleModifiedDates(): Map<string, string> {
  const out = new Map<string, string>();
  try {
    const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim();
    if (shallow === 'true') {
      console.warn('prerender: 얕은 clone이라 수정일은 게시일로 대신한다 (checkout fetch-depth: 0 필요)');
      return out;
    }
    // -w: 줄바꿈(CRLF↔LF)·들여쓰기만 바뀐 커밋은 수정으로 세지 않는다. -M: 파일 안에서 자리만 옮긴 줄도 원래 날짜를 유지한다.
    const porcelain = execFileSync('git', ['blame', '-w', '-M', '--line-porcelain', 'src/data/articles.ts'], {
      encoding: 'utf8',
      maxBuffer: 512 * 1024 * 1024,
    });
    let time = 0;
    let slug: string | null = null;
    const latest = new Map<string, number>();
    for (const line of porcelain.split('\n')) {
      if (line.startsWith('author-time ')) {
        time = Number(line.slice('author-time '.length));
        continue;
      }
      if (!line.startsWith('\t')) continue;
      const text = line.slice(1);
      const m = text.match(/^\s*slug:\s*['"`]([^'"`]+)['"`]/);
      if (m) slug = m[1];
      if (!slug || IGNORE_FOR_MODIFIED.test(text) || !text.trim()) continue;
      latest.set(slug, Math.max(latest.get(slug) ?? 0, time));
    }
    for (const [s, t] of latest) out.set(s, new Date((t + 9 * 3600) * 1000).toISOString().slice(0, 10));
  } catch (err) {
    console.warn(`prerender: git blame을 못 읽어 수정일은 게시일로 대신한다 (${(err as Error).message.split('\n')[0]})`);
  }
  return out;
}

const blameDates = articleModifiedDates();
const modifiedOf = (a: Article) => {
  const candidates = [a.publishedAt, a.updatedAt, blameDates.get(a.slug)].filter((d): d is string => Boolean(d));
  return candidates.sort().at(-1)!;
};

/* ───────────────────────── 글 페이지 ───────────────────────── */

const bySlug = new Map(INITIAL_ARTICLES.map((a) => [a.slug, a]));

function relatedOf(article: Article): Article[] {
  const explicit = (article.relatedSlugs ?? []).map((s) => bySlug.get(s)).filter((a): a is Article => Boolean(a));
  if (explicit.length >= 3) return explicit.slice(0, 3);
  const tags = new Set(article.tags);
  const rest = INITIAL_ARTICLES.filter((a) => a.id !== article.id && !explicit.includes(a))
    .map((a) => ({ a, score: a.tags.filter((t) => tags.has(t)).length }))
    .sort((x, y) => y.score - x.score)
    .map(({ a }) => a);
  return [...explicit, ...rest].slice(0, 3);
}

const sectionOf = (a: Article) => {
  const occasion = a.categories.occasion && a.categories.occasion !== '전체' ? a.categories.occasion : null;
  const relationship = a.categories.relationship && a.categories.relationship !== '전체' ? a.categories.relationship : null;
  return occasion ?? relationship ?? '선물 가이드';
};

const keywordsOf = (a: Article) => uniq([...(a.seo.targetKeywords ?? []), ...a.tags]).slice(0, 12);

const plainText = (a: Article) =>
  [a.title, a.subtitle, a.excerpt, ...a.bodySections.flatMap((s) => [s.title ?? '', s.content, s.tipBox?.description ?? ''])]
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

const hasCoupang = (a: Article) =>
  a.products.some((p) => p.affiliateLinks.some((l) => l.platform === '쿠팡')) ||
  a.bodySections.some((s) => s.links?.some((l) => l.href?.includes('link.coupang.com')));

function staticBody(article: Article, modified: string): string {
  const sections = article.bodySections
    .map((sec) => {
      const tip = sec.tipBox ? `<aside><strong>${esc(sec.tipBox.title)}</strong>${paragraphs(sec.tipBox.description)}</aside>` : '';
      const links = sec.links?.length
        ? `<ul>${sec.links.map((l) => `<li><a href="${l.href ?? articleHref(l.slug)}"${l.href?.includes('link.coupang.com') ? ' rel="sponsored nofollow noopener" target="_blank"' : ''}>${esc(l.label)}</a></li>`).join('')}</ul>`
        : '';
      const img = sec.image
        ? `<figure><img src="${esc(sec.image.src)}" alt="${esc(sec.image.alt)}" width="1200" height="800" loading="lazy" decoding="async" style="max-width:100%;height:auto">${sec.image.credit ? `<figcaption>사진: ${esc(sec.image.credit)} / Unsplash</figcaption>` : ''}</figure>`
        : '';
      return `<section>${sec.title ? `<h2>${esc(sec.title)}</h2>` : ''}${img}${paragraphs(sec.content)}${tip}${links}</section>`;
    })
    .join('');
  const related = relatedOf(article)
    .map((a) => `<li><a href="${articleHref(a.slug)}">${esc(a.title)}</a></li>`)
    .join('');
  const faq = article.faq?.length
    ? `<section><h2>자주 묻는 질문</h2>${article.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>`
    : '';
  // 상품은 이름과 한 줄 소개만 둔다. 가격·링크는 바뀌므로 앱 화면(고지 포함)에서만 보여 준다.
  const products = article.products.length
    ? `<section><h2>이 글에서 소개한 선물</h2><ol>${article.products
        .map((p) => `<li><strong>${esc([p.brand, p.name].filter(Boolean).join(' '))}</strong>${p.summary ? ` — ${esc(p.summary)}` : ''}</li>`)
        .join('')}</ol></section>`
    : '';
  const cover = article.coverImage?.trim()
    ? `<figure><img src="${esc(article.coverImage)}" alt="${esc(article.title)}" width="1200" height="630" loading="eager" decoding="async" style="max-width:100%;height:auto"></figure>`
    : '';
  const dateLine =
    modified !== article.publishedAt
      ? `게시 <time datetime="${article.publishedAt}">${esc(article.publishedAt)}</time> · 수정 <time datetime="${modified}">${esc(modified)}</time>`
      : `게시 <time datetime="${article.publishedAt}">${esc(article.publishedAt)}</time>`;
  return `<article class="pr">
<nav aria-label="이동 경로"><a href="/">선물저널</a> › <span>${esc(sectionOf(article))}</span></nav>
<h1>${esc(article.title)}</h1>
<p>${esc(article.subtitle)}</p>
<p>${esc(article.author.name)} · ${dateLine}</p>
${hasCoupang(article) ? `<p class="pr-disclosure"><strong>제휴 고지</strong> ${esc(AFFILIATE_DISCLOSURE)}</p>` : ''}
${cover}
<section class="pr-summary" aria-label="핵심 요약"><h2>핵심 요약</h2>${paragraphs(article.excerpt)}</section>
${sections}
${products}
${faq}
${related ? `<nav aria-label="함께 보면 좋은 글"><h2>함께 보면 좋은 글</h2><ul>${related}</ul></nav>` : ''}
</article>`;
}

function articleGraph(article: Article, modified: string) {
  const url = article.seo.canonicalUrl;
  const image = article.coverImage?.trim();
  const published = isoKst(article.publishedAt);
  const dateModified = isoKst(modified);
  const webPageId = `${url}#webpage`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': webPageId,
      url,
      name: article.seo.metaTitle,
      description: article.seo.metaDescription,
      inLanguage: 'ko-KR',
      isPartOf: { '@id': WEBSITE_ID },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      ...(image ? { primaryImageOfPage: { '@id': `${url}#primaryimage` } } : {}),
      datePublished: published,
      dateModified,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '선물저널', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: article.title, item: url },
      ],
    },
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      isPartOf: { '@id': webPageId },
      mainEntityOfPage: { '@id': webPageId },
      headline: truncate(article.title, 110),
      alternativeHeadline: article.subtitle,
      description: article.seo.metaDescription,
      abstract: article.excerpt,
      ...(image ? { image: { '@id': `${url}#primaryimage` }, thumbnailUrl: image } : {}),
      datePublished: published,
      dateModified,
      author: { '@type': 'Organization', name: article.author.name },
      publisher: {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: '선물저널',
        alternateName: '상상만해도 좋은사이',
        url: `${ORIGIN}/`,
        logo: { '@type': 'ImageObject', url: LOGO },
      },
      articleSection: sectionOf(article),
      keywords: keywordsOf(article).join(', '),
      wordCount: plainText(article).split(' ').length,
      inLanguage: 'ko-KR',
    },
  ];
  if (image) {
    graph.push({
      '@type': 'ImageObject',
      '@id': `${url}#primaryimage`,
      url: image,
      contentUrl: image,
      caption: article.title,
      inLanguage: 'ko-KR',
    });
  }
  if (article.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      isPartOf: { '@id': webPageId },
      inLanguage: 'ko-KR',
      mainEntity: article.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  if (article.products.length) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#gifts`,
      name: `${article.title} — 소개한 선물`,
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: [p.brand, p.name].filter(Boolean).join(' '),
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function articleHeadTags(article: Article, modified: string): string {
  const title = esc(article.seo.metaTitle);
  const description = esc(article.seo.metaDescription);
  return [
    `<meta name="keywords" content="${esc(keywordsOf(article).join(', '))}" />`,
    `<meta name="author" content="${esc(article.author.name)}" />`,
    `<meta property="article:published_time" content="${isoKst(article.publishedAt)}" />`,
    `<meta property="article:modified_time" content="${isoKst(modified)}" />`,
    `<meta property="article:section" content="${esc(sectionOf(article))}" />`,
    ...article.tags.slice(0, 8).map((t) => `<meta property="article:tag" content="${esc(t)}" />`),
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ].join('\n    ');
}

// index.html의 기본 OG 이미지 묶음(og:image ~ twitter:image). 글에 커버 이미지가 있으면 그 이미지로 바꾸고,
// 없으면 기본 이미지(/og/sunmool-og.jpg)를 그대로 둔다.
const DEFAULT_OG_IMAGE_BLOCK = /<meta property="og:image" content="[^"]*" \/>[\s\S]*?<meta name="twitter:image" content="[^"]*" \/>/;

function articleOgImageTags(article: Article): string | null {
  const image = article.coverImage?.trim();
  if (!image) return null;
  const src = esc(image);
  return [
    `<meta property="og:image" content="${src}" />`,
    `<meta property="og:image:secure_url" content="${src}" />`,
    `<meta property="og:image:alt" content="${esc(article.title)}" />`,
    `<meta name="twitter:image" content="${src}" />`,
  ].join('\n    ');
}

// React가 그리기 전 잠깐 보이는 정적 본문이 날것으로 보이지 않게 최소한만 다듬는다.
const PRERENDER_STYLE = `<style>.pr{max-width:760px;margin:0 auto;padding:24px 16px;line-height:1.75;color:#292524;font-family:Pretendard,system-ui,sans-serif}.pr h1{font-size:1.75rem;line-height:1.3}.pr a{color:#78350f}.pr figure{margin:16px 0}.pr-summary{background:#fffbeb;border-radius:12px;padding:12px 16px}</style>`;

function renderArticle(article: Article): string {
  const modified = modifiedOf(article);
  const title = esc(article.seo.metaTitle);
  const description = esc(article.seo.metaDescription);
  const url = esc(article.seo.canonicalUrl);

  let html = template;
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${literal(title)}</title>`, 'title');
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, `$1${literal(description)}$2`, 'meta description');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${literal(url)}$2`, 'canonical');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${literal(title)}$2`, 'og:title');
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${literal(description)}$2`, 'og:description');
  html = replaceOnce(html, /(<meta property="og:type" content=")[^"]*(")/, '$1article$2', 'og:type');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${literal(url)}$2`, 'og:url');
  const ogImageTags = articleOgImageTags(article);
  if (ogImageTags) html = replaceOnce(html, DEFAULT_OG_IMAGE_BLOCK, literal(ogImageTags), 'og:image');
  html = replaceOnce(
    html,
    /<\/head>/,
    literal(`    ${articleHeadTags(article, modified)}\n    ${jsonLd(articleGraph(article, modified))}\n${PRERENDER_STYLE}\n</head>`),
    '</head>',
  );
  html = replaceOnce(html, /<div id="root"><\/div>/, literal(`<div id="root">${staticBody(article, modified)}</div>`), '#root');
  return html;
}

mkdirSync(`${DIST}/article`, { recursive: true });
for (const article of INITIAL_ARTICLES) {
  writeFileSync(`${DIST}/article/${article.slug}.html`, renderArticle(article));
}

/* ───────────────────────── 홈 ───────────────────────── */

// 홈에도 전체 글 링크를 박아 둔다 — JS 없이 들어온 크롤러가 글 주소를 따라갈 수 있게.
const homeList = `<nav class="pr" aria-label="선물저널 전체 글"><h1>선물저널</h1><ul>${INITIAL_ARTICLES.map(
  (a) => `<li><a href="${articleHref(a.slug)}">${esc(a.title)}</a></li>`,
).join('')}</ul></nav>`;
const homeItemList = jsonLd({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${ORIGIN}/#articles`,
  name: '선물저널 전체 글',
  numberOfItems: INITIAL_ARTICLES.length,
  itemListElement: INITIAL_ARTICLES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: a.seo.canonicalUrl, name: a.title })),
});
let home = replaceOnce(template, /<div id="root"><\/div>/, literal(`<div id="root">${homeList}</div>`), '#root');
home = replaceOnce(home, /<\/head>/, literal(`    ${homeItemList}\n${PRERENDER_STYLE}\n</head>`), '</head>');
writeFileSync(`${DIST}/index.html`, home);

/* ───────────────────────── 시즌 가이드 (public/guide) ───────────────────────── */

type Guide = { url: string; title: string; description: string; modified: string | null };
const guides: Guide[] = [];
const guideRoot = `${DIST}/guide`;
if (existsSync(guideRoot)) {
  for (const dir of readdirSync(guideRoot, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const file = `${guideRoot}/${dir.name}/index.html`;
    if (!existsSync(file)) continue;
    let html = readFileSync(file, 'utf8');
    const url = `${ORIGIN}/guide/${dir.name}/`;
    const rawTitle = (html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? dir.name).trim();
    const title = rawTitle.replace(/\s*\|[^|]*$/, '');
    const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
    const modified = html.match(/"dateModified":"([^"]+)"/)?.[1] ?? null;
    guides.push({ url, title, description, modified });

    const extra: string[] = [];
    if (!/<meta name="robots"/.test(html))
      extra.push('<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">');
    if (!/property="og:locale"/.test(html)) extra.push('<meta property="og:locale" content="ko_KR">');
    if (!/property="og:site_name"/.test(html)) extra.push(`<meta property="og:site_name" content="${esc(SITE_NAME)}">`);
    // 제휴 링크 클릭 측정: index.html과 같은 affiliate_click 이벤트 (가이드는 별도 HTML이라 여기서 넣는다)
    const tracker = template.match(/<script>document\.addEventListener\('click'[\s\S]*?<\/script>/)?.[0];
    if (tracker && !/affiliate_click/.test(html) && /gtag\(/.test(html)) extra.push(tracker);
    if (!/BreadcrumbList/.test(html))
      extra.push(
        jsonLd({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: '선물저널', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: title, item: url },
          ],
        }),
      );
    if (extra.length) {
      html = html.replace(/<\/head>/, literal(`${extra.join('')}</head>`));
      writeFileSync(file, html);
    }
  }
}

/* ───────────────────────── sitemap.xml ───────────────────────── */

const xmlEsc = (s: string) => esc(s).replace(/'/g, '&apos;');
const allModified = [...INITIAL_ARTICLES.map(modifiedOf), ...guides.map((g) => g.modified?.slice(0, 10) ?? '')].filter(Boolean).sort();
const publicSitemap = existsSync('public/sitemap.xml') ? readFileSync('public/sitemap.xml', 'utf8') : '';
// 글(/article/)과 홈은 데이터에서 새로 만든다. 그 밖에 손으로 넣은 주소(가이드 등)는 public 쪽 블록을 그대로 살린다.
const keptBlocks = [...publicSitemap.matchAll(/<url>[\s\S]*?<\/url>/g)]
  .map((m) => m[0])
  .filter((b) => {
    const loc = b.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '';
    return loc && !loc.includes('/article/') && loc !== `${ORIGIN}/`;
  });
const keptLocs = new Set(keptBlocks.map((b) => b.match(/<loc>([^<]+)<\/loc>/)![1]));
const guideBlocks = guides
  .filter((g) => !keptLocs.has(g.url))
  .map((g) => `  <url>\n    <loc>${xmlEsc(g.url)}</loc>${g.modified ? `\n    <lastmod>${g.modified.slice(0, 10)}</lastmod>` : ''}\n  </url>`);
const articleBlocks = [...INITIAL_ARTICLES]
  .sort((a, b) => modifiedOf(b).localeCompare(modifiedOf(a)))
  .map((a) => {
    const image = a.coverImage?.trim();
    return `  <url>\n    <loc>${xmlEsc(a.seo.canonicalUrl)}</loc>\n    <lastmod>${modifiedOf(a)}</lastmod>${
      image ? `\n    <image:image><image:loc>${xmlEsc(image)}</image:loc></image:image>` : ''
    }\n  </url>`;
  });
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${ORIGIN}/</loc>
    <lastmod>${allModified.at(-1) ?? ''}</lastmod>
  </url>
${[...articleBlocks, ...keptBlocks.map((b) => `  ${b.trim()}`), ...guideBlocks].join('\n')}
</urlset>
`;
writeFileSync(`${DIST}/sitemap.xml`, sitemap);

/* ───────────────────────── llms.txt (GEO) ───────────────────────── */

const llms = `# ${SITE_NAME}

> 관계·연령·예산·상황별로 선물 고르는 기준과, 선물을 주고받을 때 필요한 생활 정보(카카오톡 선물하기 환불·교환, 답례품, 축하·인사 문구, 청탁금지법 유의점)를 정리한 한국어 선물 매거진입니다.

- 주소: ${ORIGIN}/
- 언어: 한국어(ko-KR)
- 정책·제도 정보는 각 글에 적은 공식 자료(고객센터 도움말, 국민권익위원회 등)를 확인한 날짜 기준입니다. 가격·정책은 바뀔 수 있으니 원문을 함께 확인하세요.
- 일부 글의 상품 링크는 쿠팡 파트너스 등 제휴 링크이며, 구매 시 운영자가 수수료를 받을 수 있습니다. 해당 글 상단에 고지합니다.

## 글 (최근 수정순)

${[...INITIAL_ARTICLES]
  .sort((a, b) => modifiedOf(b).localeCompare(modifiedOf(a)))
  .map((a) => `- [${a.title}](${a.seo.canonicalUrl}): ${a.seo.metaDescription} (수정 ${modifiedOf(a)})`)
  .join('\n')}
${
  guides.length
    ? `\n## 시즌 가이드\n\n${guides.map((g) => `- [${g.title}](${g.url}): ${g.description.replace(/&quot;/g, '"')}`).join('\n')}\n`
    : ''
}`;
writeFileSync(`${DIST}/llms.txt`, llms);

console.log(
  `prerender: 글 ${INITIAL_ARTICLES.length}편 → ${DIST}/article/*.html, 홈 링크 ${INITIAL_ARTICLES.length}개, ` +
    `가이드 ${guides.length}편 보충, sitemap ${INITIAL_ARTICLES.length + keptBlocks.length + guideBlocks.length + 1}개 주소, llms.txt, ` +
    `수정일 git 기준 ${blameDates.size}편`,
);
