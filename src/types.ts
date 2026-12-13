export type RelationshipCategory = 
  | '전체'
  | '연인'
  | '배우자'
  | '부모님'
  | '자녀'
  | '친구'
  | '직장동료'
  | '선생님';

export type AgeGroupCategory = 
  | '전체'
  | '10대'
  | '20대'
  | '30대'
  | '40대'
  | '50대'
  | '60대 이상';

export type BudgetCategory = 
  | '전체'
  | '3만원 이하'
  | '5만원대'
  | '10만원대'
  | '10만원 이상';

export type OccasionCategory = 
  | '전체'
  | '생일'
  | '기념일'
  | '명절'
  | '입학·졸업'
  | '승진·이직'
  | '집들이'
  | '스승의날'
  | '크리스마스'
  | '답례품'
  | '일상·응원';

export type PostType = 'all' | 'curation' | 'insight' | 'trend' | 'guide';

export interface AffiliateLink {
  key?: string;
  platform: '쿠팡' | '네이버' | '카카오선물하기' | '공식몰' | '브랜드커넥트' | '링크프라이스';
  url: string;
  isPrimary?: boolean;
}

export interface ProductItem {
  checkedAt?: string;
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  summary: string;
  highlightTag: string; // e.g. "센스만점", "실용성 1위", "가성비 탑"
  features: string[];
  affiliateLinks: AffiliateLink[];
}

export interface BodySection {
  id: string;
  title?: string;
  content: string;
  quote?: string;
  tipBox?: {
    title: string;
    description: string;
  };
  productIndex?: number; // link to products array
  image?: { src: string; alt: string; credit?: string; creditUrl?: string }; // 소제목 아래 사진(쓸 권리가 있는 것만)
  links?: { slug: string; label: string; href?: string }[]; // 본문 중간에 넣는 관련 글 링크
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  updatedAt?: string; // 내용을 크게 고쳤을 때 'YYYY-MM-DD'. 비워 두면 빌드가 git 수정 기록으로 계산한다.
  readTimeMinutes: number;
  viewCount: number;
  isFeatured?: boolean;
  isEditorPick?: boolean;
  postType: 'curation' | 'insight' | 'trend' | 'guide';
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  categories: {
    relationship?: RelationshipCategory;
    ageGroup?: AgeGroupCategory;
    budget?: BudgetCategory;
    occasion?: OccasionCategory;
  };
  tags: string[];
  products: ProductItem[];
  bodySections: BodySection[];
  faq?: { q: string; a: string }[];
  relatedSlugs?: string[]; // 연관된 다른 글의 slug — 내부링크 강화용

  seo: {
    metaTitle: string;
    metaDescription: string;
    targetKeywords: string[];
    canonicalUrl: string;
  };
}

export interface FilterState {
  relationship: RelationshipCategory;
  ageGroup: AgeGroupCategory;
  budget: BudgetCategory;
  occasion: OccasionCategory;
  postType: PostType;
  searchQuery: string;
}
