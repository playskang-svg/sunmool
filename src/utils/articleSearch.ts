import type { Article } from '../types';

// 한국어는 "답례품 간식"과 "답례품간식"을 섞어 쓰므로 공백을 지우고 비교한다.
const normalize = (text: string) => text.toLowerCase().replace(/\s+/g, '');

type WeightedField = [text: string, weight: number];

const fieldCache = new WeakMap<Article, WeightedField[]>();

function fieldsOf(article: Article): WeightedField[] {
  const cached = fieldCache.get(article);
  if (cached) return cached;

  const body = article.bodySections
    .map((s) => [s.title, s.content, s.quote, s.tipBox?.title, s.tipBox?.description].filter(Boolean).join(' '))
    .join(' ');
  const products = article.products.map((p) => `${p.name} ${p.brand}`).join(' ');

  const fields: WeightedField[] = [
    [normalize(article.title), 6],
    [normalize(article.tags.join(' ')), 4],
    [normalize(article.subtitle), 3],
    [normalize(article.excerpt), 2],
    [normalize(body), 1],
    [normalize(products), 1],
  ];
  fieldCache.set(article, fields);
  return fields;
}

/**
 * 검색어를 띄어쓰기로 나눈 낱말이 모두 글 어딘가에 있어야 0보다 큰 점수를 준다.
 * 낱말마다 가장 무거운 필드(제목 > 태그 > 부제 > 요약 > 본문)의 가중치를 더한다.
 */
export function scoreArticle(article: Article, query: string): number {
  const terms = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  if (terms.length === 0) return 0;

  const fields = fieldsOf(article);
  let total = 0;
  for (const term of terms) {
    let best = 0;
    for (const [text, weight] of fields) {
      if (weight > best && text.includes(term)) best = weight;
    }
    if (best === 0) return 0;
    total += best;
  }

  if (terms.length > 1 && fields[0][0].includes(normalize(query))) total += 3;
  return total;
}

/** 점수 높은 순, 같으면 원래 순서를 유지한다. */
export function searchArticles(articles: Article[], query: string): Article[] {
  return articles
    .map((article, index) => ({ article, index, score: scoreArticle(article, query) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((r) => r.article);
}
