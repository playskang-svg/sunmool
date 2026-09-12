import type { Article } from '../types';

export const SITE_ORIGIN = 'https://present.tipspedia.kr';

export const HOME_META = {
  title: '선물저널 | Gift Journal - 센스 있는 선물 추천 큐레이션',
  description: 'tipspedia의 선물 추천 큐레이션 매거진 — 관계별·연령별·예산별·상황별 맞춤 선물 가이드 및 트렌드 인사이트',
  url: SITE_ORIGIN,
};

const ARTICLE_PATH = /^\/article\/([^/?#]+)\/?$/;

export const articlePath = (slug: string) => `/article/${slug}`;

export function articleFromLocation(articles: Article[]): Article | null {
  const match = window.location.pathname.match(ARTICLE_PATH);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return articles.find((a) => a.slug === slug) ?? null;
}

// index.html(과 사전렌더한 글 페이지)에 이미 있는 태그의 값만 바꾼다.
export function setHeadMeta({ title, description, url, type }: { title: string; description: string; url: string; type: 'website' | 'article' }) {
  document.title = title;
  const set = (selector: string, attr: 'content' | 'href', value: string) =>
    document.head.querySelector(selector)?.setAttribute(attr, value);
  set('meta[name="description"]', 'content', description);
  set('link[rel="canonical"]', 'href', url);
  set('meta[property="og:title"]', 'content', title);
  set('meta[property="og:description"]', 'content', description);
  set('meta[property="og:url"]', 'content', url);
  set('meta[property="og:type"]', 'content', type);
}
