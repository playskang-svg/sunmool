import catalogData from './catalog.json';
import type { ProductItem, AffiliateLink } from '../../types';
import type { DiscountDealItem } from '../discountDeals';

type Entry = { key: string; network: string; label: string; url: string; checkedAt: string; product: { id: string; name: string; brand: string; price: number; imageUrl: string; isRocket: boolean; isFreeShipping: boolean } };
const catalog = catalogData as { placements: Record<string, string[]>; entries: Record<string, Entry> };
export const AFFILIATE_DISCLOSURE = '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
export const priceIsFresh = (checkedAt?: string) => !!checkedAt && Date.now() - Date.parse(checkedAt) < 86400000;

function entriesFor(id: string) {
  return (catalog.placements[id] || []).map(key => catalog.entries[key]).filter(Boolean);
}
function linksFor(entries: Entry[]): AffiliateLink[] {
  return entries.map((entry, i) => ({ key: entry.key, platform: entry.network === 'coupang' ? '쿠팡' : entry.network === 'brandconnect' ? '브랜드커넥트' : '링크프라이스', url: entry.url, isPrimary: i === 0 }));
}
export function resolveProduct(product: ProductItem): ProductItem | null {
  const entries = entriesFor(product.id);
  const entry = entries[0];
  if (!entry) return null;
  return { ...product, name: entry.product.name, brand: entry.product.brand, summary: '선물 취향과 사용 목적을 고려해 고른 상품입니다. 구매 전 판매처의 옵션과 구성을 확인하세요.', features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'], highlightTag: '판매처 연결', price: entry.product.price, imageUrl: entry.product.imageUrl, originalPrice: undefined, rating: 0, reviewCount: 0, checkedAt: entry.checkedAt, affiliateLinks: linksFor(entries) };
}
export function resolveDeal(deal: DiscountDealItem): DiscountDealItem | null {
  const entries = entriesFor(deal.id);
  const entry = entries[0];
  if (!entry) return null;
  return { ...deal, name: entry.product.name, brand: entry.product.brand, discountPrice: entry.product.price, originalPrice: 0, discountRate: 0, savedAmount: 0, rating: 0, reviewCount: 0, imageUrl: entry.product.imageUrl, dealBadge: '상품 정보 확인', deliveryBadge: entry.product.isRocket ? '로켓배송 상품' : entry.product.isFreeShipping ? '무료배송 상품' : '배송 조건은 판매처에서 확인', checkedAt: entry.checkedAt, affiliateLinks: linksFor(entries) };
}
