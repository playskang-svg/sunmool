/**
 * vite build 뒤에 글마다 dist/article/<slug>.html을 만든다.
 *
 * 앱은 한 장짜리 index.html로 도는 SPA라서, JS를 돌리지 않는 크롤러(네이버 Yeti 등)는
 * 어느 글 주소로 들어와도 빈 껍데기와 홈의 제목·canonical만 본다. 여기서 글마다 제목·설명·
 * canonical·og·구조화 데이터와 본문 텍스트를 미리 박아 두면, JS 없이도 그 글로 읽힌다.
 * 브라우저에서는 React가 #root를 그대로 다시 그리므로 사용자 화면은 앱과 같다.
 *
 * firebase.json의 cleanUrls가 /article/<slug> 요청을 article/<slug>.html로 연결한다.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { INITIAL_ARTICLES } from '../src/data/articles';
import type { Article } from '../src/types';

const DIST = 'dist';
const template = readFileSync(`${DIST}/index.html`, 'utf8');

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const paragraphs = (text: string) =>
  text
    .split(/\n{2,}/)
    .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
    .join('');
const articleHref = (slug: string) => `/article/${slug}`;

// 템플릿 모양이 바뀌어 치환이 조용히 빠지면 홈 canonical이 그대로 배포된다. 그럴 바엔 빌드를 멈춘다.
function replaceOnce(html: string, pattern: RegExp, replacement: string, label: string) {
  if (!pattern.test(html)) throw new Error(`prerender: index.html에서 ${label}을(를) 찾지 못했다`);
  return html.replace(pattern, replacement);
}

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

function staticBody(article: Article): string {
  const sections = article.bodySections
    .map((sec) => {
      const tip = sec.tipBox ? `<aside><strong>${esc(sec.tipBox.title)}</strong>${paragraphs(sec.tipBox.description)}</aside>` : '';
      const links = sec.links?.length
        ? `<ul>${sec.links.map((l) => `<li><a href="${l.href ?? articleHref(l.slug)}">${esc(l.label)}</a></li>`).join('')}</ul>`
        : '';
      return `<section>${sec.title ? `<h2>${esc(sec.title)}</h2>` : ''}${paragraphs(sec.content)}${tip}${links}</section>`;
    })
    .join('');
  const related = relatedOf(article)
    .map((a) => `<li><a href="${articleHref(a.slug)}">${esc(a.title)}</a></li>`)
    .join('');
  const faq = article.faq?.length
    ? `<section><h2>자주 묻는 질문</h2>${article.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>`
    : '';
  return `<article class="pr">
<p><a href="/">선물저널</a></p>
<h1>${esc(article.title)}</h1>
<p>${esc(article.subtitle)}</p>
<p>${esc(article.author.name)} · ${esc(article.publishedAt)}</p>
${paragraphs(article.excerpt)}
${sections}
${faq}
${related ? `<nav aria-label="함께 보면 좋은 글"><h2>함께 보면 좋은 글</h2><ul>${related}</ul></nav>` : ''}
</article>`;
}

function faqJsonLd(article: Article) {
  if (!article.faq?.length) return '';
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }).replace(/</g, '\\u003c');
  return `\n<script type="application/ld+json">${json}</script>`;
}

// React가 그리기 전 잠깐 보이는 정적 본문이 날것으로 보이지 않게 최소한만 다듬는다.
const PRERENDER_STYLE = `<style>.pr{max-width:760px;margin:0 auto;padding:24px 16px;line-height:1.75;color:#292524;font-family:Pretendard,system-ui,sans-serif}.pr h1{font-size:1.75rem;line-height:1.3}.pr a{color:#78350f}</style>`;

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
  ]
    .join('\n    ')
    .replace(/\$/g, '$$$$');
}

function renderArticle(article: Article): string {
  const title = esc(article.seo.metaTitle);
  const description = esc(article.seo.metaDescription);
  const url = esc(article.seo.canonicalUrl);
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seo.metaDescription,
    image: [article.coverImage],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: { '@type': 'Organization', name: article.author.name },
    publisher: { '@type': 'Organization', name: '선물저널' },
    mainEntityOfPage: article.seo.canonicalUrl,
  }).replace(/</g, '\\u003c');

  let html = template;
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, 'title');
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, `$1${description}$2`, 'meta description');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'canonical');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`, 'og:title');
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`, 'og:description');
  html = replaceOnce(html, /(<meta property="og:type" content=")[^"]*(")/, '$1article$2', 'og:type');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url');
  const ogImageTags = articleOgImageTags(article);
  if (ogImageTags) html = replaceOnce(html, DEFAULT_OG_IMAGE_BLOCK, ogImageTags, 'og:image');
  html = replaceOnce(
    html,
    /<\/head>/,
    `<script type="application/ld+json">${jsonLd}</script>${faqJsonLd(article)}\n${PRERENDER_STYLE}\n</head>`,
    '</head>',
  );
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${staticBody(article)}</div>`, '#root');
  return html;
}

mkdirSync(`${DIST}/article`, { recursive: true });
for (const article of INITIAL_ARTICLES) {
  writeFileSync(`${DIST}/article/${article.slug}.html`, renderArticle(article));
}

// 홈에도 전체 글 링크를 박아 둔다 — JS 없이 들어온 크롤러가 글 주소를 따라갈 수 있게.
const homeList = `<nav class="pr" aria-label="선물저널 전체 글"><h1>선물저널</h1><ul>${INITIAL_ARTICLES.map(
  (a) => `<li><a href="${articleHref(a.slug)}">${esc(a.title)}</a></li>`,
).join('')}</ul></nav>`;
let home = replaceOnce(template, /<div id="root"><\/div>/, `<div id="root">${homeList}</div>`, '#root');
home = replaceOnce(home, /<\/head>/, `${PRERENDER_STYLE}\n</head>`, '</head>');
writeFileSync(`${DIST}/index.html`, home);

console.log(`prerender: 글 ${INITIAL_ARTICLES.length}편 → ${DIST}/article/*.html, 홈에 링크 ${INITIAL_ARTICLES.length}개`);
