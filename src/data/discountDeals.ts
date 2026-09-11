export interface DiscountDealItem {
  id: string;
  name: string;
  brand: string;
  category: '뷰티·향수' | '테크·리빙' | '건강·식품' | '패션·여행';
  originalPrice: number;
  discountPrice: number;
  discountRate: number; // percentage, e.g. 42
  savedAmount: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  dealBadge: string; // e.g. '🔥 44% 최저가', '⚡ 오늘만 마감', '🎁 선물포장 무료'
  deliveryBadge: string; // e.g. '로켓익일도착', '무료배송'
  recommendFor: string; // e.g. '2030 연인·친구 생일', '부모님 명절 효도'
  articleSlug?: string;
  affiliateLinks: {
    platform: '쿠팡' | '네이버' | '카카오선물하기' | '공식몰';
    url: string;
    isPrimary?: boolean;
  }[];
}

export const DISCOUNT_DEALS: DiscountDealItem[] = [
  {
    id: 'deal-001',
    name: '트래블러스 초이스 모듈형 초경량 압축 여행 파우치 6종 세트',
    brand: 'Traveler\'s Choice',
    category: '패션·여행',
    originalPrice: 48000,
    discountPrice: 26900,
    discountRate: 44,
    savedAmount: 21100,
    rating: 4.8,
    reviewCount: 4320,
    imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=600&q=80',
    dealBadge: '🔥 44% 역대최저가',
    deliveryBadge: '무료배송',
    recommendFor: '국내·해외 여행 준비 및 출장 선물',
    articleSlug: 'travel-gift-recommendations-guide',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-packing-cube', isPrimary: true },
      { platform: '네이버', url: 'https://shopping.naver.com/example-packing-cube' }
    ]
  },
  {
    id: 'deal-002',
    name: '네스프레소 버츄오 팝 캡슐 커피머신 + 시그니처 캡슐 50개 스타터팩',
    brand: 'Nespresso (네스프레소)',
    category: '테크·리빙',
    originalPrice: 219000,
    discountPrice: 129000,
    discountRate: 41,
    savedAmount: 90000,
    rating: 4.9,
    reviewCount: 14200,
    imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80',
    dealBadge: '⚡ 한정수량 41% OFF',
    deliveryBadge: '로켓익일도착',
    recommendFor: '신혼부부 집들이 & 취향 저격 승진선물',
    articleSlug: '40s-spouse-wedding-anniversary-gift-100k',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-nespresso-pop', isPrimary: true },
      { platform: '네이버', url: 'https://shopping.naver.com/example-nespresso-pop' }
    ]
  },
  {
    id: 'deal-003',
    name: '킨토(KINTO) 투고 텀블러 360ml + 스페셜티 드립백 8종 기프트 세트',
    brand: 'KINTO (킨토)',
    category: '테크·리빙',
    originalPrice: 49000,
    discountPrice: 29400,
    discountRate: 40,
    savedAmount: 19600,
    rating: 4.9,
    reviewCount: 5210,
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    dealBadge: '☕ 40% 타임특가',
    deliveryBadge: '선물포장무료',
    recommendFor: '직장동료 이직·입사 축하 및 가벼운 감사선물',
    articleSlug: '20s-colleague-career-gift-under-30k',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-kinto-set', isPrimary: true },
      { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-kinto-set' }
    ]
  },
  {
    id: 'deal-004',
    name: '마샬(Marshall) 엠버튼 II 방수 포터블 블루투스 스피커 (블랙/브라스)',
    brand: 'Marshall (마샬)',
    category: '테크·리빙',
    originalPrice: 289000,
    discountPrice: 189000,
    discountRate: 35,
    savedAmount: 100000,
    rating: 4.9,
    reviewCount: 8900,
    imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80',
    dealBadge: '🏆 35% 공식할인',
    deliveryBadge: '무료배송',
    recommendFor: '연인 생일 및 음악·인테리어 애호가 집들이',
    articleSlug: '40s-spouse-wedding-anniversary-gift-100k',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-marshall-emberton', isPrimary: true },
      { platform: '네이버', url: 'https://shopping.naver.com/example-marshall-emberton' }
    ]
  },
  {
    id: 'deal-005',
    name: '풀리오(Pulio) 무선 종아리 마사지기 V3 듀얼팩 세트',
    brand: 'PULIO (풀리오)',
    category: '건강·식품',
    originalPrice: 179000,
    discountPrice: 119000,
    discountRate: 34,
    savedAmount: 60000,
    rating: 4.9,
    reviewCount: 38200,
    imageUrl: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=600&q=80',
    dealBadge: '👑 부모님 1위 34% OFF',
    deliveryBadge: '로켓익일도착',
    recommendFor: '부모님 환갑·명절 효도 및 서서 일하는 직장인',
    articleSlug: '50s-parents-holiday-gift-over-100k',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-pulio-v3', isPrimary: true },
      { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-pulio' }
    ]
  },
  {
    id: 'deal-006',
    name: '오쏘몰(Orthomol) 이뮨 멀티비타민&미네랄 30일분 + 전용 쇼핑백',
    brand: 'Orthomol (오쏘몰)',
    category: '건강·식품',
    originalPrice: 129000,
    discountPrice: 86000,
    discountRate: 33,
    savedAmount: 43000,
    rating: 4.9,
    reviewCount: 29500,
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    dealBadge: '🔥 33% 직구최저가',
    deliveryBadge: '무료배송',
    recommendFor: '체력 보충이 필요한 시험·야근 지인 및 부모님',
    articleSlug: '50s-parents-holiday-gift-over-100k',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-orthomol', isPrimary: true },
      { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-orthomol' }
    ]
  },
  {
    id: 'deal-007',
    name: '딥티크(Diptyque) 베이(Baies) 클래식 캔들 190g + 윅트리머 세트',
    brand: 'Diptyque (딥티크)',
    category: '뷰티·향수',
    originalPrice: 115000,
    discountPrice: 78000,
    discountRate: 32,
    savedAmount: 37000,
    rating: 4.8,
    reviewCount: 3910,
    imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
    dealBadge: '🕯️ 32% 면세특가',
    deliveryBadge: '선물포장무료',
    recommendFor: '2030 여성 생일 & 신혼부부 고급 집들이',
    articleSlug: '30s-lover-birthday-gift-50k',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-diptyque-candle', isPrimary: true },
      { platform: '네이버', url: 'https://shopping.naver.com/example-diptyque-candle' }
    ]
  },
  {
    id: 'deal-008',
    name: '이솝(Aesop) 어라이벌 트래블 바디 & 헤어 4종 케어 키트',
    brand: 'Aesop (이솝)',
    category: '패션·여행',
    originalPrice: 55000,
    discountPrice: 38500,
    discountRate: 30,
    savedAmount: 16500,
    rating: 4.9,
    reviewCount: 6120,
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    dealBadge: '✈️ 30% 면세완판템',
    deliveryBadge: '로켓익일도착',
    recommendFor: '여행을 앞둔 친구 & 실패 없는 스몰 럭셔리',
    articleSlug: 'travel-gift-recommendations-guide',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-aesop-travel', isPrimary: true },
      { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-aesop-travel' }
    ]
  },
  {
    id: 'deal-009',
    name: '논픽션(NONFICTION) 상탈 크림 핸드크림 & 비건 립밤 듀오 세트',
    brand: 'NONFICTION (논픽션)',
    category: '뷰티·향수',
    originalPrice: 42000,
    discountPrice: 29800,
    discountRate: 29,
    savedAmount: 12200,
    rating: 4.8,
    reviewCount: 8940,
    imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80',
    dealBadge: '🎁 29% 베스트셀러',
    deliveryBadge: '전용쇼핑백동봉',
    recommendFor: '2030 직장동료 생일 & 친구 가벼운 기념선물',
    articleSlug: '20s-colleague-career-gift-under-30k',
    affiliateLinks: [
      { platform: '쿠팡', url: 'https://link.coupang.com/example-nonfiction-duo', isPrimary: true },
      { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-nonfiction-duo' }
    ]
  }
];
