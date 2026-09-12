import { resolveProduct } from './affiliate/catalog';
import { Article } from '../types';

const ARTICLE_DRAFTS: Article[] = [
  {
    id: 'art-001',
    slug: '30s-boyfriend-birthday-gift-50k',
    title: '30대 남자 애인 생일선물 10만원 이하 호불호 없는 실속템 고르는 법',
    subtitle: '과하지 않으면서 센스 넘치는 브랜드 아이템과 구매 가이드',
    excerpt: '30대 남성에게 10만원 이하 예산으로 선물할 때 가장 중요한 것은 "내 돈 주고 사긴 애매하지만 남이 사주면 매일 쓰는 프리미엄 일상템"입니다. 향과 사용 습관을 고려해 고를 수 있는 상품을 소개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-03-08',
    readTimeMinutes: 5,
    viewCount: 14280,
    isFeatured: true,
    isEditorPick: true,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '연인',
      ageGroup: '30대',
      budget: '전체',
      occasion: '생일',
    },
    tags: ['30대남자선물', '남친생일선물', '10만원 이하선물', '직장인남성', '스몰럭셔리'],
    seo: {
      metaTitle: '[2026 최신] 30대 남자 애인 생일선물 10만원 이하 실속 추천 고르는 법 | 선물저널',
      metaDescription: '30대 남자친구 생일선물 10만원 이하 고민 종결! 록시땅 쎄드라 샤워 젤, 이솝 룸스프레이 등 실용성과 브랜드 가치를 모두 갖춘 인기 큐레이션.',
      targetKeywords: ['30대 남자 애인 생일선물 10만원 이하', '남친 생일선물 5만원', '30대 남자친구 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/30s-boyfriend-birthday-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '30대 남성이 진짜로 원하는 10만원 이하 선물의 조건',
        content: '30대는 이미 본인에게 필요한 취향의 옷이나 전자기기를 직접 구매하는 경제력이 갖춰진 시기입니다. 따라서 어설픈 잡화보다는 매일 출근하거나 샤워할 때 "선물해준 사람의 센스"를 떠올릴 수 있는 뷰티/그루밍, 데스크테리어 제품이 가장 높은 만족도를 보입니다.',
        quote: '"내 돈으로 5만원짜리 핸드워시나 쉐이빙 제품을 사기엔 망설여지지만, 선물로 받으면 매일 아침 기분 좋게 씁니다."',
        tipBox: {
          title: '에디터의 실패 없는 구매 팁',
          description: '의류나 신발은 사이즈와 취향 편차가 크므로 10만원 이하 선물로는 피하는 것이 좋습니다. 대신 고급스러운 향이나 피부 진정 효과가 검증된 브랜드 제품을 선택하세요.'
        }
      },
      {
        id: 'sec-2',
        title: '선물저널 추천 큐레이션 라인업',
        content: '아래 추천 상품들은 판매처에서 확인한 상품명과 옵션을 기준으로 연결했습니다. 가격·재고·포장 구성은 구매 전에 다시 확인하세요.',
      }
    ],
    products: [
      {
        id: 'prod-001',
        name: "록시땅 쎄드라 샤워 젤",
        brand: "록시땅",
        price: 33000,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: "https://ads-partners.coupang.com/image1/SL8Tnm0fHjDdunP3SKFQNYMq42CMt8-z8lpZzGB_pcB6H1MqjFDMUfrEIuoZj3wJwxTMx5Ub0ByElF8HmZAjTo9GA4oHS0D2i44w3P4j5p17JSIi51_ULe0BDZwhMBJjZnqR6_t5e1adIO87z3HZ5UctTdPOi40GtATbtGUxoKjjUcrx8Z4gL93yFYDwZv10s1J6OrlPeUlm6aroS8cvMR1h1Ko8Epp02CPVBgb05mnxbW2YMUfIfsH01qS8N8WLc8x4k48i_OINOfmBPoajuOgnUpm5QeR-T592egROr6c-zwF6HLRnq6zTBvdPqrI5cseCMrYSk6g6YdtA4UepelxB24CV58DYLTn8jAfYzC0IXgFzTSI9KqyPWjURvxo5tn3EVfMmEg0N2R1A5ieP7ZHIKwSRmIWci9Hy41IKMJad-8860za7c8zCGCEa4w3V57pkZA1tEmLOkm9eFqmxKAzd6QIx4dTbD9-0NdLVIdc1z4ierBrP_uDKSLIpwwm9UmdBQd7p74qSkDbkKZ_wFwoot1G5b1z2h4SzBTwQ650nuFFgSg-MivpPrHekMhAGfkYrK8jGydGjhLXQxSpgKfszrrSUzwJVGiGNAeD1shfZG5M=",
        summary: "판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.",
        highlightTag: "판매처 연결",
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      },
      {
        id: 'prod-002',
        name: '이솝(Aesop) 올루스 아로마틱 룸 스프레이 100ml',
        brand: 'Aesop (이솝)',
        price: 59000,
        originalPrice: 65000,
        rating: 4.8,
        reviewCount: 1890,
        imageUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
        summary: '퇴근 후 지친 공간을 숲속 휴식처로 바꿔주는 시더우드 & 감귤류 베이스의 감성 룸스프레이.',
        highlightTag: '감성 선물',
        features: ['지속력 높은 천연 에센셜 오일', '감각적인 인테리어 오브제 효과', '호불호 없는 시그니처 우디 향'],
        affiliateLinks: []
      },
      {
        id: 'prod-003',
        name: '오비키(Orbitkey) 레더 키 오거나이저 (블랙 사피아노)',
        brand: 'Orbitkey (오비키)',
        price: 52000,
        originalPrice: 58000,
        rating: 4.8,
        reviewCount: 940,
        imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
        summary: '찰랑거리는 열쇠 소음과 차 키 스크래치를 완벽히 방지하는 스마트 키 파우치.',
        highlightTag: '실용성 최고',
        features: ['천연 탑그레인 소가죽 마감', '최대 7개 키 깔끔 수납', '미니멀한 직장인 남성 필수템'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-002',
    slug: '50s-parents-holiday-gift-over-100k',
    title: '50대 부모님 명절·환갑 선물 10만원 이상 실패 없는 효도템 리스트',
    subtitle: '체면과 건강, 실용성까지 모두 챙긴 프리미엄 효도 선물 큐레이션',
    excerpt: '부모님 명절이나 생신에는 "진짜 좋은 것을 받았다"는 자부심과 실제 건강 관리에 도움이 되는 검증된 브랜드가 정답입니다. 10만원 이상 예산대에서 만족도가 극대화되는 큐레이션을 공개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-03-05',
    readTimeMinutes: 6,
    viewCount: 22890,
    isFeatured: true,
    isEditorPick: true,
    postType: 'curation',
    author: {
      name: '김도윤 에디터',
      role: '시니어 & 웰니스 스페셜리스트',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '부모님',
      ageGroup: '50대',
      budget: '10만원 이상',
      occasion: '명절',
    },
    tags: ['부모님선물', '50대선물', '명절선물세트', '10만원이상', '효도선물', '홍삼'],
    seo: {
      metaTitle: '[2026 최신] 50대 부모님 명절선물 10만원 이상 BEST 효도 아이템 | 선물저널',
      metaDescription: '50대 60대 부모님 명절 및 생신 선물 가이드. 정관장 에브리타임 로얄, 풀리오 종아리 마사지기 등 부모님이 감동하는 베스트 선물 추천.',
      targetKeywords: ['50대 부모님 명절선물 10만원 이상', '부모님 명절선물', '50대 부모님 생신선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/50s-parents-holiday-gift-over-100k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '부모님이 속으로 가장 바라는 선물의 본질',
        content: '부모님께 "뭐 필요하세요?"라고 물으면 십중팔구 "필요 없다, 돈 아껴라"고 하십니다. 하지만 동년배 모임에서 자랑할 수 있는 신뢰성 높은 브랜드와, 매일 쑤시고 피로한 몸을 풀어주는 헬스케어 기기는 받아보셨을 때 표정부터 달라집니다.',
        quote: '"어머니들 계모임에서 \'우리 딸/아들이 명절에 이거 보냈더라\' 하며 자랑할 수 있는 브랜드 인지도가 매우 중요합니다."',
      }
    ],
    products: [
      {
        id: 'prod-004',
        name: '정관장 홍삼정 에브리타임 리미티드 세트 (30포+쇼핑백)',
        brand: '정관장 (한국인삼공사)',
        price: 119000,
        originalPrice: 135000,
        rating: 4.9,
        reviewCount: 15420,
        imageUrl: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=600&q=80',
        summary: '부모님 선물계의 영원한 클래식. 6년근 프리미엄 홍삼 농축액 100% 스틱.',
        highlightTag: '부동의 1위',
        features: ['식약처 인정 면역력 증진 및 피로개선', '고급 보자기/쇼핑백 동봉', '휴대 간편한 스틱형 포장'],
        affiliateLinks: []
      },
      {
        id: 'prod-005',
        name: '풀리오(Pulio) 무선 종아리 마사지기 V3 듀얼팩',
        brand: 'PULIO (풀리오)',
        price: 139000,
        originalPrice: 179000,
        rating: 4.9,
        reviewCount: 38200,
        imageUrl: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=600&q=80',
        summary: '퇴근 후나 가사노동 후 붓고 저린 종아리를 손으로 쥐어짜듯 풀어주는 효도 가전의 정석.',
        highlightTag: '효도 극찬템',
        features: ['강력한 2.6L 에어펌프 주무름', '3단 온열 찜질 기능', '무선으로 집안 어디서든 자유로운 착용'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-003',
    slug: '20s-colleague-career-gift-under-30k',
    title: '20대 직장동료 입사·이직 축하선물 3만원 이하 센스 넘치는 웰컴템',
    subtitle: '받는 사람도 주는 사람도 부담 없는 오피스 라이프 꿀템 모음',
    excerpt: '팀원이나 입사 동기에게 너무 비싼 선물은 자칫 부담이 됩니다. 3만원 미만으로 센스 있게 "우리 팀에 온 걸 환영해요" 메시지를 전달할 수 있는 데스크 & 티타임 아이템을 소개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-03-02',
    readTimeMinutes: 4,
    viewCount: 9850,
    isFeatured: false,
    isEditorPick: true,
    postType: 'curation',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 컬처 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '직장동료',
      ageGroup: '20대',
      budget: '3만원 이하',
      occasion: '승진·이직',
    },
    tags: ['직장동료선물', '이직선물', '입사축하', '3만원이하', '데스크테리어', '오피스'],
    seo: {
      metaTitle: '[2026 최신] 20대 직장동료 이직/입사 축하선물 3만원 이하 BEST | 선물저널',
      metaDescription: '20대 동료, 입사 동기를 위한 3만원 이하 부담 없는 축하 선물 추천. 논픽션 핸드크림, 킨토 투고보틀 등 실용적인 오피스 아이템.',
      targetKeywords: ['20대 직장동료 입사선물 3만원 이하', '이직 축하선물', '직장동료 선물 추천'],
      canonicalUrl: 'https://present.tipspedia.kr/article/20s-colleague-career-gift-under-30k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '동료 선물은 "오피스 데일리 퀄리티"를 높여주는 것이 핵심',
        content: '하루 8시간 이상 머무는 사무실 자리에서 매일 손이 가는 핸드크림이나 물병은 마주칠 때마다 고마운 마음을 되새기게 해줍니다.',
      }
    ],
    products: [
      {
        id: 'prod-006',
        name: '논픽션(NONFICTION) 상탈 크림 핸드크림 50ml + 기프트 쇼핑백',
        brand: 'NONFICTION (논픽션)',
        price: 23000,
        originalPrice: 25000,
        rating: 4.8,
        reviewCount: 8940,
        imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80',
        summary: '2030 직장인 파우치 필수템. 은은한 샌달우드와 베티버 향의 고보습 핸드크림.',
        highlightTag: '트렌드 1위',
        features: ['끈적임 없는 실키한 마무리', '감각적인 타이포그래피 튜브 디자인', '공식 기프트 박스/쇼핑백 제공'],
        affiliateLinks: []
      },
      {
        id: 'prod-007',
        name: "킨토 투고보틀 360ml",
        brand: "KINTO (킨토)",
        price: 23900,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: "https://ads-partners.coupang.com/image1/pDrtTB5O4nqDNgTVpEkhj6by3KgqWneBqCAk_k3q_itqHwRzy-ubtRiZWTkZpMO29gxmd59BCrCB9EJ82ty6G8l1O8PG-Rb7ynsJhHlxzH2qIK-n_6h5iFTTjliK7-6n4N0Xr_-wWZ36llmL3aJ5nlApS6Rj4gMtX5Ho5AZgx4_hR0eScXtYEycIqmXOkeMY8IrcO7qbfXtiOJV_0PGHik6O7Wn-GYdq0aYz1pjliN0yLdfhxgyj_SL5EjLXqpGvT0T59WGyu8lfBEh0avAQh7Di4P3mt89-okbTWtpUobenK2zamnpXAxnyVHfPY5wr8xSR63Okl-rzBKtHuP9xqGFZFvoaiPji63w1tJCPVoZ1Jqu9jij6zD3hRTNnCpFoGA7Oc0XvjZhBqQaVqU7GepWu6dUsT0yqDNqatHOtpooP7HNHKfuocl2x16DUTewRbubfGFIS4ntxElDhQzVfH3LqA6aZlu53yxUBbKitNNnTho7alV_DjWf886Ii0FVz6zMK1CZ-YctKUJE9eiiqGY9c0uNy6dFZ04Dt40CDbd7j13iEST_d_4I=",
        summary: "판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.",
        highlightTag: "판매처 연결",
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-004',
    slug: 'newlywed-housewarming-gifts-50k-100k',
    title: '신혼부부 집들이 선물 5만원대~10만원대 감성 인테리어 & 리빙템 BEST',
    subtitle: '휴지나 세제 대신 신혼집 무드를 한 층 높여주는 센스 있는 셀렉션',
    excerpt: '신혼부부 집들이에 흔한 생필품 대신 집의 분위기를 바꿔주는 감성 조명과 프리미엄 테이블웨어는 영원히 기억에 남는 선물이 됩니다.',
    coverImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-28',
    readTimeMinutes: 5,
    viewCount: 16700,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '친구',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '집들이',
    },
    tags: ['집들이선물', '신혼부부선물', '5만원대선물', '인테리어조명', '테이블웨어'],
    seo: {
      metaTitle: '[2026] 신혼부부 집들이 선물 5만원대~10만원대 감성 인테리어 픽 | 선물저널',
      metaDescription: '신혼부부 집들이 선물 추천. 렉슨 미나 무드등, 사브르 커트러리 세트 등 인테리어와 실용성을 모두 갖춘 인기 집들이 큐레이션.',
      targetKeywords: ['신혼부부 집들이 선물', '집들이선물 5만원대', '센스있는 집들이선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/newlywed-housewarming-gifts-50k-100k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '신혼부부 집들이 선물의 황금률: "겹쳐도 좋은 것" or "포인트 오브제"',
        content: '신혼부부는 이미 냄비, 가전 등 필수품을 갖춰둔 경우가 많습니다. 따라서 여러 개 있어도 좋은 무드등이나, 홈카페 분위기를 내는 커트러리가 가장 안전합니다.',
      }
    ],
    products: [
      {
        id: 'prod-008',
        name: '렉슨(LEXON) 미나 M 무선 충전 LED 무드등 버섯 조명 LH64',
        brand: 'LEXON (렉슨)',
        price: 58000,
        originalPrice: 68000,
        rating: 4.8,
        reviewCount: 7600,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
        summary: '침실 협탁이나 식탁 위 감성을 책임지는 9가지 컬러 체인지 무선 램프.',
        highlightTag: '집들이 1위',
        features: ['IPX4 생활방수 지원', 'C타입 및 무선충전 가능', '컴팩트하고 세련된 알루미늄 바디'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-005',
    slug: 'teachers-day-gratitude-tea-set-under-30k',
    title: '선생님 스승의 날·감사 선물 3만원 이하 청탁금지법 안심 수제 티 & 핸드케어',
    subtitle: '마음은 깊게, 부담은 가볍게 전하는 정갈하고 품격 있는 감사 선물',
    excerpt: '유치원·어린이집·학원 및 학교 선생님께 감사 인사를 전할 때 가장 고민되는 법적 한도와 부담감. 3만원 이하로 정성을 가득 담아내는 감성 프리미엄 세트를 큐레이션했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-24',
    readTimeMinutes: 4,
    viewCount: 11200,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 에티켓 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '선생님',
      ageGroup: '40대',
      budget: '3만원 이하',
      occasion: '스승의날',
    },
    tags: ['선생님선물', '스승의날', '3만원이하', '감사선물', '티세트', '청탁금지법안심'],
    seo: {
      metaTitle: '[2026] 선생님 감사 선물 3만원 이하 추천 BEST 3 | 선물저널',
      metaDescription: '선생님 스승의날 및 연말 감사 선물 3만원 이하 큐레이션. 오설록 프리미엄 티 세트 등 정중하고 센스 있는 추천.',
      targetKeywords: ['선생님 스승의날 선물 3만원 이하', '선생님 감사선물', '스승의날 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/teachers-day-gratitude-tea-set-under-30k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '목을 많이 쓰는 직업 특성을 고려한 맞춤형 배려',
        content: '수업과 상담으로 목 피로도가 높은 선생님들께 따뜻한 블렌딩 티나 도라지배 농축 스틱은 가장 진정성 있는 감동을 선사합니다.',
      }
    ],
    products: [
      {
        id: 'prod-009',
        name: '오설록(OSULLOC) 프리미엄 마스터 블렌드 티 컬렉션 8종',
        brand: 'OSULLOC (오설록)',
        price: 28000,
        originalPrice: 32000,
        rating: 4.9,
        reviewCount: 12100,
        imageUrl: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80',
        summary: '제주 자연의 향기를 담은 8가지 고급 블렌디드 티백 선물세트.',
        highlightTag: '스테디셀러',
        features: ['화려한 일러스트 북 패키지', '카페인 부담 없는 허브티 구성 포함', '쇼핑백 동봉'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-006',
    slug: '2026-gift-trend-report-small-luxury',
    title: '2026 선물 트렌드 리포트: 실패 없는 "스몰 럭셔리"와 "경험형 큐레이션"',
    subtitle: '빅데이터와 검색 키워드로 분석한 올해 가장 주목받는 기프트 소비 패턴',
    excerpt: '고물가 기조 속에서 5~10만원대의 니치 향수, 바디케어, 호텔 애프터눈티 등 "작지만 확실한 사치"를 선물하는 스몰 럭셔리가 대세로 자리 잡았습니다. 최신 데이터와 선물 심리를 분석합니다.',
    coverImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-03-09',
    readTimeMinutes: 7,
    viewCount: 31400,
    isFeatured: true,
    isEditorPick: true,
    postType: 'trend',
    author: {
      name: '정현우 디렉터',
      role: '선물저널 편집장 & 트렌드 애널리스트',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '전체',
      ageGroup: '전체',
      budget: '5만원대',
      occasion: '전체',
    },
    tags: ['선물트렌드', '스몰럭셔리', '선물인사이트', '2026소비트렌드', '카카오선물하기'],
    seo: {
      metaTitle: '[트렌드 리포트] 2026 선물 키워드 분석과 실패 없는 스몰 럭셔리 전략 | 선물저널',
      metaDescription: '선물저널 편집장이 전하는 2026 선물 소비 트렌드. 가치 소비와 감성 브랜딩, 카카오 선물하기 인기 순위 변동 추이 심층 분석.',
      targetKeywords: ['2026 선물 트렌드', '선물 추천 사이트', '스몰럭셔리 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/2026-gift-trend-report-small-luxury',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '물건보다 "기분 좋은 감각"을 선물하는 시대',
        content: '최근 1년간 팁스피디아 및 선물저널 검색 트렌드 데이터에 따르면, 단순 실용 가전이나 의류보다 "이솝, 르라보, 탬버린즈, 딥티크"와 같은 후각·촉각 중심의 감각 브랜딩 제품 검색량이 전년 대비 42% 증가했습니다.',
        quote: '"스몰 럭셔리는 선물하는 이에게는 합리적인 비용으로 체면을 세워주고, 받는 이에게는 일상에서 프리미엄을 경험하게 해주는 최적의 교집합입니다."',
        tipBox: {
          title: '2026 핵심 선물 공식',
          description: '1. 카테고리는 소모품(핸드케어/입욕제/티)으로 부담을 줄이고, 2. 브랜드는 해당 영역의 최상위 브랜드를 고르며, 3. 포장 패키징의 완성도를 검증할 것.'
        }
      }
    ],
    products: []
  },
  {
    id: 'art-007',
    slug: 'gift-wrapping-card-message-etiquette-guide',
    title: '선물의 품격을 결정하는 포장과 손편지 메시지 에티켓 20선',
    subtitle: '평범한 선물도 감동의 추억으로 바꾸는 상황별 카드 문구 템플릿',
    excerpt: '선물의 값어치는 상자를 여는 3초와 함께 동봉된 카드 한 줄에서 결정됩니다. 관계별(연인, 부모님, 직장 상사, 친구)로 바로 복사해서 사용할 수 있는 정제된 축하 문구를 공유합니다.',
    coverImage: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-03-01',
    readTimeMinutes: 5,
    viewCount: 18450,
    isFeatured: false,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 에티켓 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '전체',
      ageGroup: '전체',
      budget: '전체',
      occasion: '기념일',
    },
    tags: ['선물카드문구', '선물메시지', '축하문구', '선물포장', '매거진에티켓'],
    seo: {
      metaTitle: '선물 카드 메시지 문구 모음 & 포장 에티켓 가이드 | 선물저널',
      metaDescription: '부모님, 연인, 직장동료에게 전하는 감동적인 선물 카드 문구 20선. 어색하지 않고 센스 넘치는 축하 글귀 템플릿 모음.',
      targetKeywords: ['선물 카드 문구', '선물 메시지', '축하 편지 문구'],
      canonicalUrl: 'https://present.tipspedia.kr/article/gift-wrapping-card-message-etiquette-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '진심이 전달되는 카드 작성의 3원칙',
        content: '첫째, 받는 사람의 구체적인 노력이나 고마웠던 순간을 한 가지 언급하세요. 둘째, 선물을 고를 때 상상했던 받는 이의 모습을 적으세요. 셋째, 앞으로의 건강과 행복을 기원하는 간결한 마무리로 맺으세요.',
        quote: '"선물은 물건이 아니라, 내가 당신을 생각하며 보낸 시간의 증거입니다."',
      }
    ],
    products: []
  },
  {
    id: 'art-008',
    slug: '40s-spouse-wedding-anniversary-gift-100k',
    title: '40대 부부 결혼기념일 선물 10만원대 실용과 로맨스를 모두 잡은 셀렉션',
    subtitle: '오랜 시간 함께한 배우자에게 고마움과 설렘을 다시 선물하는 방법',
    excerpt: '결혼 연차가 쌓일수록 형식적인 꽃다발보다는 실생활에서 매일 배우자의 피로를 덜어주고 삶의 질을 높여주는 고급 생활가전 및 뷰티 디바이스가 최고의 기념일 선물이 됩니다.',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-02-20',
    readTimeMinutes: 6,
    viewCount: 15300,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '배우자',
      ageGroup: '40대',
      budget: '10만원대',
      occasion: '기념일',
    },
    tags: ['결혼기념일선물', '40대부부', '와이프선물', '남편선물', '10만원대선물'],
    seo: {
      metaTitle: '[2026] 40대 배우자 결혼기념일 선물 10만원대 추천 BEST | 선물저널',
      metaDescription: '40대 남편, 아내 결혼기념일 선물 가이드. 에이지알 뷰티 디바이스, 호텔 스파 바우처 등 센스 있는 10만원대 큐레이션.',
      targetKeywords: ['40대 결혼기념일 선물', '와이프 결혼기념일 선물 10만원대', '남편 기념일선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/40s-spouse-wedding-anniversary-gift-100k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '40대 배우자 선물: 일상의 회복을 돕는 셀프케어',
        content: '가사와 육아, 사회생활로 지친 배우자에게 가장 큰 감동은 "당신의 젊음과 휴식을 응원한다"는 메시지입니다.',
      }
    ],
    products: [
      {
        id: 'prod-010',
        name: '메디큐브(medicube) 에이지알 부스터 프로 미니 뷰티 디바이스',
        brand: 'medicube (메디큐브)',
        price: 168000,
        originalPrice: 220000,
        rating: 4.8,
        reviewCount: 19800,
        imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
        summary: '기초 스킨케어 흡수율을 7배 높여주는 홈 에스테틱 탄력 광채 케어 디바이스.',
        highlightTag: '여성 선호 1위',
        features: ['광채·탄력·모공 케어 올인원', '간편한 C타입 무선 충전', '인체공학적 밀착 헤드 디자인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-009',
    slug: 'travel-gift-recommendations-guide',
    title: '센스 있는 국내·해외 여행선물 BEST — 공항 면세점 & 귀국 답례품 추천 큐레이션',
    subtitle: '흔한 기념품 대신 받는 사람이 진짜 감동하는 프리미엄 여행 기프트 가이드',
    excerpt: '여행을 다녀온 후 가족, 연인, 직장동료에게 전할 선물이 고민되시나요? 캐리어 무게 부담 없이 전하는 센스 만점 여행선물과 면세점 필수 쇼핑 리스트를 소개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-03-09',
    readTimeMinutes: 5,
    viewCount: 16840,
    isFeatured: true,
    isEditorPick: true,
    postType: 'curation',
    author: {
      name: '이지우 수석 에디터',
      role: '선물저널 글로벌 트래블 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '친구',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '기념일',
    },
    tags: ['여행선물', '해외여행선물', '면세점선물', '직장동료답례품', '여행기념품', '스몰럭셔리'],
    seo: {
      metaTitle: '[2026] 센스 있는 여행선물 추천 BEST | 공항 면세점 & 귀국선물 가이드 - 선물저널',
      metaDescription: '여행 다녀와서 줄 센스 있는 선물 추천! 직장동료용 가성비 간식부터 연인·가족용 면세점 스몰 럭셔리까지.',
      targetKeywords: ['여행선물', '여행선물 추천', '해외여행 귀국선물', '면세점 선물 리스트'],
      canonicalUrl: 'https://present.tipspedia.kr/article/travel-gift-recommendations-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '여행선물 실패 없는 3가지 황금률',
        content: '첫째, 부피가 크고 깨지기 쉬운 장식품(인형, 유리 조각상 등)은 피하세요. 둘째, 회사 동료나 지인들에게는 호불호 없는 개별 포장 프리미엄 디저트나 핸드크림이 가장 환영받습니다. 셋째, 현지의 독특한 원료나 스토리가 담긴 로컬 브랜드를 선택하세요.',
        quote: '"여행선물의 본질은 여행지에서 그 사람을 떠올렸다는 따뜻한 기억의 공유입니다."',
        tipBox: {
          title: '에디터 팁: 캐리어 공간과 무게 절약 노하우',
          description: '액체류는 기내 반입 규정을 확인하고, 공항 면세점 픽업 또는 모바일 사전 주문을 활용하면 여행 중 무겁게 들고 다닐 필요가 없습니다.'
        }
      },
      {
        id: 'sec-2',
        title: '선물저널 선정 여행선물 베스트 셀렉션',
        content: '여행 중 사용할 세면용품과 출발 전 짐 정리에 쓸 압축 파우치를 골랐습니다. 구매 전 용량과 구성을 확인하세요.',
      }
    ],
    products: [
      {
        id: 'prod-011',
        name: '이솝(Aesop) 어라이벌 트래블 키트 4종 세트',
        brand: 'Aesop (이솝)',
        price: 49000,
        originalPrice: 55000,
        rating: 4.9,
        reviewCount: 6120,
        imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
        summary: '여행 중 지친 피부와 모발에 생기를 불어넣는 기내 반입 가능한 감성 어메니티 세트.',
        highlightTag: '면세점 완판템',
        features: ['샴푸·컨디셔너·바디클렌저·바디밤 50ml 4종', '기내 반입 규격 파우치 동봉', '상쾌한 보태니컬 아로마'],
        affiliateLinks: []
      },
      {
        id: 'prod-012',
        name: "아크디 여행용 압축파우치 7종 세트",
        brand: "아크디",
        price: 23600,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: "https://ads-partners.coupang.com/image1/eS6kawTNSosomts6eXZmh9-ux7f-xZA8a3pWJpkHmcqajwNbcZjLegj6Gmzh2z8-fyI-2wdurSViBa3RCvYOBd2WUZhyBOzFAILZYTqFQrVhglW5tr0bsjEuS0CkFpAlBzpOJWhc6iefFVCFM03dOi_1eGzrZEvA1r8N1d9DncrMzgT4RmIj44JeeW0uFjbdLKPJuFmOFDrlx2UN3_8u6wn4V5LW7fUCpOA_vFL_nMutl0SVeVdzh8NaQzn2_txi8ZeLy5z6Yy5ppiEQ44hS8JlIhQqMGwkIHFQaVFm7_LWqv8KY5ZS0dcbSyB0qiefhIiCt7lILY-fbHV01uFKfFW1yxZz23NHDHMmW4kOOrQ5tPbmimM992PMAioI7hzf9uXXc8Wdv9jbHG5Mr7pqDN9uCwp9gq01wlXX0gufM8ueOg01FqnhtIousUj6T-21eS3lSkS5Sh1I11F2EtUPcGL-mz2PXa-p1XwKMUpZ2pV0yKJnuH7SjzNELMqFZKa2Zf66SNfktZf-IigEHSjxkFLzfSESqwRQC",
        summary: "판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.",
        highlightTag: "판매처 연결",
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-010',
    slug: '60s-parents-chuseok-gift-10man',
    title: '60대 이상 부모님 추석 선물 10만원대 용돈 대신 드리는 건강 효도템',
    subtitle: '해마다 반복되는 명절 용돈 고민, 이번엔 건강까지 챙기는 선물로',
    excerpt: '60대 이상 부모님께는 봉투에 담는 용돈보다 매일 꺼내 드시는 건강식품 하나가 더 오래 기억에 남습니다. 추석 전 마지막 주문 타이밍까지 고려한 10만원대 효도 선물을 큐레이션했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: true,
    isEditorPick: true,
    postType: 'curation',
    author: {
      name: '김도윤 에디터',
      role: '시니어 & 웰니스 스페셜리스트',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '부모님',
      ageGroup: '60대 이상',
      budget: '10만원대',
      occasion: '명절',
    },
    tags: ['추석선물', '부모님추석선물', '60대부모님선물', '명절용돈대신선물', '홍삼선물세트'],
    seo: {
      metaTitle: '[2026] 60대 이상 부모님 추석 선물 10만원대 BEST 효도템 | 선물저널',
      metaDescription: '추석이 코앞! 60대 이상 부모님께 용돈 대신 드리는 10만원대 건강 선물 추천. 매일 챙겨 드실 수 있는 효도 아이템 큐레이션.',
      targetKeywords: ['60대 부모님 추석선물 10만원대', '부모님 명절 용돈 대신 선물', '추석 부모님 건강선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/60s-parents-chuseok-gift-10man',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '용돈 봉투보다 오래가는 것',
        content: '매년 명절마다 반복되는 "용돈이냐 선물이냐" 고민, 사실 정답은 함께 챙기는 것입니다. 다만 봉투는 그 자리에서 쓰이고 잊히지만, 매일 아침 한 포씩 챙겨 드시는 건강식품은 부모님이 매일 자녀를 떠올리게 만듭니다. 60대 이상 부모님께는 소화가 편하고 꾸준히 드실 수 있는 형태를 고르는 것이 핵심입니다.',
        quote: '"용돈은 쓰고 나면 남는 게 없지만, 매일 챙겨 먹는 홍삼 한 포는 볼 때마다 자식 생각이 난다고 하시더라고요."',
        tipBox: {
          title: '에디터의 명절 배송 팁',
          description: '추석 연휴(2026년 9월 24일~26일) 직전에는 택배 물량이 몰려 배송이 지연되기 쉽습니다. 늦어도 연휴 시작 3~4일 전에는 주문을 마치는 것이 안전합니다.'
        }
      }
    ],
    products: [
      {
        id: 'prod-004',
        name: '정관장 홍삼정 에브리타임 리미티드 세트 (30포+쇼핑백)',
        brand: '정관장 (한국인삼공사)',
        price: 119000,
        originalPrice: 135000,
        rating: 4.9,
        reviewCount: 15420,
        imageUrl: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=600&q=80',
        summary: '부모님 선물계의 영원한 클래식. 6년근 프리미엄 홍삼 농축액 100% 스틱.',
        highlightTag: '부동의 1위',
        features: ['식약처 인정 면역력 증진 및 피로개선', '고급 보자기/쇼핑백 동봉', '휴대 간편한 스틱형 포장'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-011',
    slug: 'colleague-boss-chuseok-gift-50k',
    title: '직장 상사·거래처 추석 명절선물 5만원대 부담없이 센스있게 고르는 법',
    subtitle: '너무 저렴해도, 너무 과해도 부담스러운 그 사이 예산의 정석',
    excerpt: '직속 상사나 거래처에 보내는 명절 선물은 사적인 취향보다 무난한 실용성이 우선입니다. 받는 사람 모두에게 안전한 5만원대 명절 선물 구성을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: true,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 에티켓 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '직장동료',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '명절',
    },
    tags: ['추석선물', '직장상사선물', '거래처명절선물', '5만원대선물', '회사명절선물'],
    seo: {
      metaTitle: '[2026] 직장 상사·거래처 추석 명절선물 5만원대 추천 | 선물저널',
      metaDescription: '눈치 보이는 상사·거래처 명절선물, 5만원대로 실패 없이 준비하는 법. 커피 세트 등 호불호 없는 실용적인 추천 아이템.',
      targetKeywords: ['직장상사 추석선물', '거래처 명절선물 5만원대', '회사 추석선물 추천'],
      canonicalUrl: 'https://present.tipspedia.kr/article/colleague-boss-chuseok-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '명절 선물은 취향이 아니라 무난함의 영역',
        content: '직장 상사나 거래처 담당자에게 보내는 선물은 나의 취향을 드러내는 자리가 아닙니다. 향이 강한 뷰티 제품이나 개인 취향을 많이 타는 품목보다, 사무실에서도 부담 없이 나눠 마실 수 있는 커피류나 다과류처럼 누구에게 줘도 무난한 카테고리가 안전합니다.',
        tipBox: {
          title: '실수하기 쉬운 포인트',
          description: '여러 명에게 같은 선물을 돌려야 한다면 가격보다 포장 상태와 유통기한을 먼저 확인하세요. 명절 성수기에는 재고 소진이 빨라 발주가 밀리는 경우가 많습니다.'
        }
      }
    ],
    products: [
      {
        id: 'deal-003',
        name: '킨토(KINTO) 투고 텀블러 360ml + 스페셜티 드립백 8종 기프트 세트',
        brand: 'KINTO (킨토)',
        price: 49460,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
        summary: '판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.',
        highlightTag: '판매처 연결',
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-012',
    slug: 'chuseok-gift-delivery-deadline-guide',
    title: '추석 선물 택배 마감일 언제까지? 늦지 않게 주문하는 명절 선물 타이밍 가이드',
    subtitle: '2026년 추석(9월 25일) 기준, 놓치면 안 되는 주문 데드라인 정리',
    excerpt: '매년 명절마다 반복되는 배송 지연 사고, 원인은 대부분 마감일을 넘긴 주문입니다. 택배사 물량이 몰리기 전에 확인해야 할 명절 선물 주문 타이밍을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 에티켓 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '전체',
      ageGroup: '전체',
      budget: '전체',
      occasion: '명절',
    },
    tags: ['추석선물배송', '명절선물마감일', '추석택배', '명절선물언제까지', '로켓배송명절'],
    seo: {
      metaTitle: '추석 선물 택배 마감일 총정리 | 선물저널',
      metaDescription: '2026년 추석 연휴(9월 24일~26일) 기준 명절 선물 주문 마감 타이밍 가이드. 늦지 않게 준비하는 순서와 확인할 점.',
      targetKeywords: ['추석선물 배송기간', '추석선물 언제까지 주문', '명절선물 마감일'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-gift-delivery-deadline-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '2026년 추석은 9월 25일(금), 연휴는 24일~26일',
        content: '명절 택배 물량은 연휴 시작 일주일 전부터 급격히 늘어나며, 통상 연휴 시작 3~4일 전부터는 지역과 상품에 따라 도착이 지연될 수 있습니다. 특히 냉장·냉동이 필요한 상품이나 대형 세트 상품은 더 이른 주문이 안전합니다. 익일 도착을 표방하는 상품도 명절 성수기에는 예외적으로 지연될 수 있다는 점을 감안하세요.',
        tipBox: {
          title: '체크리스트',
          description: '① 받는 분 주소·연락처 재확인 ② 냉장·냉동 상품은 최우선 발주 ③ 선물포장·쇼핑백 옵션 별도 확인 ④ 발주 후 배송 조회 링크 저장'
        }
      }
    ],
    products: []
  },
  {
    id: 'art-013',
    slug: 'post-suneung-child-gift',
    title: '수능 끝난 고3 자녀 선물 대학 합격 축하 체력보충 아이템 리스트',
    subtitle: '오랜 긴장이 풀리는 순간, 몸부터 챙겨주는 부모의 마음',
    excerpt: '2026년 11월 19일 수능이 끝나면 그동안 쌓인 긴장과 피로가 한꺼번에 몰려옵니다. 축하 인사와 함께 무너진 컨디션을 회복시켜 줄 수 있는 선물을 골라봤습니다.',
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '김도윤 에디터',
      role: '시니어 & 웰니스 스페셜리스트',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '자녀',
      ageGroup: '10대',
      budget: '전체',
      occasion: '입학·졸업',
    },
    tags: ['수능선물', '고3자녀선물', '수능끝난후선물', '대학합격축하선물', '수험생체력보충'],
    seo: {
      metaTitle: '[2026] 수능 끝난 고3 자녀 선물 추천 대학 합격 축하템 | 선물저널',
      metaDescription: '2026년 11월 19일 수능이 끝난 직후, 지친 몸을 회복시켜줄 자녀 선물 추천. 체력 보충에 도움이 되는 축하 아이템 큐레이션.',
      targetKeywords: ['수능 끝난 후 선물', '고3 자녀 선물 추천', '대학 합격 축하 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/post-suneung-child-gift',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '축하보다 먼저, 무너진 컨디션 회복',
        content: '수능이 끝나면 그동안 억눌러온 피로와 긴장이 한꺼번에 풀리면서 오히려 몸살을 앓는 수험생이 많습니다. 성적표가 나오기 전까지는 큰 선물보다, 지친 몸을 회복시키고 그동안 고생했다는 마음을 전하는 실용적인 선물이 더 반가울 수 있습니다.',
        quote: '"합격 선물은 성적표 나온 뒤에 더 크게 준비하고, 시험 직후엔 몸부터 챙겨주자는 게 저희 집 원칙이었어요."',
      }
    ],
    products: [
      {
        id: 'deal-006',
        name: '오쏘몰(Orthomol) 이뮨 멀티비타민&미네랄 30일분',
        brand: 'Orthomol (오쏘몰)',
        price: 97540,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
        summary: '판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.',
        highlightTag: '판매처 연결',
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-014',
    slug: 'office-secret-santa-gift-under-30k',
    title: '회사 시크릿산타 마니또 선물 3만원 이하 센스 터지는 추천 BEST',
    subtitle: '누가 걸릴지 모르는 긴장감, 선물만큼은 실패 없이',
    excerpt: '연말 회사 시크릿산타나 마니또는 누구에게 걸려도 반응이 좋은 아이템을 고르는 것이 관건입니다. 3만원 이하로 준비할 수 있는 안전한 선택지를 모았습니다.',
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 에티켓 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '직장동료',
      ageGroup: '20대',
      budget: '3만원 이하',
      occasion: '크리스마스',
    },
    tags: ['시크릿산타선물', '회사마니또선물', '크리스마스선물3만원', '오피스크리스마스', '연말선물'],
    seo: {
      metaTitle: '[2026] 회사 시크릿산타 마니또 선물 3만원 이하 BEST | 선물저널',
      metaDescription: '누가 걸려도 무난한 회사 시크릿산타·마니또 선물 3만원 이하 추천. 부담 없이 센스 있게 준비하는 오피스 크리스마스 선물 리스트.',
      targetKeywords: ['시크릿산타 선물 추천', '회사 마니또 선물 3만원', '크리스마스 회사선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/office-secret-santa-gift-under-30k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '실패 없는 마니또 선물의 원칙',
        content: '누구에게 배정될지 모르는 시크릿산타·마니또는 특정 취향을 저격하기보다, 책상 위에서 매일 쓸 수 있는 실용템이 가장 안전합니다. 향이 강하거나 개인 취향이 뚜렷하게 갈리는 품목은 피하는 것이 좋습니다.',
        tipBox: {
          title: '오피스 마니또 금기 리스트',
          description: '너무 사적인 선물(속옷, 진한 향수 등), 유통기한이 임박한 식품, 무게가 많이 나가 들고 다니기 불편한 선물은 피하세요.'
        }
      }
    ],
    products: [
      {
        id: "prod-007",
        name: "킨토 투고보틀 360ml",
        brand: "KINTO (킨토)",
        price: 23900,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: "https://ads-partners.coupang.com/image1/pDrtTB5O4nqDNgTVpEkhj6by3KgqWneBqCAk_k3q_itqHwRzy-ubtRiZWTkZpMO29gxmd59BCrCB9EJ82ty6G8l1O8PG-Rb7ynsJhHlxzH2qIK-n_6h5iFTTjliK7-6n4N0Xr_-wWZ36llmL3aJ5nlApS6Rj4gMtX5Ho5AZgx4_hR0eScXtYEycIqmXOkeMY8IrcO7qbfXtiOJV_0PGHik6O7Wn-GYdq0aYz1pjliN0yLdfhxgyj_SL5EjLXqpGvT0T59WGyu8lfBEh0avAQh7Di4P3mt89-okbTWtpUobenK2zamnpXAxnyVHfPY5wr8xSR63Okl-rzBKtHuP9xqGFZFvoaiPji63w1tJCPVoZ1Jqu9jij6zD3hRTNnCpFoGA7Oc0XvjZhBqQaVqU7GepWu6dUsT0yqDNqatHOtpooP7HNHKfuocl2x16DUTewRbubfGFIS4ntxElDhQzVfH3LqA6aZlu53yxUBbKitNNnTho7alV_DjWf886Ii0FVz6zMK1CZ-YctKUJE9eiiqGY9c0uNy6dFZ04Dt40CDbd7j13iEST_d_4I=",
        summary: "판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.",
        highlightTag: "판매처 연결",
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-015',
    slug: '20s-couple-christmas-gift-over-100k',
    title: '20대 커플 크리스마스 선물 10만원 이상 서로 만족하는 특별한 선택',
    subtitle: '1년에 한 번, 예산을 조금 더 써도 되는 날',
    excerpt: '크리스마스는 20대 커플에게 예산을 조금 더 써도 아깝지 않은 몇 안 되는 날입니다. 실용성과 감동을 동시에 잡을 수 있는 10만원 이상 선물을 소개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '연인',
      ageGroup: '20대',
      budget: '10만원 이상',
      occasion: '크리스마스',
    },
    tags: ['크리스마스커플선물', '20대연인크리스마스', '크리스마스선물10만원대', '커플기념일선물', '블루투스스피커선물'],
    seo: {
      metaTitle: '[2026] 20대 커플 크리스마스 선물 10만원 이상 추천 | 선물저널',
      metaDescription: '20대 연인의 크리스마스, 서로 만족하는 10만원 이상 선물 추천. 함께 쓸 수 있는 감성 아이템으로 특별한 하루를 완성하세요.',
      targetKeywords: ['커플 크리스마스 선물 10만원대', '크리스마스 남자친구 여자친구 선물', '20대 연인 크리스마스 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/20s-couple-christmas-gift-over-100k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '혼자 쓰는 선물보다 함께 쓰는 선물',
        content: '크리스마스는 특성상 함께 보내는 시간이 많은 날입니다. 이때는 한 사람만 쓰는 선물보다, 집이나 데이트 공간에서 같이 즐길 수 있는 아이템이 두 사람 모두에게 만족도가 높습니다.',
        quote: '"각자 선물을 사주는 것도 좋지만, 같이 쓸 수 있는 걸 하나 사면 그 물건을 볼 때마다 그날이 생각나요."',
      }
    ],
    products: [
      {
        id: 'deal-004',
        name: '마샬(Marshall) 엠버튼 II 방수 포터블 블루투스 스피커 (블랙/브라스)',
        brand: 'Marshall (마샬)',
        price: 205000,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80',
        summary: '판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.',
        highlightTag: '판매처 연결',
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-016',
    slug: '50s-couple-christmas-gift-over-100k',
    title: '50대 부부 크리스마스 선물 10만원 이상 오래된 부부를 위한 특별한 선택',
    subtitle: '이벤트보다 회복이 필요한 나이, 몸이 먼저 좋아하는 선물로',
    excerpt: '결혼 20년차가 넘어가면 크리스마스도 특별한 이벤트보다는 편안한 하루에 가까워집니다. 50대 부부에게는 함께 피로를 풀 수 있는 실속 있는 선물이 더 반갑습니다.',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '배우자',
      ageGroup: '50대',
      budget: '10만원 이상',
      occasion: '크리스마스',
    },
    tags: ['50대부부선물', '중년부부크리스마스', '배우자크리스마스선물', '종아리마사지기선물', '부부효도선물'],
    seo: {
      metaTitle: '[2026] 50대 부부 크리스마스 선물 10만원 이상 추천 | 선물저널',
      metaDescription: '결혼 연차가 쌓인 50대 부부의 크리스마스, 피로 회복과 실용성을 함께 챙기는 10만원 이상 선물 추천.',
      targetKeywords: ['50대 부부 크리스마스 선물', '중년부부 크리스마스 선물 추천', '배우자 크리스마스 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/50s-couple-christmas-gift-over-100k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '이벤트보다 몸이 먼저 좋아하는 선물',
        content: '오래된 부부일수록 화려한 이벤트보다 하루하루의 피로를 덜어주는 선물이 더 진심으로 다가갑니다. 종일 서서 일하거나 집안일로 다리가 붓는 배우자에게는 마사지 기기처럼 매일 사용할 수 있는 헬스케어 아이템이 실질적인 만족도를 줍니다.',
      }
    ],
    products: [
      {
        id: 'prod-005',
        name: '풀리오(Pulio) 무선 종아리 마사지기 V3 듀얼팩',
        brand: 'PULIO (풀리오)',
        price: 139000,
        originalPrice: 179000,
        rating: 4.9,
        reviewCount: 38200,
        imageUrl: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=600&q=80',
        summary: '퇴근 후나 가사노동 후 붓고 저린 종아리를 손으로 쥐어짜듯 풀어주는 효도 가전의 정석.',
        highlightTag: '효도 극찬템',
        features: ['강력한 2.6L 에어펌프 주무름', '3단 온열 찜질 기능', '무선으로 집안 어디서든 자유로운 착용'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-017',
    slug: 'niece-nephew-christmas-gift-guide',
    title: '조카 크리스마스 선물 고르는 법 유치원생 초등학생 나이별 체크리스트',
    subtitle: '한 살 차이에도 취향이 확 바뀌는 시기, 나이대별로 접근하기',
    excerpt: '조카 선물은 매년 취향이 바뀌어 고르기 어렵습니다. 유치원생과 초등학생 저학년·고학년으로 나눠 크리스마스 선물을 고를 때 확인해야 할 기준을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '자녀',
      ageGroup: '10대',
      budget: '3만원 이하',
      occasion: '크리스마스',
    },
    tags: ['조카크리스마스선물', '유치원생선물', '초등학생크리스마스선물', '조카선물고르는법', '어린이크리스마스선물'],
    seo: {
      metaTitle: '조카 크리스마스 선물 고르는 법 나이별 체크리스트 | 선물저널',
      metaDescription: '유치원생부터 초등학교 고학년까지, 조카 크리스마스 선물을 고를 때 나이대별로 확인해야 할 것들을 정리했습니다.',
      targetKeywords: ['조카 크리스마스 선물', '초등학생 크리스마스 선물 3만원대', '유치원생 선물 추천'],
      canonicalUrl: 'https://present.tipspedia.kr/article/niece-nephew-christmas-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '나이대별로 갈리는 취향',
        content: '유치원생은 캐릭터와 색감이 뚜렷한 물건에, 초등 저학년은 또래 사이에서 유행하는 놀이·수집 아이템에, 초등 고학년은 이미 자기 취향이 뚜렷해지기 시작해 직접 고르게 하거나 기프트카드를 함께 준비하는 편이 실패가 적습니다.',
        tipBox: {
          title: '조카 선물 실패 방지 팁',
          description: '선물을 사기 전 부모(형제자매)에게 이미 가지고 있는지, 알레르기나 금지된 품목(자극적인 초콜릿, 작은 부품이 많은 장난감 등)이 있는지 먼저 확인하세요.'
        }
      }
    ],
    products: []
  },
  {
    id: 'art-018',
    slug: 'middle-high-school-entrance-gift-guide',
    title: '중학교 고등학교 입학선물 고르는 법 자녀가 진짜 좋아하는 실용템 기준',
    subtitle: '축하만큼 중요한 건, 새 학교생활에 실제로 도움이 되는가',
    excerpt: '중·고등학교 입학선물은 축하의 의미가 크지만, 실제로 매일 들고 다니며 쓸 수 있는지가 만족도를 가릅니다. 부모 취향이 아닌 자녀 생활 패턴 기준으로 고르는 법을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '자녀',
      ageGroup: '10대',
      budget: '전체',
      occasion: '입학·졸업',
    },
    tags: ['중학교입학선물', '고등학교입학선물', '자녀입학선물', '신학기선물', '입학축하선물고르는법'],
    seo: {
      metaTitle: '중학교 고등학교 입학선물 고르는 법 | 선물저널',
      metaDescription: '중학생, 고등학생 자녀의 입학선물을 고를 때 확인할 기준. 부모 취향이 아닌 실제 학교생활 기준으로 접근하는 방법.',
      targetKeywords: ['중학생 입학선물', '고등학교 입학선물 추천', '자녀 입학선물 고르는 법'],
      canonicalUrl: 'https://present.tipspedia.kr/article/middle-high-school-entrance-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '부모가 사주고 싶은 것 대신 자녀가 매일 쓸 것',
        content: '입학선물로 흔히 떠올리는 고가의 전자기기나 브랜드 가방은 자녀의 실제 통학 방식, 학교 규정(교복·사복, 전자기기 반입 여부)과 맞지 않으면 방치되기 쉽습니다. 구매 전 자녀와 함께 학교의 규정과 통학 동선을 확인하는 것이 먼저입니다.',
      }
    ],
    products: []
  },
  {
    id: 'art-019',
    slug: 'elementary-kid-birthday-gift-guide',
    title: '초등학생 자녀 생일선물 고르는 법 남자아이 여자아이 취향저격 기준',
    subtitle: '장난감보다 오래가는 선물을 고르고 싶을 때',
    excerpt: '초등학생 자녀의 생일선물은 유행이 빨리 바뀌어 고르기 쉽지 않습니다. 성별보다 아이의 놀이 성향을 기준으로 접근하는 방법을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '자녀',
      ageGroup: '10대',
      budget: '3만원 이하',
      occasion: '생일',
    },
    tags: ['초등학생생일선물', '자녀생일선물고르는법', '남자아이선물', '여자아이선물', '초등생선물추천'],
    seo: {
      metaTitle: '초등학생 자녀 생일선물 고르는 법 | 선물저널',
      metaDescription: '유행이 빨리 바뀌는 초등학생 생일선물, 성별보다 놀이 성향으로 접근하는 법. 실패를 줄이는 체크포인트 정리.',
      targetKeywords: ['초등학생 생일선물 3만원대', '초등 남자아이 여자아이 선물', '자녀 생일선물 고르는 법'],
      canonicalUrl: 'https://present.tipspedia.kr/article/elementary-kid-birthday-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '성별이 아니라 놀이 성향으로',
        content: '요즘 초등학생의 관심사는 성별보다 또래 그룹과 콘텐츠(유튜브, 게임, 카드 수집 등)의 영향을 크게 받습니다. 사기 전에 최근 아이가 무엇을 보고 무엇을 갖고 싶어했는지 먼저 물어보는 것이 실패를 줄이는 가장 확실한 방법입니다.',
      }
    ],
    products: []
  },
  {
    id: 'art-020',
    slug: 'couple-100days-gift-under-30k',
    title: '커플 100일 선물 3만원 이하 부담 없이 감동 주는 아이디어',
    subtitle: '이제 막 시작한 사이, 부담스럽지 않게 진심을 전하는 법',
    excerpt: '사귄 지 100일 즈음은 아직 서로의 씀씀이를 가늠하기 어려운 시기입니다. 3만원 이하로도 충분히 정성이 느껴지는 선물 아이디어를 모았습니다.',
    coverImage: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '연인',
      ageGroup: '20대',
      budget: '3만원 이하',
      occasion: '기념일',
    },
    tags: ['커플100일선물', '백일선물추천', '저렴한커플선물', '연인기념일선물', '핸드크림선물'],
    seo: {
      metaTitle: '[2026] 커플 100일 선물 3만원 이하 추천 | 선물저널',
      metaDescription: '아직 서로 조심스러운 100일, 3만원 이하로도 진심이 전해지는 커플 선물 아이디어. 부담 없이 준비하는 백일 선물 큐레이션.',
      targetKeywords: ['커플 100일 선물 3만원', '저렴한 백일선물 추천', '연인 100일 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/couple-100days-gift-under-30k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '100일 선물은 비싸지 않아도 됩니다',
        content: '이제 막 100일을 채운 사이라면 아직 서로의 소비 습관과 취향을 완전히 파악하지 못한 경우가 많습니다. 이 시기엔 비싼 선물보다 매일 손이 닿는 곳에서 쓸 수 있는 작은 아이템에 손편지를 더하는 쪽이 훨씬 진심 있게 전달됩니다.',
      }
    ],
    products: [
      {
        id: 'prod-006',
        name: '논픽션(NONFICTION) 상탈 크림 핸드크림 50ml + 기프트 쇼핑백',
        brand: 'NONFICTION (논픽션)',
        price: 23000,
        originalPrice: 25000,
        rating: 4.8,
        reviewCount: 8940,
        imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80',
        summary: '2030 직장인 파우치 필수템. 은은한 샌달우드와 베티버 향의 고보습 핸드크림.',
        highlightTag: '트렌드 1위',
        features: ['끈적임 없는 실키한 마무리', '감각적인 타이포그래피 튜브 디자인', '공식 기프트 박스/쇼핑백 제공'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-021',
    slug: 'roommate-friend-birthday-gift-under-30k',
    title: '자취하는 친구 생일선물 3만원대 없어서는 안 될 자취템 모음',
    subtitle: '집들이 선물이 아니어도, 자취생에게 통하는 실용템',
    excerpt: '자취를 시작한 친구에게는 장식용 소품보다 매일 쓰는 생활템이 훨씬 반갑습니다. 3만원대로 준비할 수 있는 자취생 맞춤 생일선물을 소개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '친구',
      ageGroup: '20대',
      budget: '3만원 이하',
      occasion: '생일',
    },
    tags: ['자취생선물', '친구생일선물', '3만원대선물', '자취템추천', '1인가구선물'],
    seo: {
      metaTitle: '[2026] 자취하는 친구 생일선물 3만원대 추천 | 선물저널',
      metaDescription: '자취를 시작한 친구에게 정말 필요한 3만원대 생일선물 추천. 장식용이 아닌, 매일 쓰는 실용적인 자취템 큐레이션.',
      targetKeywords: ['자취생 친구 선물', '친구 생일선물 3만원대', '자취템 선물 추천'],
      canonicalUrl: 'https://present.tipspedia.kr/article/roommate-friend-birthday-gift-under-30k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '자취생에게는 예쁜 것보다 쓸모 있는 것',
        content: '자취를 막 시작한 친구는 이미 필요한 가구와 가전은 어느 정도 갖췄지만, 매일 쓰는 소소한 생활용품에는 소홀하기 쉽습니다. 텀블러나 컵처럼 자취방 어디서든 매일 손이 가는 아이템이 부담 없이 반가운 선물이 됩니다.',
      }
    ],
    products: [
      {
        id: "prod-007",
        name: "킨토 투고보틀 360ml",
        brand: "KINTO (킨토)",
        price: 23900,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: "https://ads-partners.coupang.com/image1/pDrtTB5O4nqDNgTVpEkhj6by3KgqWneBqCAk_k3q_itqHwRzy-ubtRiZWTkZpMO29gxmd59BCrCB9EJ82ty6G8l1O8PG-Rb7ynsJhHlxzH2qIK-n_6h5iFTTjliK7-6n4N0Xr_-wWZ36llmL3aJ5nlApS6Rj4gMtX5Ho5AZgx4_hR0eScXtYEycIqmXOkeMY8IrcO7qbfXtiOJV_0PGHik6O7Wn-GYdq0aYz1pjliN0yLdfhxgyj_SL5EjLXqpGvT0T59WGyu8lfBEh0avAQh7Di4P3mt89-okbTWtpUobenK2zamnpXAxnyVHfPY5wr8xSR63Okl-rzBKtHuP9xqGFZFvoaiPji63w1tJCPVoZ1Jqu9jij6zD3hRTNnCpFoGA7Oc0XvjZhBqQaVqU7GepWu6dUsT0yqDNqatHOtpooP7HNHKfuocl2x16DUTewRbubfGFIS4ntxElDhQzVfH3LqA6aZlu53yxUBbKitNNnTho7alV_DjWf886Ii0FVz6zMK1CZ-YctKUJE9eiiqGY9c0uNy6dFZ04Dt40CDbd7j13iEST_d_4I=",
        summary: "판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.",
        highlightTag: "판매처 연결",
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-022',
    slug: 'high-school-graduation-friend-gift-50k',
    title: '고등학교 졸업선물 5만원대 친구끼리 준비하기 좋은 센스템',
    subtitle: '뿔뿔이 흩어지기 전, 마지막으로 남기는 선물',
    excerpt: '고등학교 졸업은 친구들과 매일 보던 일상이 끝나는 순간이기도 합니다. 각자의 새로운 시작을 응원하는 5만원대 졸업선물을 모았습니다.',
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '친구',
      ageGroup: '10대',
      budget: '5만원대',
      occasion: '입학·졸업',
    },
    tags: ['고등학교졸업선물', '친구졸업선물', '5만원대선물', '졸업축하선물', '기숙사인테리어선물'],
    seo: {
      metaTitle: '[2026] 고등학교 졸업선물 5만원대 추천 | 선물저널',
      metaDescription: '고등학교 졸업을 함께 축하하는 친구 선물 5만원대 추천. 새로운 시작을 응원하는 인테리어·리빙 아이템 큐레이션.',
      targetKeywords: ['고등학교 졸업선물 추천', '친구 졸업선물 5만원대', '졸업 축하선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/high-school-graduation-friend-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '각자 다른 곳으로 향하는 친구에게',
        content: '대학이나 사회로 각자 흩어지는 졸업 시즌에는, 앞으로 지낼 새로운 공간(기숙사, 자취방)에서 쓸 수 있는 인테리어 소품이 특히 반갑습니다. 무드등처럼 낯선 방을 조금 더 편안하게 만들어주는 아이템을 추천합니다.',
      }
    ],
    products: [
      {
        id: 'prod-008',
        name: '렉슨(LEXON) 미나 M 무선 충전 LED 무드등 버섯 조명 LH64',
        brand: 'LEXON (렉슨)',
        price: 58000,
        originalPrice: 68000,
        rating: 4.8,
        reviewCount: 7600,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
        summary: '침실 협탁이나 식탁 위 감성을 책임지는 9가지 컬러 체인지 무선 램프.',
        highlightTag: '집들이 1위',
        features: ['IPX4 생활방수 지원', 'C타입 및 무선충전 가능', '컴팩트하고 세련된 알루미늄 바디'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-023',
    slug: 'friend-promotion-independence-gift-50k',
    title: '친구 승진·독립 축하선물 5만원대 부담 없이 진심 전하는 아이템',
    subtitle: '가족만큼 가까운 친구의 새로운 시작을 응원할 때',
    excerpt: '친구의 승진이나 독립 소식은 진심으로 축하하고 싶지만, 얼마나 써야 할지 애매합니다. 부담 없이 진심을 전할 수 있는 5만원대 축하 선물을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 에티켓 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '친구',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '승진·이직',
    },
    tags: ['친구승진축하선물', '독립축하선물', '5만원대선물', '이직축하선물', '룸스프레이선물'],
    seo: {
      metaTitle: '[2026] 친구 승진·독립 축하선물 5만원대 추천 | 선물저널',
      metaDescription: '친구의 승진, 독립을 진심으로 축하하는 5만원대 선물 추천. 부담 없이 센스 있게 마음을 전하는 아이템 큐레이션.',
      targetKeywords: ['친구 승진 축하선물', '독립 축하선물 5만원대', '친구 이직 축하선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/friend-promotion-independence-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '가족보다 먼저 알게 되는 친구의 소식',
        content: '오래된 친구 사이일수록 승진이나 독립처럼 인생의 전환점에 놓인 소식을 가족보다 먼저 듣게 되는 경우가 많습니다. 이런 순간에는 사무 공간이나 새 보금자리를 조금 더 특별하게 만들어주는 감각적인 아이템이 축하 인사를 오래 기억하게 합니다.',
      }
    ],
    products: [
      {
        id: 'prod-002',
        name: '이솝(Aesop) 올루스 아로마틱 룸 스프레이 100ml',
        brand: 'Aesop (이솝)',
        price: 59000,
        originalPrice: 65000,
        rating: 4.8,
        reviewCount: 1890,
        imageUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
        summary: '퇴근 후 지친 공간을 숲속 휴식처로 바꿔주는 시더우드 & 감귤류 베이스의 감성 룸스프레이.',
        highlightTag: '감성 선물',
        features: ['지속력 높은 천연 에센셜 오일', '감각적인 인테리어 오브제 효과', '호불호 없는 시그니처 우디 향'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-024',
    slug: 'coworker-birthday-gift-50k',
    title: '직장동료 생일선물 5만원대 눈치 안 보고 주기 좋은 리스트',
    subtitle: '너무 가깝지도 멀지도 않은 사이, 적당한 선을 지키는 선물',
    excerpt: '매일 얼굴을 보는 직장동료의 생일은 그냥 지나치기도, 너무 챙기기도 애매합니다. 부담스럽지 않으면서 센스 있어 보이는 5만원대 선물을 소개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 에티켓 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '직장동료',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '생일',
    },
    tags: ['직장동료생일선물', '회사동료선물', '5만원대선물', '오피스생일선물', '캔들선물'],
    seo: {
      metaTitle: '[2026] 직장동료 생일선물 5만원대 추천 | 선물저널',
      metaDescription: '매일 보는 직장동료 생일, 눈치 보지 않고 주기 좋은 5만원대 선물 추천. 사적이지 않으면서 센스 있는 오피스 선물 리스트.',
      targetKeywords: ['직장동료 생일선물 추천', '회사 동료 생일선물 5만원대', '오피스 생일선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/coworker-birthday-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '너무 사적이지 않게, 그러나 성의 있게',
        content: '직장동료 생일선물은 사적인 취향을 저격하기보다, 책상이나 집 어디에 두어도 무난한 홈 프래그런스류가 안전합니다. 다만 향이 강한 제품은 호불호가 갈릴 수 있으니 순한 향으로 고르는 것이 좋습니다.',
      }
    ],
    products: [
      {
        id: 'deal-007',
        name: '딥티크(Diptyque) 베이(Baies) 클래식 캔들 190g',
        brand: 'Diptyque (딥티크)',
        price: 73800,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
        summary: '판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.',
        highlightTag: '판매처 연결',
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-025',
    slug: 'newlywed-spouse-birthday-gift-50k',
    title: '신혼 아내 남편 생일선물 5만원대 홈카페 무드 살리는 인기템',
    subtitle: '결혼 1~2년차, 아직 서로에게 설레는 시기를 위한 선물',
    excerpt: '결혼 초기 부부에게는 화려한 이벤트보다 함께 쓰는 살림 아이템이 오래도록 만족도를 줍니다. 집에서 커피 한 잔의 여유를 더해주는 생일선물을 골라봤습니다.',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '한서진 에디터',
      role: '선물저널 라이프스타일 큐레이터',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '배우자',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '생일',
    },
    tags: ['신혼부부생일선물', '아내생일선물', '남편생일선물', '홈카페선물', '5만원대선물'],
    seo: {
      metaTitle: '[2026] 신혼 아내 남편 생일선물 5만원대 추천 | 선물저널',
      metaDescription: '결혼 1~2년차 신혼부부의 생일, 함께 쓸 수 있는 홈카페 아이템으로 축하하세요. 5만원대 실속 있는 배우자 생일선물 추천.',
      targetKeywords: ['신혼 남편 생일선물', '아내 생일선물 5만원대', '신혼부부 생일선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/newlywed-spouse-birthday-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '이벤트 대신 매일 아침의 루틴을 선물하기',
        content: '신혼 초기에는 특별한 이벤트도 좋지만, 매일 아침 함께 커피를 내려 마시는 루틴처럼 소소한 습관을 만들어주는 선물이 결혼기념일까지 두고두고 만족도를 줍니다.',
      }
    ],
    products: [
      {
        id: 'deal-002',
        name: '네스프레소 버츄오 팝 캡슐 커피머신 + 시그니처 캡슐 50개 스타터팩',
        brand: 'Nespresso (네스프레소)',
        price: 82000,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80',
        summary: '판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.',
        highlightTag: '판매처 연결',
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-026',
    slug: '70th-80th-birthday-parents-gift-100k',
    title: '부모님 칠순 팔순 생신선물 10만원대 자녀가 준비하는 효도 이벤트',
    subtitle: '숫자로 채워지는 나이만큼, 마음도 크게 전하고 싶을 때',
    excerpt: '칠순, 팔순처럼 숫자가 큰 생신에는 평소보다 조금 더 마음을 담은 선물을 준비하고 싶어집니다. 자녀들이 함께 준비하기 좋은 10만원대 효도 선물을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'curation',
    author: {
      name: '김도윤 에디터',
      role: '시니어 & 웰니스 스페셜리스트',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '부모님',
      ageGroup: '60대 이상',
      budget: '10만원대',
      occasion: '생일',
    },
    tags: ['칠순선물', '팔순선물', '부모님생신선물', '효도선물10만원대', '홍삼선물'],
    seo: {
      metaTitle: '[2026] 부모님 칠순 팔순 생신선물 10만원대 추천 | 선물저널',
      metaDescription: '칠순, 팔순처럼 특별한 부모님 생신에 준비하는 10만원대 효도 선물 추천. 자녀들이 함께 마음을 모으기 좋은 선물 큐레이션.',
      targetKeywords: ['칠순선물 추천', '팔순잔치 선물 10만원 이상', '부모님 생신선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/70th-80th-birthday-parents-gift-100k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '형제자매가 함께 준비할 때 더 좋은 선물',
        content: '칠순, 팔순 생신은 자녀 여럿이 함께 마음을 모아 준비하는 경우가 많습니다. 이럴 때는 한 사람이 부담을 지기보다 여러 형제자매가 비용을 나누어, 평소보다 조금 더 좋은 브랜드의 건강식품을 선택하는 것도 방법입니다.',
        tipBox: {
          title: '함께 준비할 때 팁',
          description: '형제자매가 있다면 미리 예산과 선물을 조율해 중복되지 않도록 하고, 생신 당일보다 며칠 여유를 두고 도착하도록 주문하세요.'
        }
      }
    ],
    products: [
      {
        id: 'prod-004',
        name: '정관장 홍삼정 에브리타임 리미티드 세트 (30포+쇼핑백)',
        brand: '정관장 (한국인삼공사)',
        price: 119000,
        originalPrice: 135000,
        rating: 4.9,
        reviewCount: 15420,
        imageUrl: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=600&q=80',
        summary: '부모님 선물계의 영원한 클래식. 6년근 프리미엄 홍삼 농축액 100% 스틱.',
        highlightTag: '부동의 1위',
        features: ['식약처 인정 면역력 증진 및 피로개선', '고급 보자기/쇼핑백 동봉', '휴대 간편한 스틱형 포장'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-027',
    slug: 'new-semester-teacher-gift-under-30k',
    title: '새 학기 담임선생님 선물 3만원 이하 청탁금지법 안심 리스트',
    subtitle: '고마운 마음은 전하고 싶지만, 법적으로도 안전하게',
    excerpt: '새 학기 담임선생님께 감사 인사를 전하고 싶어도 청탁금지법 때문에 망설여지는 경우가 많습니다. 법적으로 문제되지 않는 선에서 정중하게 마음을 전하는 방법을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '이민아 에디터',
      role: '오피스 & 에티켓 에디터',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '선생님',
      ageGroup: '전체',
      budget: '3만원 이하',
      occasion: '입학·졸업',
    },
    tags: ['담임선생님선물', '새학기선물', '청탁금지법선물', '선생님감사선물', '3만원이하선물'],
    seo: {
      metaTitle: '[2026] 새 학기 담임선생님 선물 3만원 이하 추천 | 선물저널',
      metaDescription: '새 학기 담임선생님께 드리는 3만원 이하 감사 선물 추천과 청탁금지법 유의사항. 안심하고 마음을 전하는 방법을 정리했습니다.',
      targetKeywords: ['담임선생님 선물 3만원 이하', '새학기 선생님 선물', '선생님 선물 청탁금지법'],
      canonicalUrl: 'https://present.tipspedia.kr/article/new-semester-teacher-gift-under-30k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '청탁금지법, 정확히 알고 준비하기',
        content: '청탁금지법(부정청탁 및 금품등 수수의 금지에 관한 법률)상 학부모가 담임교사 등 자녀를 가르치는 교사에게 금품이나 선물을 제공하는 것은 원칙적으로 금지되어 있습니다. 3만원 이하라 하더라도 직무 관련성이 있는 경우라면 예외로 인정되지 않을 수 있으므로, 개별 선물보다는 학교나 학년 차원에서 안내하는 공식적인 방식을 따르는 것이 가장 안전합니다.',
        tipBox: {
          title: '헷갈릴 땐 이렇게',
          description: '개인적으로 감사 인사를 전하고 싶다면 선물보다 손편지나 학급 전체 명의의 감사장처럼 금품에 해당하지 않는 방식을 우선 고려하세요. 정확한 판단이 필요하다면 학교 행정실이나 교육청에 문의하는 것이 확실합니다.'
        }
      }
    ],
    products: []
  },
  {
    id: 'art-028',
    slug: 'kakao-gift-refund-cancel-guide',
    title: '카카오톡 선물하기 환불·취소 안 될 때 확인할 것과 사이즈 실패 방지 팁',
    subtitle: '보낸 선물이 취소가 안 될 때, 당황하지 말고 이 순서대로',
    excerpt: '카카오톡 선물하기로 보낸 선물이 환불이나 취소가 막혀 있어 당황했던 경험, 한 번쯤 있으실 겁니다. 상황별 대처 순서와 사이즈·옵션 실패를 줄이는 방법을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '정현우 디렉터',
      role: '선물저널 편집장 & 트렌드 애널리스트',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '전체',
      ageGroup: '전체',
      budget: '전체',
      occasion: '일상·응원',
    },
    tags: ['카카오선물하기환불', '카카오선물하기취소', '기프티콘환불', '카카오선물하기사이즈', '모바일선물교환'],
    seo: {
      metaTitle: '카카오톡 선물하기 환불·취소 방법 총정리 | 선물저널',
      metaDescription: '카카오톡 선물하기 환불·취소가 안 될 때 확인할 것들과 사이즈·옵션 실패를 줄이는 방법. 받는 사람도 보내는 사람도 당황하지 않는 대처법.',
      targetKeywords: ['카카오선물하기 환불', '카카오선물하기 취소 안될때', '카카오선물하기 사이즈 교환'],
      canonicalUrl: 'https://present.tipspedia.kr/article/kakao-gift-refund-cancel-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '환불·취소가 막혀 있다면 확인할 순서',
        content: '카카오톡 선물하기는 상품 특성과 판매자 정책에 따라 환불·취소 가능 여부와 기간이 다르게 적용됩니다. 받는 사람이 아직 수락하지 않은 상태라면 보낸 사람이 직접 취소를 시도할 수 있고, 이미 수락되었거나 유효기간이 임박한 경우에는 판매자(브랜드) 고객센터로 문의가 필요한 경우가 많습니다.',
        tipBox: {
          title: '사이즈·옵션 실패 줄이는 법',
          description: '의류·신발류는 선물하기 전 받는 사람에게 직접 사이즈를 확인하거나, 옵션을 나중에 고를 수 있는 상품권·교환권 형태로 보내는 것이 실패를 크게 줄여줍니다.'
        }
      }
    ],
    products: []
  },
  {
    id: 'art-029',
    slug: 'home-fragrance-gift-guide-by-brand',
    title: '선물용 홈 프래그런스 고르는 법 캔들·룸스프레이 브랜드별 비교',
    subtitle: '향이라는 이유로 망설여진다면, 이 기준부터 확인하세요',
    excerpt: '향 제품은 선물로 실패할까 봐 망설이게 되지만, 기준만 알면 오히려 가장 오래 기억되는 선물이 됩니다. 캔들과 룸스프레이를 고를 때 확인할 점을 브랜드 예시와 함께 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '정현우 디렉터',
      role: '선물저널 편집장 & 트렌드 애널리스트',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
    categories: {
      relationship: '전체',
      ageGroup: '전체',
      budget: '전체',
      occasion: '일상·응원',
    },
    tags: ['홈프래그런스선물', '캔들선물추천', '룸스프레이선물', '향선물고르는법', '인테리어향선물'],
    seo: {
      metaTitle: '선물용 홈 프래그런스 고르는 법 | 선물저널',
      metaDescription: '캔들, 룸스프레이 등 향 선물을 고를 때 확인할 기준과 브랜드별 비교. 향이라는 이유로 망설여진다면 이 글부터 확인하세요.',
      targetKeywords: ['선물용 캔들 추천', '향 선물 고르는 법', '룸스프레이 선물 추천'],
      canonicalUrl: 'https://present.tipspedia.kr/article/home-fragrance-gift-guide-by-brand',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '향 선물이 어려운 이유, 그리고 기준',
        content: '향 제품은 개인 취향이 뚜렷하게 갈려 선물로는 위험 부담이 크다고 여겨집니다. 하지만 우디·시트러스 계열처럼 호불호가 적은 중성적인 향을 고르고, 공간에 은은하게 퍼지는 룸스프레이나 캔들 형태를 선택하면 실패 확률을 크게 줄일 수 있습니다.',
      },
      {
        id: 'sec-2',
        title: '브랜드별로 다른 인상',
        content: '이솝은 자연스럽고 차분한 우디·허브 계열 향이 강점이라 성별과 나이를 가리지 않고 무난합니다. 딥티크는 조금 더 개성 있고 화려한 인상을 남기고 싶을 때 어울리는 선택지입니다.',
      }
    ],
    products: [
      {
        id: 'prod-002',
        name: '이솝(Aesop) 올루스 아로마틱 룸 스프레이 100ml',
        brand: 'Aesop (이솝)',
        price: 59000,
        originalPrice: 65000,
        rating: 4.8,
        reviewCount: 1890,
        imageUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80',
        summary: '퇴근 후 지친 공간을 숲속 휴식처로 바꿔주는 시더우드 & 감귤류 베이스의 감성 룸스프레이.',
        highlightTag: '감성 선물',
        features: ['지속력 높은 천연 에센셜 오일', '감각적인 인테리어 오브제 효과', '호불호 없는 시그니처 우디 향'],
        affiliateLinks: []
      },
      {
        id: 'deal-007',
        name: '딥티크(Diptyque) 베이(Baies) 클래식 캔들 190g',
        brand: 'Diptyque (딥티크)',
        price: 73800,
        originalPrice: 0,
        rating: 0,
        reviewCount: 0,
        imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
        summary: '판매처의 옵션과 구성, 선물포장 포함 여부를 확인하세요.',
        highlightTag: '판매처 연결',
        features: ['용량·색상·수량은 판매처 옵션 확인', '선물포장·쇼핑백 포함 여부 확인'],
        affiliateLinks: []
      }
    ]
  }
];

export const INITIAL_ARTICLES: Article[] = ARTICLE_DRAFTS.map(article => ({ ...article, products: article.products.map(resolveProduct).filter((product): product is NonNullable<typeof product> => product !== null) }));
