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
      metaTitle: '30대 남자 애인 생일선물 10만원 이하 실속 추천 고르는 법 | 선물저널',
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
        features: ['천연 탑그레인 소가죽 마감', '최대 7개 키 깔끔 수납', '미니멀한 직장인 남성 필요한 아이템'],
        affiliateLinks: []
      }
    ]
  },
  {
    id: 'art-002',
    slug: '50s-parents-holiday-gift-over-100k',
    title: '50대 부모님 명절·환갑 선물 10만원 이상 실패 없는 효도 선물 리스트',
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
      metaTitle: '50대 부모님 명절선물 10만원 이상 효도 아이템 모음 | 선물저널',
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
    title: '20대 직장동료 입사·이직 축하선물 3만원 이하 센스 넘치는 환영 선물',
    subtitle: '받는 사람도 주는 사람도 부담 없는 오피스 라이프 좋은 아이템 모음',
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
      metaTitle: '20대 직장동료 이직/입사 축하선물 3만원 이하 추천 | 선물저널',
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
        summary: '2030 직장인 파우치 필요한 아이템. 은은한 샌달우드와 베티버 향의 고보습 핸드크림.',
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
    title: '신혼부부 집들이 선물 5만원대~10만원대 감성 인테리어 & 리빙 아이템 모음',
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
      metaTitle: '신혼부부 집들이 선물 5만원대~10만원대 감성 인테리어 픽 | 선물저널',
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
      metaTitle: '선생님 감사 선물 3만원 이하 추천 3가지 | 선물저널',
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
      metaTitle: '40대 배우자 결혼기념일 선물 10만원대 추천 | 선물저널',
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
    title: '센스 있는 국내·해외 여행선물 모음 — 공항 면세점 & 귀국 답례품 추천 큐레이션',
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
      metaTitle: '센스 있는 여행선물 추천 | 공항 면세점 & 귀국선물 가이드 - 선물저널',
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
        highlightTag: '면세점 인기 상품',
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
    relatedSlugs: ['chuseok-gift-search-ranking', 'chuseok-gift-delivery-deadline-guide', 'colleague-boss-chuseok-gift-50k'],

    title: "60대 부모님 선물 10만원대, 연말·설 용돈 대신 드리는 효도 선물 고르는 기준",

    subtitle: "봉투 하나보다 매일 손이 가는 선물, 유형별로 골라 보세요",

    excerpt: "60대 부모님 선물 10만원대는 매일 쓰거나 챙겨 드시기 편한 것을 고르면 실패가 적습니다. 추천 유형 5가지와 피할 것, 준비 순서를 정리했습니다.",
    coverImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: true,
    isEditorPick: true,
    postType: 'guide',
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

    tags: ["부모님선물", "60대부모님선물", "60대여성선물", "10만원대선물", "명절용돈대신선물", "홍삼선물세트", "효도선물"],
    seo: {
      metaTitle: "60대 부모님 선물 10만원대 추천, 연말·설 어머니·아버지 효도 선물 | 선물저널",
      metaDescription: "60대 부모님 선물 10만원대는 매일 쓰거나 챙겨 드시기 편한 선물이 실패가 적습니다. 어머니·아버지별 추천 유형 5가지, 피할 선물, 준비 순서와 배송 팁을 확인하세요. 용돈 봉투와 함께 드려도 됩니다.",
      targetKeywords: ["60대 부모님 선물 10만원대", "60대 여성 선물 10만원대", "60대 부모님 선물", "부모님 용돈 대신 선물", "부모님 건강 선물"],
      canonicalUrl: 'https://present.tipspedia.kr/article/60s-parents-chuseok-gift-10man',
    },
    bodySections: [{"id": "sec-1", "title": "10만원대라면 이런 선물이 맞습니다", "content": "결론부터 말씀드리면, 10만원대에서는 매일 쓰거나 챙겨 드시기 편한 선물이 실패가 적습니다. 용돈 봉투와 함께 드려도 되고, 봉투 대신 드려도 됩니다.\n건강식품 세트: 포장을 열자마자 드실 수 있는 개별 포장 형태가 편합니다. 하루 섭취량을 보고 몇 주 분인지 계산해 보세요.\n보온·찜질용품: 무릎이나 허리에 대는 찜질 팩, 보온 방석처럼 매일 쓰는 물건입니다. 전기 제품은 온도 조절과 자동 꺼짐 기능이 있는지 확인하세요.\n편한 신발이나 실내화·양말 세트: 사이즈만 정확하면 활용도가 높습니다. 신발은 평소 신는 사이즈를 미리 확인해야 합니다.\n전통차나 견과 선물 세트: 부담 없이 나눠 드실 수 있습니다. 견과류 알레르기와 치아 상태를 먼저 확인하세요.\n하루 분량씩 나뉜 견과 세트는 보관이 쉽습니다. 하루견과 견과담은 10종 선물세트처럼 낱개 포장을 고르세요(10만원대 초반). 치아가 불편하시면 견과보다 차 세트가 낫습니다.", "links": [{"slug": "coupang-haru-nuts-10", "label": "하루견과 견과담은 10종 선물세트 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnXdwaWqKi"}]}, {"id": "sec-1-2", "content": "소형 마사지 기구: 목·어깨용처럼 크기가 작고 사용법이 단순한 제품이 좋습니다. 예산 안에서 살 수 있는 제품이 있는지는 상품마다 다르니 가격을 비교해 보세요.\n스파알 목 베개 마사지기 PRO V2는 베개처럼 대고 쓰는 형태라 조작이 간단합니다. 가격은 10만원대 초반입니다.", "links": [{"slug": "coupang-spaal-neck-massager", "label": "스파알 목 베개 마사지기 PRO V2 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnXaR777zo"}]}, {"id": "sec-1b", "title": "어머니와 아버지, 이렇게 달라집니다", "content": "60대 여성 선물 10만원대를 찾으신다면 매일 몸에 닿거나 손에 쥐는 물건이 반응이 좋은 편입니다. 보온용품, 편한 실내화, 핸드크림이나 바디 케어 세트, 향이 은은한 차 세트가 대표적입니다. 향이 있는 제품은 취향이 갈리니 평소 쓰시는 향을 아는 경우에만 고르세요.\n겨울에는 어깨에 두르는 온열 찜질기를 매일 쓰시기 좋습니다. 한일의료기 어깨찜질기는 7만원대 후반이라 실내화를 더해도 10만원 안팎입니다.", "links": [{"slug": "coupang-hanil-shoulder-warmer", "label": "한일의료기 어깨찜질기 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnXcb2dGY8"}]}, {"id": "sec-1b-2", "content": "아버지께는 활동을 돕는 실용품이 무난합니다. 편한 양말과 실내화, 보온 조끼나 목도리, 산책이나 등산에 쓰는 소모품이 있습니다. 평소 취미가 있다면 그 취미의 소모품이 가장 반응이 좋습니다.\n두 분 모두에게는 함께 드실 수 있는 차나 견과 세트가 부담이 적습니다. 취향을 전혀 모르겠다면 이쪽에서 시작하세요."}, {"id": "sec-2", "title": "이런 선물은 피하세요", "content": "크고 무거워서 설치나 조립이 필요한 제품은 부모님이 부담스러워하실 수 있습니다. 사용법이 복잡한 기기도 서랍에 들어가기 쉽습니다.\n식품은 염분이나 당분이 높은 것을 조심하세요. 혈압이나 혈당 때문에 식단을 조절하는 부모님이 많습니다. 딱딱하거나 질긴 식품도 치아가 불편하시면 드시기 어렵습니다.\n이미 갖고 계신 물건과 겹치는 선물은 반응이 시큰둥합니다. 집에 어떤 것이 있는지 형제나 어머니께 한 번 물어보면 실패가 줄어듭니다."}, {"id": "sec-3", "title": "준비 순서와 배송 시점", "content": "1. 드시는 약과 식이 제한을 확인합니다. 건강식품은 복용 중인 약과 겹치는지 확인이 먼저입니다.\n2. 취향과 사이즈를 미리 확인합니다. 직접 묻기 어렵다면 형제나 다른 가족을 통해 알아보세요.\n3. 받으실 수 있는 주소와 시간을 정합니다. 부재중이면 경비실이나 이웃이 대신 받아야 하는 경우도 있습니다.\n4. 건강식품 효능을 믿고 고르기보다 챙겨 드시기 편한 형태인지로 고릅니다.", "tipBox": {"title": "연말·설 배송 팁", "description": "연말과 설 직전에는 택배 물량이 몰려 배송이 늦어지기 쉽습니다. 설 연휴 앞뒤로는 택배사가 쉬는 날도 있으니, 드릴 날짜보다 넉넉히 앞서 주문을 마치고 배송 예정일을 상품 페이지에서 확인하세요."}, "links": [{"slug": "chuseok-gift-delivery-deadline-guide", "label": "명절 선물 배송 마감 확인하기"}, {"slug": "70th-80th-birthday-parents-gift-100k", "label": "칠순·팔순 부모님 선물 10만원 이상 보기"}]}, {"id": "sec-4", "title": "상황별로 이렇게 고르세요", "content": "함께 사는 경우에는 같이 쓰는 보온용품이나 차 세트가 자연스럽습니다. 멀리 계시는 경우에는 택배로 받아 바로 쓰실 수 있는 개별 포장 제품이 좋습니다.\n향이 강하지 않은 전통차 세트는 두 분이 같이 드시기 좋습니다. 쌍계명차 전통차 선물세트 8종은 티백이라 우리기 쉽습니다.\n5만원대 차 세트에 방한 실내화를 함께 드리면 7만원대로 마음을 더 전할 수 있습니다.", "links": [{"slug": "coupang-ssanggye-tea-8", "label": "쌍계명차 전통차 선물세트 8종 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnXeKkfcoC"}, {"slug": "coupang-nowfit-slipper", "label": "나우핏 방한 실내화 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnXf1bgj5o"}]}, {"id": "sec-4b", "content": "형제와 같이 준비한다면 10만원대 하나를 나누어 내고, 남는 예산으로 카드나 용돈을 더하는 방법도 있습니다.\n취향을 전혀 모르겠다면 소모품(차, 견과, 개별 포장 식품) 쪽이 실패가 적습니다.", "links": [{"slug": "50s-parents-holiday-gift-over-100k", "label": "50대 부모님 선물 10만원 이상 보기"}]}],
    faq: [{"q": "60대 부모님 선물 10만원대로 뭐가 좋을까요?", "a": "매일 쓰거나 챙겨 드시기 편한 유형이 실패가 적습니다. 개별 포장 건강식품, 찜질·보온용품, 편한 신발이나 양말 세트, 전통차·견과 세트 중에서 고르세요. 구매 전에 복용 약과 알레르기, 치아 상태를 확인하세요."}, {"q": "60대 여성 선물 10만원대는 어떤 것이 반응이 좋나요?", "a": "매일 쓰는 실용품이 무난합니다. 보온·찜질용품, 편한 신발이나 실내화, 핸드크림이나 바디 케어 세트처럼 일상에서 바로 쓰는 것을 고르세요. 취향이 강한 향이나 디자인은 미리 확인하는 편이 좋습니다."}, {"q": "용돈 대신 선물만 드려도 되나요?", "a": "정해진 답은 없습니다. 선물만 드려도 되고 작은 용돈을 더해도 됩니다. 부모님이 평소 필요하다고 하셨던 것이 있다면 그것을 우선하세요."}],
    products: []
  },
  {
    id: 'art-011',
    slug: 'colleague-boss-chuseok-gift-50k',
    relatedSlugs: ['chuseok-gift-search-ranking', '60s-parents-chuseok-gift-10man', 'chuseok-gift-delivery-deadline-guide'],
    title: '직장 상사·거래처 추석 명절선물 5만원대 부담없이 센스있게 고르는 법',
    subtitle: '너무 저렴해도, 너무 과해도 부담스러운 그 사이 예산의 정석',
    excerpt: '직속 상사나 거래처에 보내는 명절 선물은 사적인 취향보다 무난한 실용성이 우선입니다. 받는 사람 모두에게 안전한 5만원대 명절 선물 구성을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: true,
    isEditorPick: false,
    postType: 'guide',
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
      metaTitle: '직장 상사·거래처 추석 명절선물 5만원대 추천 | 선물저널',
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
    products: []
  },
  {
    id: 'art-012',
    slug: 'chuseok-gift-delivery-deadline-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', '60s-parents-chuseok-gift-10man', 'colleague-boss-chuseok-gift-50k'],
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
    relatedSlugs: ['middle-high-school-entrance-gift-guide', 'high-school-graduation-friend-gift-50k'],

    title: "대학 합격 축하 선물 추천, 수능 끝난 자녀 컨디션 회복 선물 고르는 기준",

    subtitle: "수능 직후에는 몸부터, 합격 소식 뒤에는 새 생활에 쓸 것으로",

    excerpt: "선물은 시점에 따라 달라집니다. 수능 직후에는 회복용, 합격 소식 뒤에는 새 생활용으로 나눠 고르면 겹치지 않고 부담도 적습니다.",
    coverImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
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

    tags: ["수능선물", "고3자녀선물", "수능끝난후선물", "대학합격축하선물", "수험생체력보충", "대학합격선물남자", "대입축하선물", "대학합격축하", "직장동료수능선물", "고3남자수능선물"],
    seo: {
      metaTitle: "대학 합격 축하 선물 추천, 수능 끝난 자녀 체력 회복 선물 | 선물저널",
      metaDescription: "수능 직후에는 3만~5만원대 회복 선물, 합격 소식 뒤에는 5만~10만원대 새 생활 선물이 무난합니다. 대학 합격 선물 남자·여학생 모두 쓰임새로 고르는 기준과 피할 선물, 직장 동료 자녀 선물까지 담았습니다.",
      targetKeywords: ["대학 합격 선물 남자", "대입축하선물", "대학합격축하", "수능 끝난 자녀 선물", "직장동료 수능선물"],
      canonicalUrl: 'https://present.tipspedia.kr/article/post-suneung-child-gift',
    },
    bodySections: [{"id": "sec-1", "title": "수능 직후와 합격 소식 뒤, 두 번으로 나눠 고르세요", "content": "선물을 한 번에 크게 하기보다 시점을 나누면 겹치지 않습니다. 수능 직후에는 굳은 몸을 풀어 주는 작은 선물을, 합격 소식을 들은 뒤에는 대학 생활에 실제로 쓰는 선물을 고르는 편이 부담이 적습니다. 합격 발표 일정은 대학과 전형마다 다르니 지원한 대학 입학처 공지에서 확인하세요.\n수능 직후 · 온열 찜질·마사지 용품: 3만~5만원대, 오래 앉아 굳은 어깨와 목을 풀어 주는 용도입니다.\n수능 직후 · 좋아하는 음식 외식권이나 디저트 세트: 3만~5만원대, 시험 기간에 참았던 음식을 직접 고르게 하는 선물입니다.\n수능 직후 · 수면 안대나 얇은 담요 같은 휴식용품: 2만~4만원대, 쓰는 시간이 길어 실패가 적습니다.\n합격 이후 · 노트북 가방이나 보조배터리 같은 통학용품: 5만~10만원대, 개강 첫날부터 씁니다.\n합격 이후 · 자취·기숙사 생활 소품: 5만원 안팎, 새 공간에서 바로 쓰는 실용품이 좋습니다."}, {"id": "sec-1-pick", "content": "수능 직후 굳은 어깨에는 전원을 켜서 쓰는 찜질기가, 합격 이후 통학에는 보조배터리가 바로 쓰입니다. 한일의료기 원적외선 어깨찜질기는 7만원대로 위 가이드보다 조금 높고, 앤커 졸로 10000mAh(C타입 케이블 일체형)는 2만원대입니다.", "links": [{"slug": "coupang-hanil", "label": "한일의료기 원적외선 어깨찜질기 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnXcb2dGY8"}, {"slug": "coupang-anker", "label": "앤커 졸로 10000mAh 보조배터리 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDMhOtPEq"}]}, {"id": "sec-1b", "title": "자녀가 원하는 방향에 따라 이렇게 고르세요", "content": "같은 수능 직후라도 자녀가 원하는 게 다릅니다. 잠이 부족하다면 휴식용품이, 오래 참았다면 외식권이, 친구들과 놀고 싶어 한다면 영화나 문화 관람권이 어울립니다. 정하기 어렵다면 자녀에게 하고 싶은 것을 먼저 물어보세요. 물어보는 것 자체가 시험이 끝났다는 신호가 됩니다.\n쉬고 싶어 할 때: 수면 안대, 얇은 담요, 따뜻한 족욕기 같은 휴식용품입니다.\n먹고 싶은 게 많을 때: 외식권이나 배달 상품권입니다. 메뉴는 자녀가 고르게 합니다.\n놀고 싶어 할 때: 문화상품권이나 영화 관람권입니다. 친구와 함께 쓰도록 두 장을 권합니다."}, {"id": "sec-2", "title": "이런 선물은 피하세요", "content": "시험 직후에는 성적과 진로를 떠올리게 하는 선물을 피하는 편이 좋습니다. 문제집이나 학습 플래너 같은 학습용품이 대표적입니다. 카페인이 많은 에너지 음료나 성분이 정해진 건강식품도 수면을 회복해야 하는 시기에는 권하기 어렵습니다. 건강식품은 자녀의 몸 상태를 확인한 뒤에 정하세요."}, {"id": "sec-2a", "title": "부모가 흔히 하는 실수", "content": "선물과 함께 앞으로의 계획을 묻는 것이 가장 흔한 실수입니다. 합격 여부나 진로를 묻는 말은 선물을 주는 자리에서 꺼내지 않는 편이 좋습니다. 자녀가 먼저 이야기할 때까지 기다리세요. 또 형제자매가 있다면 수험생 선물만 크게 하면 서운해할 수 있어서, 작은 선물이라도 같이 챙기면 좋습니다."}, {"id": "sec-3", "title": "남학생·여학생, 성별보다 쓰임새로 고릅니다", "content": "대학 합격 선물을 남자 학생용으로 따로 찾는 경우가 많지만, 기준은 성별보다 쓰임새입니다. 통학 가방, 이어폰 케이스, 후드집업처럼 매일 쓰는 것은 성별 구분 없이 고르면 됩니다. 사이즈가 필요한 의류는 교환이 쉬운 상품권이나 교환권 형태가 안전합니다.", "tipBox": {"title": "같이 건네면 좋은 것", "description": "선물에 짧은 손편지 한 장을 넣어 보세요. 길게 쓸 필요 없이 한 줄이면 충분합니다."}, "links": [{"slug": "middle-high-school-entrance-gift-guide", "label": "입학선물 고르는 법"}, {"slug": "high-school-graduation-friend-gift-50k", "label": "친구 졸업선물 5만원대"}]}, {"id": "sec-4", "title": "직장 동료의 자녀가 수능을 봤다면", "content": "동료 자녀에게는 1만~2만원대 간식이나 문구처럼 가볍게 받을 수 있는 것이 무난합니다. 금액이 크면 받는 쪽이 부담스러워할 수 있습니다. 포장을 단정하게 하고 짧은 응원 문구를 곁들이면 충분합니다."}, {"id": "sec-5", "title": "선물을 건네는 순서", "content": "수능 전에 미리 준비해 두면 당일에 고민할 필요가 없습니다. 수능 당일에는 선물보다 대화가 먼저입니다. 시험 이야기를 먼저 꺼내지 않고, 고생했다는 말과 함께 저녁 메뉴를 고르게 하세요. 다음 날부터 며칠은 늦잠과 휴식을 허락하는 것이 선물보다 반가울 때가 많습니다. 합격 소식이 오면 두 번째 선물을 준비합니다. 입학 전까지 시간이 있으니 자녀와 함께 필요한 것을 정해도 좋습니다. 예산은 두 시점을 합쳐 먼저 정해 두세요. 예를 들어 직후에 3만~5만원대, 합격 이후에 5만원 안팎으로 나누면 한 번에 쓰는 부담이 줄어듭니다."}],
    faq: [{"q": "수능 끝난 자녀에게 첫 선물은 언제 주면 좋나요?", "a": "수능 당일 저녁이나 다음 날에 주면 시험이 끝난 것을 함께 축하하는 의미가 됩니다. 큰 선물은 합격 소식 이후로 미루는 편이 부담이 적습니다."}, {"q": "대학 합격 선물 남자 학생에게는 무엇이 좋나요?", "a": "성별보다 쓰임새로 고르세요. 통학 가방, 이어폰 케이스, 보조배터리처럼 매일 쓰는 것이 무난하고, 사이즈가 필요한 옷은 교환권이 안전합니다."}, {"q": "합격 발표는 언제 나오나요?", "a": "대학과 전형마다 다릅니다. 지원한 대학 입학처 공지에서 확인하세요."}],
    products: []
  },
  {
    id: 'art-014',
    slug: 'office-secret-santa-gift-under-30k',
    relatedSlugs: ['20s-couple-christmas-gift-over-100k', 'niece-nephew-christmas-gift-guide'],

    title: "회사 시크릿산타 마니또 선물 3만원 이하 센스 있는 추천",

    subtitle: "누가 걸릴지 모르는 긴장감, 선물만큼은 실패 없이",

    excerpt: "시크릿산타는 누구에게 걸려도 무난한 선물이 정답입니다. 3만원 이하로 준비할 추천 유형 5가지와 피할 선물, 카드 문구 예시를 먼저 보여 드립니다.",
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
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
      relationship: '직장동료',
      ageGroup: '20대',
      budget: '3만원 이하',
      occasion: '크리스마스',
    },

    tags: ["시크릿산타선물", "회사마니또선물", "크리스마스선물3만원", "오피스크리스마스", "연말선물", "시크릿산타", "마니또선물3만원", "마니또선물추천"],
    seo: {
      metaTitle: "시크릿산타 선물 3만원 이하 추천, 회사 마니또 누구에게 걸려도 무난한 것 | 선물저널",
      metaDescription: "시크릿산타·마니또 선물은 개별 포장된 간식이나 무향에 가까운 소품처럼 호불호가 적은 것이 안전합니다. 3만원 이하 추천 유형 5가지, 피할 선물, 카드 문구 예시 3개와 회사 규칙 확인 포인트를 담았습니다.",
      targetKeywords: ["시크릿산타", "시크릿 산타 선물", "마니또 선물 3만원", "마니또 선물 추천", "회사 시크릿산타 선물"],
      canonicalUrl: 'https://present.tipspedia.kr/article/office-secret-santa-gift-under-30k',
    },
    bodySections: [{"id": "sec-1", "title": "누구에게 걸려도 무난한 추천 유형 5가지", "content": "받는 사람의 취향을 모를 때는 호불호가 적고 쓰이는 것이 정답입니다. 가격은 3만원 이하 가이드이고 상품마다 다릅니다.\n드립백 커피·티백 세트: 1만~3만원대, 사무실에서 바로 마시는 것이라 부담이 적습니다. 카페인을 피하는 사람을 위해 티는 허브차를 섞어도 좋습니다.\n개별 포장 간식 세트: 1만~3만원대, 나눠 먹기 쉽습니다. 유통기한과 알레르기 표시를 확인하세요.\n핸드크림이나 립밤 세트: 1만~2만원대, 향이 강하지 않은 것을 고릅니다.\n좋은 필기구나 메모지: 1만~2만원대, 업무에 바로 쓰입니다.\n사무실 책상용 소품(머그컵, 작은 정리함): 1만~3만원대, 색은 무난한 것을 고릅니다."}, {"id": "sec-1b", "title": "유형별로 고를 때 확인할 점", "content": "같은 유형이라도 고르는 방법에 따라 호불호가 갈립니다. 유형마다 한 가지씩만 확인하세요.\n드립백·티백: 커피를 마시지 않는 사람도 있으니 커피 한두 개에 티를 섞은 구성이 안전합니다. 대용량보다 소포장이 부담이 적습니다.\n간식: 견과류, 우유, 밀 같은 알레르기 유발 성분 표시를 확인하세요. 유통기한이 짧은 제품은 받는 사람이 서두르게 됩니다.\n핸드크림·립밤: 무향이나 은은한 향을 고르고, 작은 용량 두세 개로 구성하면 휴대하기 좋습니다.\n필기구·메모지: 검정이나 파랑처럼 무난한 색이 쓰임이 많습니다.\n머그컵·정리함: 깨지지 않게 포장하고, 튀는 그림보다 단색이 어디에나 어울립니다."}, {"id": "sec-1c", "content": "드립백은 블렌드와 디카페인이 섞인 구성이 누구에게 걸려도 안전합니다. 디폴트밸류 드립백 박스 세트는 7개입에 1만원대입니다.\n핸드크림은 작은 용량 여러 개가 든 세트가 나눠 쓰기 좋습니다. 비욘드 핸드크림 30ml 3종 세트는 1만원대이고, 향 이름은 상품 페이지에서 확인하세요.", "links": [{"slug": "coupang-defaultvalue", "label": "디폴트밸류 드립백 박스 세트 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDFLNTmnc"}, {"slug": "coupang-beyond", "label": "비욘드 핸드크림 3종 세트 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDSL85Adg"}]}, {"id": "sec-2", "title": "이런 선물은 피하세요", "content": "향이 강한 디퓨저나 향수는 호불호가 갈립니다. 의류, 속옷, 화장품처럼 사이즈와 피부 타입이 필요한 것은 피하세요. 술이나 건강식품, 다이어트 관련 제품은 받는 사람이 부담을 느낄 수 있습니다. 이름이나 이니셜을 새긴 맞춤 선물은 익명 규칙에 어긋날 수 있습니다."}, {"id": "sec-2a", "title": "회사 분위기에 따라 이렇게 조절하세요", "content": "조용하고 격식을 따지는 팀이라면 필기구나 차 세트처럼 단정한 선물이 어울립니다. 편하고 농담이 오가는 팀이라면 재미있는 문구나 개별 포장 간식을 섞어도 괜찮습니다. 다만 누가 받을지 모르는 상황에서는 농담이 어떻게 읽힐지 알 수 없으니, 처음 시작하는 모임이라면 무난한 쪽을 고르세요. 상사에게 걸릴 수도 있으니 지나치게 사적이거나 장난스러운 물건은 피하는 편이 안전합니다."}, {"id": "sec-3", "title": "카드 문구는 짧게 쓰세요", "content": "익명이라 길게 쓰면 필체나 말투로 누군지 드러날 수 있습니다. 한 줄이면 충분합니다.\n\"올 한 해도 수고 많으셨어요. 따뜻한 연말 보내세요.\"\n\"작은 마음이에요. 맛있게 드세요!\"\n\"함께 일해서 든든했어요. 메리 크리스마스!\"", "tipBox": {"title": "익명을 지키려면", "description": "전달 방법을 미리 정해 두세요. 책상 위에 두거나 담당자에게 맡기는 식으로 정하면 누군지 알려질 일이 적습니다."}}, {"id": "sec-4", "title": "시작 전에 규칙부터 확인하세요", "content": "예산 상한, 선물 교환 날짜, 익명 유지 방식, 개인 알레르기나 식이 제한 여부를 먼저 확인하세요. 회사마다 예산이 다르면 이 글의 3만원 이하 가이드보다 회사 규칙이 우선입니다. 한 사람에게 한 개씩 전달되는 규칙이라면 포장을 단정하게 하고 이름표만 확인하면 됩니다.", "links": [{"slug": "20s-couple-christmas-gift-over-100k", "label": "커플 크리스마스 선물"}, {"slug": "niece-nephew-christmas-gift-guide", "label": "조카 크리스마스 선물"}, {"slug": "nblog-xmas-gift-by-target", "label": "받는 사람별·예산별 크리스마스 선물 고르는 기준 더 보기 (네이버 블로그)", "href": "https://blog.naver.com/topclassbiz/224485206366"}]}, {"id": "sec-5", "title": "3만원 안에서 구성하는 법", "content": "예산을 전부 선물에 쓰지 말고 포장과 카드까지 고려해 정하세요. 예를 들어 선물 2만원대에 포장과 카드 5천원~1만원을 더하는 식입니다. 포장비가 예산에 포함되는지는 회사 규칙에 따라 다르니 미리 확인하세요. 한 가지를 크게 사기보다 소포장 두 가지를 묶으면 호불호가 줄어듭니다. 예를 들어 티백 몇 개와 개별 포장 초콜릿을 함께 담는 식입니다."}],
    faq: [{"q": "시크릿산타 선물 예산은 얼마가 적당한가요?", "a": "회사 규칙이 가장 우선이고, 규칙이 없다면 이 글은 3만원 이하를 기준으로 안내합니다."}, {"q": "마니또 선물에 이름을 써도 되나요?", "a": "익명 규칙이라면 이름 대신 짧은 응원 문구만 쓰세요. 전달 방식도 미리 정해 두면 좋습니다."}, {"q": "시크릿 산타 선물로 먹을 것이 괜찮나요?", "a": "개별 포장된 제품이 나눠 먹기 편합니다. 유통기한과 알레르기 표시를 확인하세요."}],
    products: []
  },
  {
    id: 'art-015',
    slug: '20s-couple-christmas-gift-over-100k',
    relatedSlugs: ['50s-couple-christmas-gift-over-100k', 'office-secret-santa-gift-under-30k'],

    title: "20대 커플 크리스마스 선물 10만원 이상, 함께 쓰는 선물 고르는 기준",

    subtitle: "예산을 조금 더 쓰는 날, 같이 쓰는 선물이 오래 남습니다",

    excerpt: "20대 커플 크리스마스 선물 10만원 이상은 한 사람만 쓰는 것보다 함께 쓰는 선물이 만족도가 높습니다. 추천 유형 5가지와 피할 것, 준비 시점을 정리했습니다.",
    coverImage: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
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
      relationship: '연인',
      ageGroup: '20대',
      budget: '10만원 이상',
      occasion: '크리스마스',
    },

    tags: ["크리스마스커플선물", "20대연인크리스마스", "크리스마스선물10만원대", "커플기념일선물", "남자친구크리스마스선물", "여자친구크리스마스선물"],
    seo: {
      metaTitle: "20대 커플 크리스마스 선물 10만원 이상 추천, 함께 쓰는 선물 기준 | 선물저널",
      metaDescription: "20대 커플 크리스마스 선물 10만원 이상은 함께 쓰는 선물이 만족도가 높습니다. 추천 유형 5가지, 피할 선물, 주문 시점과 교환 팁을 한 번에 확인하세요. 예산 나누는 법도 담았습니다.",
      targetKeywords: ["20대 커플 크리스마스 선물", "커플 크리스마스 선물 10만원대", "크리스마스 남자친구 선물", "크리스마스 여자친구 선물", "연인 크리스마스 선물"],
      canonicalUrl: 'https://present.tipspedia.kr/article/20s-couple-christmas-gift-over-100k',
    },
    bodySections: [{"id": "sec-1", "title": "10만원 이상이면 이런 선물이 맞습니다", "content": "결론부터 말씀드리면, 10만원 이상 예산에서는 둘이 함께 쓰거나 함께 보내는 시간이 늘어나는 선물이 만족도가 높습니다. 혼자 쓰는 선물은 반응이 한 번에 끝나기 쉽습니다.\n홈카페·디저트 세트: 집이나 데이트에서 같이 쓸 수 있습니다. 커피 도구나 디저트 구성처럼 둘 다 쓰는 것을 고르세요.\n무드등이나 스피커 같은 감성 소품: 방 분위기를 바꿔 주는 선물입니다. 크기와 놓을 자리를 확인하세요.\n커플 아이템: 머플러, 장갑, 잠옷처럼 같이 착용하는 것입니다. 상대가 실제로 입는 스타일인지 먼저 확인하세요.\n체험형 선물: 공연, 전시, 숙박처럼 같이 가는 선물입니다. 날짜와 취소 규정을 확인하세요.\n상대 취향에 맞춘 실용품: 평소 상대가 \"이거 있으면 좋겠다\"라고 했던 물건을 고르면 실패가 적습니다."}, {"id": "sec-1-pick", "content": "홈카페로 정했다면 필요한 도구가 한 상자에 모인 풀세트가 받자마자 쓰기 좋습니다. 코맥 핸드드립 홈카페 풀세트는 7만원대라 원두를 곁들이면 10만원 안팎이 됩니다.\n감성 소품으로 정했다면 크기가 작아 방 어디에 두어도 되는 블루투스 스피커가 무난합니다. 마샬 엠버튼3는 20만원대라 예산을 넉넉히 잡을 때 고려할 만합니다.", "links": [{"slug": "coupang-comac", "label": "코맥 핸드드립 홈카페 풀세트 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDHQMgV4e"}, {"slug": "coupang-marshall", "label": "마샬 엠버튼3 블루투스 스피커 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDKtA9Wsm"}]}, {"id": "sec-1b", "title": "예산 10만원을 이렇게 나눠 보세요", "content": "10만원 이상이라고 해서 선물 하나에 다 쓸 필요는 없습니다. 주 선물에 70% 정도, 나머지는 작은 소품이나 카드, 포장에 쓰는 구성이 선물을 받는 기분을 훨씬 좋게 만듭니다.\n예를 들어 홈카페 세트를 주 선물로 두고 같이 마실 원두나 티를 더하면 하나의 이야기가 됩니다. 조명 같은 감성 소품이라면 건전지나 충전 케이블처럼 바로 쓰는 데 필요한 것을 같이 챙기세요.\n체험형 선물은 예약 확인이 필요합니다. 크리스마스 당일은 예약이 몰리니 날짜를 미리 정해 두세요. 당일이 어렵다면 전후 주말로 옮기는 것도 방법입니다.\n서로 선물을 교환한다면 금액대를 대략 맞춰 두는 것이 좋습니다. 한쪽만 부담을 느끼는 일을 막을 수 있습니다."}, {"id": "sec-2", "title": "이런 선물은 피하세요", "content": "사이즈가 중요한 옷이나 반지는 확인 없이 고르면 교환 부담이 생깁니다. 향이 강한 제품도 취향이 갈립니다.\n서로 예산을 맞추지 않은 채 너무 비싼 선물을 하면 상대가 부담을 느낄 수 있습니다. 먼저 대략의 금액대를 이야기해 두면 좋습니다.\n이미 갖고 있는 것과 겹치는 선물도 조심하세요. 평소 쓰는 물건을 자연스럽게 살펴보세요."}, {"id": "sec-2b", "title": "남자친구와 여자친구, 고를 때 이것만은", "content": "남자친구에게는 평소 쓰는 물건을 살펴보세요. 자주 들고 다니는 가방, 휴대폰 주변 기기, 취미 용품에서 아쉬워하던 것이 힌트입니다. 불편하다고 한 말을 기억해 두면 가장 정확한 선물이 됩니다.\n여자친구에게는 평소 쓰는 스타일과 향 취향을 먼저 확인하세요. 액세서리나 향이 있는 제품은 취향이 뚜렷해서 사전 확인이 중요합니다. 친구나 가족을 통해 자연스럽게 알아보는 방법도 있습니다.\n두 경우 모두 선물 자체보다 이유가 중요합니다. 왜 이 선물을 골랐는지 한 줄 카드로 적어 보세요."}, {"id": "sec-3", "title": "준비 순서와 주문 시점", "content": "1. 상대가 평소 쓰는 물건과 자주 한 말을 정리합니다.\n2. 예산과 선물 유형을 정합니다.\n3. 배송 기간이 있는 선물은 크리스마스 일주일 전에는 주문하세요. 연말에는 택배가 늦어질 수 있습니다.\n4. 포장과 카드를 준비합니다. 짧은 편지 한 장이 선물의 인상을 바꿉니다.", "tipBox": {"title": "교환이 쉬운 선물이 안전합니다", "description": "사이즈나 색상이 걱정되면 교환·환불 조건이 분명한 상품을 고르고, 영수증이나 교환 방법을 함께 챙기세요."}, "links": [{"slug": "50s-couple-christmas-gift-over-100k", "label": "50대 부부 크리스마스 선물 보기"}, {"slug": "office-secret-santa-gift-under-30k", "label": "시크릿산타 3만원 이하 선물 보기"}]}],
    faq: [{"q": "20대 커플 크리스마스 선물 10만원대로 뭐가 좋을까요?", "a": "함께 쓰는 선물이 반응이 오래갑니다. 홈카페 세트, 감성 소품, 커플 아이템, 공연이나 숙박 같은 체험형 중에서 고르세요."}, {"q": "남자친구에게 크리스마스 선물은 어떻게 고르나요?", "a": "평소 자주 쓰는 물건에서 힌트를 얻으세요. 이미 갖고 있는 것은 피하고, 실용품이나 같이 쓰는 선물이 무난합니다."}, {"q": "크리스마스 선물은 언제까지 주문해야 하나요?", "a": "배송이 필요한 선물은 크리스마스 일주일 전까지 주문하는 것이 안전합니다. 상품 페이지의 배송 예정일을 확인하세요."}],
    products: []
  },
  {
    id: 'art-016',
    slug: '50s-couple-christmas-gift-over-100k',
    relatedSlugs: ['20s-couple-christmas-gift-over-100k', 'niece-nephew-christmas-gift-guide'],
    title: '50대 부부 크리스마스 선물 10만원 이상 오래된 부부를 위한 특별한 선택',
    subtitle: '이벤트보다 회복이 필요한 나이, 몸이 먼저 좋아하는 선물로',
    excerpt: '결혼 20년차가 넘어가면 크리스마스도 특별한 이벤트보다는 편안한 하루에 가까워집니다. 50대 부부에게는 함께 피로를 풀 수 있는 실속 있는 선물이 더 반갑습니다.',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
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
      relationship: '배우자',
      ageGroup: '50대',
      budget: '10만원 이상',
      occasion: '크리스마스',
    },
    tags: ['50대부부선물', '중년부부크리스마스', '배우자크리스마스선물', '종아리마사지기선물', '부부효도선물'],
    seo: {
      metaTitle: '50대 부부 크리스마스 선물 10만원 이상 추천 | 선물저널',
      metaDescription: '결혼 연차가 쌓인 50대 부부의 크리스마스, 피로 회복과 실용성을 함께 챙기는 10만원 이상 선물 추천.',
      targetKeywords: ['50대 부부 크리스마스 선물', '중년부부 크리스마스 선물 추천', '배우자 크리스마스 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/50s-couple-christmas-gift-over-100k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '이벤트보다 몸이 먼저 좋아하는 선물',
        content: '오래된 부부일수록 화려한 이벤트보다 하루하루의 피로를 덜어주는 선물이 더 진심으로 다가갑니다. 종일 서서 일하거나 집안일로 다리가 붓는 배우자에게는 마사지 기기처럼 매일 사용할 수 있는 헬스케어 아이템이 실질적인 만족도를 줍니다.',
      },
      {
        id: 'sec-1-pick',
        title: '이런 상품으로 고를 수 있습니다',
        content: '목과 어깨가 자주 뭉치는 배우자라면 목에 걸어 쓰는 마사지기를, 어깨가 자주 시린 편이라면 두르는 찜질기를 고려해 보세요. 스파알 포터블 목 베개 마사지기 PRO V2는 10만원대, 한일의료기 원적외선 어깨찜질기는 7만원대입니다. 질환이 있거나 치료 중이라면 사용 전에 의사와 상의하세요.',
        links: [
          { slug: 'coupang-spaal', label: '스파알 목 베개 마사지기 쿠팡에서 보기', href: 'https://link.coupang.com/a/jnXaR777zo' },
          { slug: 'coupang-hanil', label: '한일의료기 원적외선 어깨찜질기 쿠팡에서 보기', href: 'https://link.coupang.com/a/jnXcb2dGY8' }
        ],
      }
    ],
    products: []
  },
  {
    id: 'art-017',
    slug: 'niece-nephew-christmas-gift-guide',
    relatedSlugs: ['office-secret-santa-gift-under-30k', 'elementary-kid-birthday-gift-guide'],

    title: "조카 크리스마스 선물 나이별 추천, 돌 전후부터 초등학생까지 3만원대 고르는 기준",

    subtitle: "1~2세, 3~6세, 7~9세, 10~12세로 나눠 유형부터 정합니다",

    excerpt: "조카 선물은 나이 구간으로 나누면 쉽게 정해집니다. 구간마다 추천 유형 3가지와 가격 가이드, 영유아 안전 확인 사항을 먼저 보여 드립니다.",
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

    tags: ["조카크리스마스선물", "유치원생선물", "초등학생크리스마스선물", "조카선물고르는법", "어린이크리스마스선물", "초딩크리스마스선물", "1살조카선물", "두돌아기선물3만원", "크리스마스선물나이별"],
    seo: {
      metaTitle: "조카 크리스마스 선물 나이별 추천 3만원대, 돌 전후·유치원·초등학생 | 선물저널",
      metaDescription: "조카 크리스마스 선물은 1~2세, 3~6세, 7~9세, 10~12세로 나눠 3만원대에서 고르면 쉽습니다. 구간별 추천 유형 3가지와 3세 미만 작은 부품 안전 확인 사항, 두 돌 아기 3만원 이하 선물까지 먼저 정리했습니다.",
      targetKeywords: ["조카 크리스마스 선물", "초딩 크리스마스 선물", "1살 조카 크리스마스 선물", "크리스마스 두돌아기 선물 3만원이하", "유치원생 선물 추천"],
      canonicalUrl: 'https://present.tipspedia.kr/article/niece-nephew-christmas-gift-guide',
    },
    bodySections: [{"id": "sec-1", "title": "1~2세와 3~6세 추천 유형", "content": "조카 선물은 나이 구간으로 나누면 고르기 쉽습니다. 예산은 3만원대를 기준으로 했고, 가격은 가이드일 뿐 상품마다 다릅니다. 선물을 사기 전에 부모에게 이미 가진 것과 금지된 품목이 있는지 먼저 물어보세요.\n1~2세 · 소리·촉감 놀이책(보드북·헝겊책): 1만~2만원대, 입에 넣어도 되는 소재인지 표시를 확인합니다.\n1~2세 · 큼직한 쌓기·끼우기 블록: 2만~3만원대, 3세 미만은 작은 부품이 없는 제품만 고릅니다.\n1~2세 · 손으로 밀고 당기는 장난감이나 부드러운 인형: 2만~3만원대, 눈·단추처럼 떨어질 수 있는 부품이 없는지 봅니다.\n3~6세 · 역할놀이 세트(병원·요리 등): 2만~3만원대, 부품이 작을 수 있어 사용 연령 표시를 확인합니다.\n3~6세는 아는 캐릭터가 들어간 역할놀이 세트를 오래 가지고 놉니다. 뽀로로 병원놀이는 3만원대 초반으로 이 글의 예산에 맞습니다.", "links": [{"slug": "coupang-pororo-hospital-play", "label": "뽀로로 병원놀이 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnW43Dhkvk"}]}, /* 사운드북(멍멍 강아지와 친구들 감각 자극 사운드북, https://link.coupang.com/a/jnW2UijwFU)은 사용 연령 확인 후 SGK님 승인 시 1~2세 항목 뒤와 FAQ "두돌 아기" 답변 끝에 넣는다. */ {"id": "sec-1-2", "content": "3~6세 · 스티커북·색칠·만들기 키트: 1만~3만원대, 혼자 오래 몰입하는 활동입니다.\n3~6세 · 그림책 세트: 2만~3만원대, 부모가 같이 읽는 시간까지 선물이 됩니다."}, {"id": "sec-2", "title": "7~9세와 10~12세 추천 유형", "content": "초등학생부터는 취향이 뚜렷해져서 이미 가진 것과 겹치는지가 더 중요합니다.\n7~9세 · 보드게임: 2만~3만원대, 가족이 함께 할 수 있는 인원인지 확인합니다.\n가족이 같이 할 수 있는 보드게임은 명절에도 꺼내게 됩니다. 할리갈리는 규칙이 짧아 7세부터 바로 할 수 있고, 가격은 1만원대입니다.", "links": [{"slug": "coupang-halli-galli", "label": "할리갈리 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnW6YPDjuC"}]}, {"id": "sec-2-2", "content": "7~9세 · 만들기·과학 키트: 2만~3만원대, 조립 난이도와 사용 연령 표시를 확인합니다.\n한 번에 끝나는 키트보다 여러 개가 들어 있는 세트가 오래 갑니다. 티처스 과학교구 초급 12종 세트는 12가지를 하나씩 만들어 볼 수 있습니다.", "links": [{"slug": "coupang-teachers-science-12", "label": "티처스 과학교구 12종 세트 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnW8ayNybA"}]}, {"id": "sec-2-3", "content": "7~9세 · 학교에서 쓰는 캐릭터 문구 세트: 1만~3만원대, 좋아하는 캐릭터를 부모에게 물어 정합니다.\n10~12세 · 문화상품권이나 기프트카드: 3만원대, 직접 고르게 하는 것이 실패가 적습니다.\n10~12세 · 그리기·만들기 취미 입문 키트: 2만~3만원대, 도구가 구성돼 있어 바로 시작할 수 있습니다.\n10~12세는 이미 가진 물건과 겹치기 쉬우니, 케이스째 주는 미술 세트가 실패가 적습니다. 비콘 145P 미술세트는 색연필·물감이 한 케이스에 들어 있습니다.", "links": [{"slug": "coupang-beacon-art-145", "label": "비콘 145P 미술세트 쿠팡에서 보기", "href": "https://link.coupang.com/a/jnW9jZKKIe"}]}, {"id": "sec-2-4", "content": "10~12세 · 좋아하는 시리즈의 책이나 만화: 2만~3만원대, 읽던 권수를 부모에게 확인합니다.", "links": [{"slug": "nblog-daiso-xmas-lego", "label": "5천 원대 초등 조카 선물, 다이소 크리스마스 라이트 블록 품번·재고 확인법 (네이버 블로그)", "href": "https://blog.naver.com/stillsk/224485241282"}]}, {"id": "sec-3", "title": "영유아 선물은 안전 표시부터 확인하세요", "content": "국가기술표준원과 한국소비자원은 2024년 11월 보도자료에서 완구를 살 때 KC 인증 마크와 사용 연령을 확인하라고 안내했습니다. 같은 자료에는 3세(36개월) 미만 어린이는 작은 부품이 포함된 완구를 사용하지 않도록 하고, 최근 5년간 어린이 이물질 삼킴·흡인 사고에서 완구가 가장 큰 비중(46.3%)을 차지했다고 나옵니다. 1~2세 조카 선물은 작은 부품 여부를 가장 먼저 봐야 합니다. 식품처럼 생긴 모양의 완구도 어린이가 식품으로 오인할 수 있어 주의가 필요합니다.", "tipBox": {"title": "포장을 풀 때 확인", "description": "택이나 작은 장식이 붙어 있으면 어린이가 만지기 전에 떼어 두라고 부모에게 한마디 전하세요."}, "links": [{"slug": "elementary-kid-birthday-gift-guide", "label": "초등학생 생일선물 고르는 법"}, {"slug": "office-secret-santa-gift-under-30k", "label": "3만원 이하 크리스마스 선물"}]}, {"id": "sec-4", "title": "선물 사기 전에 부모에게 물어볼 것", "content": "조카 선물은 부모와 한 번만 상의해도 실패가 크게 줄어듭니다. 아래 세 가지를 묻는 것으로 충분합니다.\n이미 가지고 있는 것: 같은 종류가 있으면 사용 빈도가 떨어집니다. 최근에 받은 선물도 같이 물어보세요.\n금지하거나 조심하는 것: 알레르기, 소리가 큰 장난감, 화면을 쓰는 기기처럼 집마다 정해 둔 기준이 있습니다.\n올해 가족 안에서 정한 선물 규칙: 형제자매가 여럿이면 금액을 맞추는 집이 많습니다. 조카가 여러 명이라면 가격대를 비슷하게 맞추면 서운함이 생기지 않습니다."}, {"id": "sec-5", "title": "전달할 때 이렇게 하면 좋습니다", "content": "포장은 어린이가 직접 뜯을 수 있게 하고, 리본이나 장식이 작으면 건네기 전에 부모가 확인할 수 있게 하세요. 크리스마스 당일 가족 모임이 있다면 직접 건네는 것이 가장 좋고, 택배로 보낸다면 부모에게 미리 도착 시점을 알려 아이가 먼저 뜯지 않게 합니다. 짧은 카드 한 장을 곁들이면 어린이는 글을 읽지 못해도 부모가 읽어 줄 수 있습니다."}],
    faq: [{"q": "1살 조카 크리스마스 선물은 무엇이 안전한가요?", "a": "3세 미만은 작은 부품이 포함된 완구를 사용하지 않도록 안내돼 있습니다. 보드북이나 큼직한 블록처럼 작은 부품이 없는 제품을 고르고, KC 마크와 사용 연령 표시를 확인하세요."}, {"q": "크리스마스 두돌 아기 선물 3만원 이하는 무엇이 좋나요?", "a": "소리·촉감 놀이책, 큼직한 끼우기 블록, 부드러운 인형이 2만~3만원대에서 고를 수 있는 유형입니다. 상품 가격은 시기마다 달라 사기 전에 직접 확인하세요."}, {"q": "조카 선물은 얼마가 적당한가요?", "a": "가정마다 기준이 달라 부모와 미리 상의하는 것이 가장 정확합니다. 이 글은 3만원대를 기준으로 했습니다."}],
    products: []
  },
  {
    id: 'art-018',
    slug: 'middle-high-school-entrance-gift-guide',
    relatedSlugs: ['post-suneung-child-gift', 'elementary-kid-birthday-gift-guide'],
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
      },
      {
        id: 'sec-1-pick',
        title: '이런 상품으로 고를 수 있습니다',
        content: '통학 시간이 긴 자녀라면 보조배터리가 매일 쓰입니다. 앤커 졸로 10000mAh(C타입 케이블 일체형)는 2만원대입니다. 학교마다 전자기기 반입 규정이 다르니 먼저 확인하세요.',
        links: [
          { slug: 'coupang-anker', label: '앤커 졸로 10000mAh 보조배터리 쿠팡에서 보기', href: 'https://link.coupang.com/a/jsDMhOtPEq' }
        ],
      }
    ],
    products: []
  },
  {
    id: 'art-019',
    slug: 'elementary-kid-birthday-gift-guide',
    relatedSlugs: ['kindergarten-birthday-favor-allergy-guide', 'middle-high-school-entrance-gift-guide'],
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
      },
      {
        id: 'sec-1-pick',
        title: '이런 상품으로 고를 수 있습니다',
        content: '가족과 함께 노는 걸 좋아한다면 규칙이 짧은 보드게임이, 만드는 걸 좋아한다면 여러 가지를 하나씩 만들어 보는 과학 키트가 오래 갑니다. 할리갈리는 1만원대, 티처스 과학교구 초급 12종 세트는 2만원대입니다. 사용 연령 표시는 상품 페이지에서 확인하세요.',
        links: [
          { slug: 'coupang-halli', label: '할리갈리 쿠팡에서 보기', href: 'https://link.coupang.com/a/jnW6YPDjuC' },
          { slug: 'coupang-teachers', label: '티처스 과학교구 12종 세트 쿠팡에서 보기', href: 'https://link.coupang.com/a/jnW8ayNybA' }
        ],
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
    postType: 'guide',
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
      metaTitle: '커플 100일 선물 3만원 이하 추천 | 선물저널',
      metaDescription: '아직 서로 조심스러운 100일, 3만원 이하로도 진심이 전해지는 커플 선물 아이디어. 부담 없이 준비하는 백일 선물 고르는 법.',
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
    products: []
  },
  {
    id: 'art-021',
    slug: 'roommate-friend-birthday-gift-under-30k',
    relatedSlugs: ['coworker-birthday-gift-50k', 'high-school-graduation-friend-gift-50k'],
    title: '자취하는 친구 생일선물 3만원대 없어서는 안 될 자취템 모음',
    subtitle: '집들이 선물이 아니어도, 자취생에게 통하는 실용템',
    excerpt: '자취를 시작한 친구에게는 장식용 소품보다 매일 쓰는 생활템이 훨씬 반갑습니다. 3만원대로 준비할 수 있는 자취생 맞춤 생일선물을 소개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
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
      relationship: '친구',
      ageGroup: '20대',
      budget: '3만원 이하',
      occasion: '생일',
    },
    tags: ['자취생선물', '친구생일선물', '3만원대선물', '자취템추천', '1인가구선물'],
    seo: {
      metaTitle: '자취하는 친구 생일선물 3만원대 추천 | 선물저널',
      metaDescription: '자취를 시작한 친구에게 정말 필요한 3만원대 생일선물 추천. 장식용이 아닌, 매일 쓰는 실용적인 자취템 고르는 기준.',
      targetKeywords: ['자취생 친구 선물', '친구 생일선물 3만원대', '자취템 선물 추천'],
      canonicalUrl: 'https://present.tipspedia.kr/article/roommate-friend-birthday-gift-under-30k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '자취생에게는 예쁜 것보다 쓸모 있는 것',
        content: '자취를 막 시작한 친구는 이미 필요한 가구와 가전은 어느 정도 갖췄지만, 매일 쓰는 소소한 생활용품에는 소홀하기 쉽습니다. 텀블러나 컵처럼 자취방 어디서든 매일 손이 가는 아이템이 부담 없이 반가운 선물이 됩니다.',
      },
      {
        id: 'sec-1-pick',
        title: '이런 상품으로 고를 수 있습니다',
        content: '매일 손이 가는 물건이라면 손잡이 달린 머그형 텀블러가 무난합니다. 글라스락 플레인 머그 텀블러 500ml는 1만원대라, 드립백 커피 한 상자를 곁들여도 3만원 안쪽입니다. 디폴트밸류 드립백 박스 세트(블렌드·디카페인 7종)도 1만원대입니다.',
        links: [
          { slug: 'coupang-glasslock', label: '글라스락 플레인 머그 텀블러 쿠팡에서 보기', href: 'https://link.coupang.com/a/jsDTWzl8PQ' },
          { slug: 'coupang-defaultvalue', label: '디폴트밸류 드립백 박스 세트 쿠팡에서 보기', href: 'https://link.coupang.com/a/jsDFLNTmnc' }
        ],
      }
    ],
    products: []
  },
  {
    id: 'art-022',
    slug: 'high-school-graduation-friend-gift-50k',
    relatedSlugs: ['post-suneung-child-gift', 'friend-promotion-independence-gift-50k'],

    title: "고등학교 졸업선물 5만원대 추천, 친구·후배에게 주기 좋은 선물 고르는 기준",

    subtitle: "흩어지기 전에 남기는 선물, 쓰임새 있는 것으로 골라 보세요",

    excerpt: "고등학교 졸업선물 5만원대는 새 생활에서 바로 쓸 수 있는 실용품이 실패가 적습니다. 친구·후배 상황별 추천 유형 5가지와 피할 것을 정리했습니다.",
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
      relationship: '친구',
      ageGroup: '10대',
      budget: '5만원대',
      occasion: '입학·졸업',
    },

    tags: ["고등학교졸업선물", "친구졸업선물", "고3졸업선물", "5만원대선물", "5만원대졸업선물", "졸업축하선물", "기숙사인테리어선물"],
    seo: {
      metaTitle: "고등학교 졸업선물 5만원대 추천, 친구·후배 상황별 고르는 기준 | 선물저널",
      metaDescription: "고등학교 졸업선물 5만원대는 새 생활에서 바로 쓰는 실용품이 실패가 적습니다. 친구·후배 상황별 추천 유형 5가지, 피할 선물, 준비 순서를 확인하세요. 진로별 선택법도 담았습니다.",
      targetKeywords: ["고등학교 졸업선물", "친구 졸업선물", "고3 졸업선물", "5만원대 졸업선물", "졸업 축하선물"],
      canonicalUrl: 'https://present.tipspedia.kr/article/high-school-graduation-friend-gift-50k',
    },
    bodySections: [{"id": "sec-1", "title": "5만원대라면 이런 선물이 맞습니다", "content": "결론부터 말씀드리면, 5만원대 졸업선물은 새 생활에서 바로 쓸 수 있는 실용품이 반응이 좋습니다. 대학이나 사회로 흩어지는 친구에게는 기념도 되고 쓸모도 있는 쪽이 좋습니다.\n무드등이나 미니 조명: 자취방이나 기숙사 책상에 두기 좋습니다. 충전식인지 콘센트형인지 확인하세요.\n보조배터리나 이어폰 케이스 같은 소형 전자 소품: 매일 쓰는 물건입니다. 상대가 쓰는 기기와 맞는지 확인하세요.\n머그와 차·커피 세트: 새 공간에서 쓰기 좋습니다. 깨지기 쉬우니 포장을 확인하세요.\n다이어리와 필기구 세트: 대학이나 취업 준비에 쓰기 좋습니다.\n친구들끼리 만든 사진과 편지 세트: 가격 대비 오래 남습니다. 같이 준비하면 비용도 나눌 수 있습니다."}, {"id": "sec-1b", "title": "진로별로 이렇게 달라집니다", "content": "대학 기숙사로 가는 친구에게는 작은 책상 조명, 멀티탭, 수납 소품처럼 좁은 공간에 맞는 물건이 좋습니다. 자취를 시작하는 친구에게는 머그, 간단한 주방 소품, 청소 용품 세트가 현실적입니다.\n통학하는 친구에게는 가방에 넣고 다니는 물건이 쓸모 있습니다. 보조배터리, 필기구, 다이어리 같은 소품입니다.\n취업이나 재수를 하는 친구라면 응원 메시지가 담긴 카드와 실용품 하나를 함께 주세요. 선물 크기보다 마음이 전해지는 방식이 중요합니다.\n진로를 아직 모른다면 어디서든 쓰는 머그나 노트, 사진과 편지 세트가 안전합니다."}, {"id": "sec-1c", "content": "기숙사로 가는 친구라면 조명과 스피커를 겸하는 소품이 좁은 책상에서 자리를 덜 차지합니다. 브리츠 LED 무드등 블루투스 스피커는 3만원대입니다.\n통학하는 친구에게는 케이블이 붙어 있는 보조배터리가 편합니다. 앤커 졸로 10000mAh(C타입 케이블 일체형)는 2만원대이고, 친구 휴대폰 충전 단자가 C타입인지 먼저 확인하세요.", "links": [{"slug": "coupang-britz", "label": "브리츠 LED 무드등 블루투스 스피커 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDJk7T2l2"}, {"slug": "coupang-anker", "label": "앤커 졸로 10000mAh 보조배터리 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDMhOtPEq"}]}, {"id": "sec-2", "title": "이런 선물은 피하세요", "content": "사이즈가 필요한 옷이나 신발은 확인 없이 고르면 교환이 번거롭습니다. 향이 강한 제품도 취향이 갈립니다.\n기숙사나 작은 방에서 자리를 많이 차지하는 큰 물건은 부담이 됩니다. 이미 갖고 있는 것과 겹치는지도 확인하세요."}, {"id": "sec-2b", "title": "사진과 편지 세트는 이렇게 만드세요", "content": "친구들끼리 졸업 사진을 모아 작은 앨범이나 액자로 만들면 비용에 비해 오래 남습니다. 사진은 학교에서 함께 찍은 것 위주로 고르세요.\n편지는 각자 한두 줄씩 적어 모으면 부담이 적습니다. 이름과 날짜를 적어 두면 나중에 다시 봤을 때 더 의미가 있습니다.\n인화나 제작에는 시간이 걸릴 수 있습니다. 졸업식 일정에서 역산해 일찍 시작하세요."}, {"id": "sec-3", "title": "친구와 후배, 상황별로 이렇게 고르세요", "content": "친한 친구에게는 취향을 알고 있으니 조금 개성 있는 선물도 좋습니다. 후배에게는 부담 없는 실용품이나 응원 메시지가 있는 선물이 좋습니다.\n여럿이 함께 주는 선물이라면 한 사람당 부담을 나누고, 한 번에 의미 있는 선물로 합치는 방법도 있습니다.\n졸업식 당일에 주고받을지, 따로 만나서 줄지도 미리 정해 두면 좋습니다.", "links": [{"slug": "post-suneung-child-gift", "label": "수능 끝난 자녀 선물 보기"}, {"slug": "friend-promotion-independence-gift-50k", "label": "친구 승진·독립 축하 선물 보기"}]}, {"id": "sec-4", "title": "준비 순서와 시점", "content": "1. 받는 사람의 진로와 앞으로 지낼 곳(기숙사, 자취, 통학)을 확인합니다.\n2. 예산과 선물 유형을 정합니다.\n3. 졸업식 일정을 확인해 일주일 전에는 주문하세요. 배송이 늦어질 수 있습니다.\n4. 짧은 편지나 카드를 함께 준비합니다.", "tipBox": {"title": "교환이 쉬운 선물이 안전합니다", "description": "사이즈나 색상이 걱정되면 교환·환불 조건이 분명한 상품을 고르세요."}}],
    faq: [{"q": "고등학교 졸업선물 5만원대로 뭐가 좋을까요?", "a": "새 생활에서 바로 쓸 수 있는 실용품이 좋습니다. 무드등, 소형 전자 소품, 머그 세트, 다이어리 세트, 사진·편지 세트 중에서 고르세요."}, {"q": "친구 졸업선물은 어떻게 고르나요?", "a": "친구가 앞으로 지낼 공간과 쓰는 물건을 생각해 보세요. 사이즈가 필요한 것보다 실용품이 실패가 적습니다."}, {"q": "고3 졸업선물은 언제 주문해야 하나요?", "a": "졸업식 일주일 전에는 주문하는 것이 안전합니다. 상품 페이지의 배송 예정일을 확인하세요."}],
    products: []
  },
  {
    id: 'art-023',
    slug: 'friend-promotion-independence-gift-50k',
    relatedSlugs: ['high-school-graduation-friend-gift-50k', 'coworker-birthday-gift-50k'],

    title: "친구 이직·승진 축하 선물 5만원대, 독립 선물까지 부담 없이 고르기",

    subtitle: "상황을 사무 공간용, 새 집용, 마음 전하는 소품으로 나눠 고릅니다",

    excerpt: "이직·승진 선물은 사무 공간용으로, 독립 선물은 새 집용으로 나눠 고르면 쉽습니다. 5만원 안에서 구성하는 법과 카드 문구를 함께 담았습니다.",
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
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
      relationship: '친구',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '승진·이직',
    },

    tags: ["친구승진축하선물", "독립축하선물", "5만원대선물", "이직축하선물", "룸스프레이선물", "이직축하선물추천", "남자친구승진선물", "남자친구이직선물"],
    seo: {
      metaTitle: "이직·승진 축하 선물 5만원대 추천, 친구·남자친구 부담 없는 선택 | 선물저널",
      metaDescription: "이직 축하 선물은 책상에서 바로 쓰는 소품 3만원대에 가벼운 곁들임 1만~2만원을 더해 5만원대로 맞추면 부담이 없습니다. 친구·남자친구 상황별 추천 유형, 피할 선물, 카드 문구 예시를 정리했습니다.",
      targetKeywords: ["이직 축하 선물", "이직 축하 선물 추천", "친구 승진 축하 선물", "남자친구 승진선물", "남자친구 이직 선물"],
      canonicalUrl: 'https://present.tipspedia.kr/article/friend-promotion-independence-gift-50k',
    },
    bodySections: [{"id": "sec-1", "title": "상황별 추천 유형 5가지", "content": "이직과 승진은 사무 공간에서, 독립은 새 집에서 쓰는 선물이 무난합니다. 가격은 5만원대 가이드이고 상품마다 다릅니다.\n사무 공간용 · 책상 정리함이나 데스크 소품: 2만~4만원대, 새 자리에서 바로 씁니다.\n사무 공간용 · 좋은 필기구나 가죽 메모 홀더: 2만~5만원대, 이직 첫날 가방에 넣어 가기 좋습니다.\n새 집용 · 무드등이나 작은 조명: 3만~5만원대, 낯선 공간을 편안하게 만들어 줍니다.\n새 집용 · 룸스프레이나 향초: 2만~4만원대, 향 취향이 갈리니 은은한 쪽을 고릅니다.\n마음 전하는 소품 · 커피·티 세트와 손편지: 1만~3만원대, 부담 없이 마음을 전합니다."}, {"id": "sec-2", "title": "5만원 안에서 구성하는 법", "content": "한 가지를 비싸게 사기보다 메인 3만원대에 가벼운 곁들임 1만~2만원을 더하면 5만원대가 맞고 성의도 전해집니다. 예를 들어 데스크 소품에 커피 드립백을 곁들이거나, 무드등에 손편지를 더하는 식입니다. 승진한 친구에게는 업무용품 위주로, 독립한 친구에게는 집들이 소품 위주로 갈라 고르면 겹치지 않습니다."}, {"id": "sec-2a", "title": "5만원대 구성 예시 3가지", "content": "실제로 어떻게 묶는지 예시를 들어 보겠습니다. 구성은 예시일 뿐이고 가격은 상품마다 다릅니다.\n이직한 친구: 책상 정리함 3만원대에 드립백 커피 1만원대, 손글씨 카드를 더합니다.\n승진한 남자친구: 카드지갑이나 키링 4만원대에 간단한 초콜릿이나 쿠키를 곁들입니다.\n독립한 친구: 무드등 3만원대에 은은한 향의 룸스프레이 1만~2만원대를 더합니다."}, {"id": "sec-2a-pick", "content": "이직한 친구에게는 서랍형 책상 정리함이 새 자리에서 바로 쓰입니다. 빅소 Ingrid 3단 서랍 정리함은 2만원대입니다.\n승진으로 새 명함을 받는 친구라면 명함지갑도 어울립니다. 이니셜스 메탈 명함지갑은 1만원대이고, 상품명에 이름 무료 각인이 표시돼 있습니다.", "links": [{"slug": "coupang-bigso", "label": "빅소 Ingrid 3단 서랍 정리함 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDWmKwlUG"}, {"slug": "coupang-initials", "label": "이니셜스 메탈 명함지갑 쿠팡에서 보기", "href": "https://link.coupang.com/a/jsDNC0mWcK"}]}, {"id": "sec-2b", "title": "이런 선물은 피하세요", "content": "너무 비싼 선물은 받는 사람이 갚아야 한다고 느끼게 합니다. 이직 선물에 이전 직장을 떠올리게 하는 물건이나 퇴사와 관련된 말은 피하세요. 사이즈가 필요한 옷이나 향이 강한 제품은 취향이 갈립니다. 승진 선물에 성과를 평가하는 말을 곁들이면 부담이 될 수 있어서, 축하의 마음만 짧게 전하는 편이 좋습니다."}, {"id": "sec-3", "title": "친구와 남자친구, 이렇게 다르게 고르세요", "content": "남자친구의 이직·승진 선물은 출퇴근에 매일 쓰는 것이 기억에 남습니다. 카드지갑, 키링, 텀블러처럼 오래 쓰는 실용품을 5만원 안팎으로 고르세요. 친구에게는 부담 없이 받을 수 있는 가벼운 소품과 카드를 권합니다. 사이즈가 필요한 의류는 피하는 편이 안전합니다.", "tipBox": {"title": "이직 선물은 시점이 중요합니다", "description": "이직은 첫 출근 전후에 전달하면 의미가 큽니다. 새 회사에 보내야 한다면 택배보다 직접 건네는 편이 부담이 적습니다."}, "links": [{"slug": "coworker-birthday-gift-50k", "label": "직장동료 생일선물 5만원대"}, {"slug": "high-school-graduation-friend-gift-50k", "label": "친구 졸업선물 5만원대"}]}, {"id": "sec-4", "title": "카드 문구 예시 3개", "content": "\"새 시작을 진심으로 축하해. 너라면 어디서든 잘할 거야.\"\n\"승진 축하해. 그동안 네가 쏟은 노력이 인정받아서 내가 다 기쁘다.\"\n\"새 집에서 보낼 시간이 많이 편안했으면 좋겠어. 독립 축하해.\""}, {"id": "sec-5", "title": "상황별 전달 시점과 방법", "content": "이직은 첫 출근 전에, 승진은 발표 직후에, 독립은 이사한 뒤 집들이 때 전달하면 의미가 큽니다. 직접 만나기 어려우면 택배로 보내되 카드 한 장을 꼭 넣으세요. 포장은 화려한 것보다 단정한 것이 오래 기억됩니다. 곁들임 선물이 있다면 같이 포장하지 말고 메인 선물 옆에 따로 두면 받는 사람이 하나씩 열어 보는 즐거움이 있습니다."}],
    faq: [{"q": "이직 축하 선물은 얼마 정도가 적당한가요?", "a": "친한 친구라면 3만~5만원대가 부담 없는 범위입니다. 관계와 상황에 따라 다르니 이 글은 5만원대를 기준으로 안내합니다."}, {"q": "친구 승진 축하 선물로 무엇이 좋은가요?", "a": "책상 정리 소품이나 좋은 필기구처럼 업무 공간에서 쓰는 것이 무난합니다. 독립한 친구라면 새 집에서 쓰는 소품이 좋습니다."}, {"q": "남자친구 이직 선물은 어떻게 고르나요?", "a": "출퇴근에 매일 쓰는 카드지갑, 키링, 텀블러 같은 실용품이 기억에 남습니다. 사이즈가 필요한 의류는 피하세요."}],
    products: []
  },
  {
    id: 'art-024',
    slug: 'coworker-birthday-gift-50k',
    relatedSlugs: ['friend-promotion-independence-gift-50k', 'farewell-cookie-favor-guide'],
    title: '직장동료 생일선물 5만원대 눈치 안 보고 주기 좋은 리스트',
    subtitle: '너무 가깝지도 멀지도 않은 사이, 적당한 선을 지키는 선물',
    excerpt: '매일 얼굴을 보는 직장동료의 생일은 그냥 지나치기도, 너무 챙기기도 애매합니다. 부담스럽지 않으면서 센스 있어 보이는 5만원대 선물을 소개합니다.',
    coverImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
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
      relationship: '직장동료',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '생일',
    },
    tags: ['직장동료생일선물', '회사동료선물', '5만원대선물', '오피스생일선물', '캔들선물'],
    seo: {
      metaTitle: '직장동료 생일선물 5만원대 추천 | 선물저널',
      metaDescription: '매일 보는 직장동료 생일, 눈치 보지 않고 주기 좋은 5만원대 선물 추천. 사적이지 않으면서 센스 있는 오피스 선물 고르는 기준.',
      targetKeywords: ['직장동료 생일선물 추천', '회사 동료 생일선물 5만원대', '오피스 생일선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/coworker-birthday-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '너무 사적이지 않게, 그러나 성의 있게',
        content: '직장동료 생일선물은 사적인 취향을 저격하기보다, 책상이나 집 어디에 두어도 무난한 홈 프래그런스류가 안전합니다. 다만 향이 강한 제품은 호불호가 갈릴 수 있으니 순한 향으로 고르는 것이 좋습니다.',
      },
      {
        id: 'sec-1-pick',
        title: '이런 상품으로 고를 수 있습니다',
        content: '디퓨저 세트에 드립백을 곁들이면 5만원 안쪽에서 성의가 보입니다. 코코도르 그리너리 디퓨저 선물세트는 1만원대, 디폴트밸류 드립백 박스 세트도 1만원대입니다. 향은 이름만 보고는 알기 어려우니 상품 페이지의 향 설명을 확인하고 무난한 쪽을 고르세요.',
        links: [
          { slug: 'coupang-cocodor', label: '코코도르 그리너리 디퓨저 선물세트 쿠팡에서 보기', href: 'https://link.coupang.com/a/jsDVcRkobQ' },
          { slug: 'coupang-defaultvalue', label: '디폴트밸류 드립백 박스 세트 쿠팡에서 보기', href: 'https://link.coupang.com/a/jsDFLNTmnc' }
        ],
      }
    ],
    products: []
  },
  {
    id: 'art-025',
    slug: 'newlywed-spouse-birthday-gift-50k',
    relatedSlugs: ['newlywed-housewarming-gifts-50k-100k', '40s-spouse-wedding-anniversary-gift-100k'],
    title: '신혼 아내 남편 생일선물 5만원대 홈카페 무드 살리는 인기 아이템',
    subtitle: '결혼 1~2년차, 아직 서로에게 설레는 시기를 위한 선물',
    excerpt: '결혼 초기 부부에게는 화려한 이벤트보다 함께 쓰는 살림 아이템이 오래도록 만족도를 줍니다. 집에서 커피 한 잔의 여유를 더해주는 생일선물을 골라봤습니다.',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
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
      relationship: '배우자',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '생일',
    },
    tags: ['신혼부부생일선물', '아내생일선물', '남편생일선물', '홈카페선물', '5만원대선물'],
    seo: {
      metaTitle: '신혼 아내 남편 생일선물 5만원대 추천 | 선물저널',
      metaDescription: '결혼 1~2년차 신혼부부의 생일, 함께 쓸 수 있는 홈카페 아이템으로 축하하세요. 5만원대 실속 있는 배우자 생일선물 추천.',
      targetKeywords: ['신혼 남편 생일선물', '아내 생일선물 5만원대', '신혼부부 생일선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/newlywed-spouse-birthday-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '이벤트 대신 매일 아침의 루틴을 선물하기',
        content: '신혼 초기에는 특별한 이벤트도 좋지만, 매일 아침 함께 커피를 내려 마시는 루틴처럼 소소한 습관을 만들어주는 선물이 결혼기념일까지 두고두고 만족도를 줍니다.',
      },
      {
        id: 'sec-1-pick',
        title: '이런 상품으로 고를 수 있습니다',
        content: '매일 아침 커피를 내리는 루틴이라면 서버·드리퍼·계량스푼·여과지가 한 번에 든 입문 세트가 좋습니다. 하리오 V60 커피 입문 핸드드립 세트는 2만원대라 좋아하는 원두를 함께 준비해도 5만원 안쪽입니다.',
        links: [
          { slug: 'coupang-hario', label: '하리오 V60 입문 핸드드립 세트 쿠팡에서 보기', href: 'https://link.coupang.com/a/jsDXxHRvq0' }
        ],
      }
    ],
    products: []
  },
  {
    id: 'art-026',
    slug: '70th-80th-birthday-parents-gift-100k',
    relatedSlugs: ['70th-birthday-favor-guide', '70th-birthday-message-examples'],
    title: '부모님 칠순 팔순 생신선물 10만원대 자녀가 준비하는 효도 이벤트',
    subtitle: '숫자로 채워지는 나이만큼, 마음도 크게 전하고 싶을 때',
    excerpt: '칠순, 팔순처럼 숫자가 큰 생신에는 평소보다 조금 더 마음을 담은 선물을 준비하고 싶어집니다. 자녀들이 함께 준비하기 좋은 10만원대 효도 선물을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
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
      metaTitle: '부모님 칠순 팔순 생신선물 10만원대 추천 | 선물저널',
      metaDescription: '칠순, 팔순처럼 특별한 부모님 생신에 준비하는 10만원대 효도 선물 추천. 자녀들이 함께 마음을 모으기 좋은 선물 고르는 기준.',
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
      },
      {
        id: 'sec-1-pick',
        title: '이런 상품으로 고를 수 있습니다',
        content: '건강식품은 드시는 약과 겹칠 수 있어 부모님 상태를 모르면 고르기 어렵습니다. 그럴 때는 매일 쓰는 온열·마사지 용품이 대안이 됩니다. 스파알 포터블 목 베개 마사지기 PRO V2는 10만원대, 한일의료기 원적외선 어깨찜질기는 7만원대입니다. 질환이 있거나 치료 중이시면 사용 전에 의사와 상의하세요.',
        links: [
          { slug: 'coupang-spaal', label: '스파알 목 베개 마사지기 쿠팡에서 보기', href: 'https://link.coupang.com/a/jnXaR777zo' },
          { slug: 'coupang-hanil', label: '한일의료기 원적외선 어깨찜질기 쿠팡에서 보기', href: 'https://link.coupang.com/a/jnXcb2dGY8' }
        ],
      }
    ],
    products: []
  },
  {
    id: 'art-027',
    slug: 'new-semester-teacher-gift-under-30k',
    relatedSlugs: ['middle-high-school-entrance-gift-guide', 'teachers-day-gratitude-tea-set-under-30k'],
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
      metaTitle: '새 학기 담임선생님 선물 3만원 이하 추천 | 선물저널',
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
    relatedSlugs: ['gift-wrapping-card-message-etiquette-guide'],

    title: "카카오톡 선물하기 환불·취소 안 될 때 확인할 것과 사이즈 실패 방지 팁",

    subtitle: "보낸 선물이 취소가 안 될 때, 주문 상태부터 확인하세요",

    excerpt: "취소 가능 여부는 주문 상태가 정합니다. 결제 완료·배송 요청이면 취소할 수 있고 배송 중이면 불가합니다. 받은 선물의 교환 방법도 함께 담았습니다.",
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

    tags: ["카카오톡선물하기", "선물하기환불", "선물하기취소", "선물받은거교환", "교환권환불", "선물하기유효기간연장"],
    seo: {
      metaTitle: "카카오톡 선물하기 환불·취소 안 될 때 해결 순서, 받은 선물 교환까지 | 선물저널",
      metaDescription: "카카오톡 선물하기는 결제 완료·배송 요청 상태일 때만 취소할 수 있고, 교환은 배송받은 날부터 7일 안에 접수합니다. 취소가 안 될 때 확인 순서, 받은 선물 교환, 교환권 환불·유효기간 연장을 공식 도움말 기준으로 정리했습니다.",
      targetKeywords: ["카카오톡 선물하기 환불", "카카오톡 선물하기 취소", "카카오톡 선물받은거 교환방법", "카카오 선물하기 교환권 환불", "카카오 선물하기 유효기간 연장"],
      canonicalUrl: 'https://present.tipspedia.kr/article/kakao-gift-refund-cancel-guide',
    },
    bodySections: [{"id": "sec-1", "title": "보낸 선물 취소가 안 될 때, 주문 상태부터 보세요", "content": "카카오 선물하기 고객센터 도움말에 따르면 배송상품의 취소 가능 여부는 주문 상태가 정합니다. 확인 경로는 선물하기 > 선물함 > 주문내역입니다. 주문 상태는 빨간색 글씨로 표시됩니다.\n결제 완료·배송 요청: 취소할 수 있습니다. 주문 선택 후 취소를 누르세요.\n배송 중·배송 완료: 취소할 수 없습니다. 아래의 교환·반품으로 접수하세요.\n배송 준비: 취소 가능 여부를 고객센터에 확인해야 합니다.\n교환권(기프티콘): 사용하기 전이면서 구매자가 취소할 수 있는 기간이어야 합니다. 기간은 선물함에서 확인합니다."}, {"id": "sec-2", "title": "받은 선물 교환·반품은 7일 안에", "content": "교환과 반품은 선물을 보낸 사람과 받은 사람 모두 신청할 수 있습니다. 교환 이유가 상품 문제가 아니라면 배송받은 날부터 7일 동안 접수할 수 있습니다. 받은 사람은 선물하기 > 선물함 > 받은 선물에서 선물을 선택해 교환 또는 반품을 요청하고, 보낸 사람은 주문내역에서 같은 방식으로 합니다. 반품으로 인한 환불은 선물한 사람이 받습니다. 상품이 불량이거나 고장 났다면 증상을 확인할 수 있는 사진이나 동영상을 함께 첨부하세요.\n옵션이나 사이즈를 바꾸고 싶을 때: 아직 배송 준비가 시작되지 않았고 선택하려는 옵션이 품절이 아니면 선물함에서 옵션 변경이 가능합니다.\n배송지를 바꾸고 싶을 때: 결제 완료·배송 요청 상태일 때만 가능합니다."}, {"id": "sec-3", "title": "교환권 환불과 유효기간 연장", "content": "선물받은 교환권은 할인·경품으로 받은 상품이 아니면 환불받을 수 있습니다. 환불받는 사람은 선물정보의 구매자 취소 가능 기간으로 확인합니다. 그 기간에 보이는 날짜까지는 선물한 사람 앞으로, 지나면 선물받은 사람 앞으로 환불됩니다. 선물을 보낸 사람이 환불받길 원하면 받는 사람이 선물 거절을 누르면 됩니다. 유효기간은 아직 지나지 않았다면 만료 30일 전부터 연장할 수 있습니다. 상품마다 정책이 다를 수 있으니 가진 교환권의 안내를 확인하세요.\n유효기간이 지난 교환권: 2023년 9월 1일 이후 받은 교환권은 쇼핑포인트로 환불받을 수 있습니다. 만 14세 이상 한국 국적 카카오계정이어야 하고, 쇼핑포인트 보유 한도가 남아 있어야 하며, 할인·이벤트 경품이 아니어야 하고, 유효기간 만료일부터 7일이 지나지 않아야 합니다."}, {"id": "sec-3b", "title": "이런 상황이면 이렇게 하세요", "content": "자주 묻는 상황 네 가지를 공식 도움말 기준으로 정리했습니다.\n받은 선물이 품절이 됐을 때: 환불은 선물한 사람이 받고, 환불 정보는 선물한 사람에게도 카카오톡 메시지로 전달됩니다.\n배송 완료 메시지를 받았는데 물건이 없을 때: 선물함에서 입력한 배송지를 먼저 확인하고, 주소가 맞으면 택배사에 문의하세요. 해결되지 않으면 선물함에서 상품을 받지 못했어요로 미도착을 접수합니다.\n배송이 어디까지 왔는지 궁금할 때: 선물하기 > 선물함 > 받은 선물에서 선물을 선택하면 배송조회가 있습니다.\n같이쓰기로 나눈 교환권을 환불하고 싶을 때: 같이쓰기 멤버는 환불이나 유효기간 연장을 신청할 수 없고, 교환권의 주인만 신청할 수 있습니다."}, {"id": "sec-4", "title": "환불·교환이 쉬운 선물 고르는 법", "content": "취소와 교환이 번거로운 이유는 대개 사이즈와 취향입니다. 받는 사람이 직접 고를 수 있는 교환권이나 옵션을 나중에 선택하는 상품이 가장 단순합니다. 식품은 유통기한이 있어 교환이 어려울 수 있으니 상품 안내를 확인하세요.", "tipBox": {"title": "사이즈·옵션 실패 줄이는 법", "description": "의류·신발류는 선물하기 전 받는 사람에게 직접 사이즈를 확인하거나, 옵션을 나중에 고를 수 있는 상품권·교환권 형태로 보내는 것이 실패를 크게 줄여줍니다."}, "links": [{"slug": "niece-nephew-christmas-gift-guide", "label": "조카 크리스마스 선물 나이별 추천"}, {"slug": "60s-parents-chuseok-gift-10man", "label": "60대 부모님 연말·설 선물 10만원대"}, {"slug": "20s-couple-christmas-gift-over-100k", "label": "20대 커플 크리스마스 선물 10만원 이상"}]}, {"id": "sec-5", "title": "확인한 공식 자료", "content": "카카오쇼핑 고객센터 선물하기 도움말(ccs.kakao.com/help?service=66)의 취소·교환·반품·환불·유효기간 안내를 2026년 12월에 확인해 정리했습니다. 취소 가능 기간, 환불 대상, 수수료 등은 상품과 판매자에 따라 다를 수 있어 신청 화면의 안내가 우선입니다."}],
    faq: [{"q": "카카오톡 선물하기를 취소하면 환불은 누가 받나요?", "a": "반품으로 인한 환불은 선물한 사람이 받습니다. 교환권은 선물정보에 표시된 구매자 취소 가능 기간 안에는 선물한 사람, 지나면 선물받은 사람 앞으로 환불됩니다."}, {"q": "카카오톡 선물받은 거 교환은 며칠 안에 해야 하나요?", "a": "교환 이유가 상품 문제가 아니라면 배송받은 날부터 7일 동안 접수할 수 있습니다. 선물받은 사람과 보낸 사람 모두 신청할 수 있습니다."}, {"q": "교환권 유효기간을 연장할 수 있나요?", "a": "아직 유효기간이 지나지 않았다면 만료 30일 전부터 연장할 수 있습니다. 할인·이벤트 경품 상품은 정책이 다를 수 있습니다."}],
    products: []
  },
  {
    id: 'art-029',
    slug: 'home-fragrance-gift-guide-by-brand',
    relatedSlugs: ['newlywed-housewarming-gifts-50k-100k'],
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
    products: []
  },
  {
    id: 'art-030',
    slug: 'gift-return-snack-guide',
    relatedSlugs: ['gift-return-cracker-guide', 'dessert-favor-storage-guide', 'granola-favor-guide'],
    title: '답례품 간식, 행사 성격에 따라 뭐가 다를까',
    subtitle: '결혼식·돌잔치·회사 행사까지, 간식 답례품 고르는 기준을 상황별로 정리했습니다',
    excerpt: '답례품 간식은 행사 성격에 따라 중요하게 봐야 할 점이 달라집니다. 결혼식은 격식, 돌잔치는 아이 친화성, 회사 행사는 실용성이 우선입니다.',
    coverImage: 'https://images.unsplash.com/photo-1771580824771-631850c7b609?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 3200,
    isFeatured: true,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['답례품간식', '간식답례품', '답례품추천', '행사답례품'],
    seo: {
      metaTitle: '답례품 간식, 행사 성격에 따라 뭐가 다를까 | 선물저널',
      metaDescription: '결혼식·돌잔치·회사 행사별 간식 답례품 고르는 기준. 유통기한, 개별포장, 알레르기 표시까지 확인할 것을 정리했습니다.',
      targetKeywords: ['답례품간식', '간식답례품', '답례품 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/gift-return-snack-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '행사 성격이 먼저, 간식 종류는 그다음',
        content: '결혼식 답례품은 하객이 성인 위주라 격식 있는 포장과 보존성이 중요합니다. 돌잔치는 아이가 있는 가족이 많아 알레르기 표시와 소분 포장이 우선이고, 회사 행사(퇴사·승진)는 자리에서 바로 나눠 먹을 수 있는 개별포장 간식이 실용적입니다.',
      },
      {
        id: 'sec-2',
        title: '유통기한과 보관 조건을 먼저 확인하세요',
        content: '답례품은 받는 즉시 먹지 않고 며칠 보관하는 경우가 많습니다. 상온 보관이 가능한지, 유통기한이 최소 1~2주 이상 남아 있는지 주문 전 판매처에 확인하는 것이 안전합니다. 냉장·냉동 보관이 필요한 간식은 행사 당일 배포용으로는 피하는 것이 좋습니다.',
      },
      {
        id: 'sec-3',
        title: '개별포장 여부와 수량 단위 확인',
        content: '답례품은 대량으로 준비하는 경우가 대부분이라, 개별포장이 되어 있는지와 최소 주문 수량 단위를 먼저 확인해야 합니다. 하객 수보다 5~10% 여유 있게 준비하는 것이 당일 부족한 상황을 막는 방법입니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-031',
    slug: 'wedding-cookie-favor-bulk-guide',
    relatedSlugs: ['wedding-favor-by-guest-count', 'gift-return-snack-guide', 'dessert-favor-storage-guide'],
    title: '수제쿠키 답례품, 대량 주문 전에 반드시 확인할 것',
    subtitle: '결혼식·돌잔치 대량 주문 시 놓치기 쉬운 포장·유통기한·알레르기 표시',
    excerpt: '수제쿠키 답례품은 소량 구매와 대량 주문의 확인 사항이 다릅니다. 발주 전 확인해야 할 체크리스트를 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1771580824771-631850c7b609?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 2800,
    isFeatured: false,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['수제쿠키답례품', '답례품쿠키', '결혼답례품쿠키', '쿠키답례품'],
    seo: {
      metaTitle: '수제쿠키 답례품, 대량 주문 전에 반드시 확인할 것 | 선물저널',
      metaDescription: '수제쿠키 답례품 대량 주문 시 유통기한, 최소 주문 수량, 알레르기 표시 확인법을 정리했습니다.',
      targetKeywords: ['수제쿠키답례품', '답례품쿠키', '결혼답례품쿠키'],
      canonicalUrl: 'https://present.tipspedia.kr/article/wedding-cookie-favor-bulk-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '대량 주문은 발주 준비 기간부터 확인',
        content: '수제쿠키는 공장 생산이 아니라 소량 수작업으로 굽는 경우가 많아, 대량 주문 시 제작 기간이 예상보다 길어질 수 있습니다. 행사일 기준 최소 2~3주 전에는 발주해야 여유 있게 준비할 수 있습니다.',
      },
      {
        id: 'sec-2',
        title: '유통기한과 보존료 여부',
        content: '수제쿠키는 보존료를 최소화한 제품일수록 유통기한이 짧습니다. 행사 당일까지 보관 기간이 얼마나 남는지, 실온 보관이 가능한지 판매처에 명확히 확인하고 주문하는 것이 안전합니다.',
      },
      {
        id: 'sec-3',
        title: '알레르기 유발 성분 표시 확인',
        content: '견과류, 달걀, 우유 등은 쿠키에 흔히 들어가는 알레르기 유발 성분입니다. 하객 중 알레르기가 있는 사람이 있을 수 있으므로, 포장지에 성분 표시가 명확히 되어 있는 제품을 선택하는 것이 좋습니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-032',
    slug: 'dessert-favor-storage-guide',
    relatedSlugs: ['gift-return-snack-guide', 'wedding-cookie-favor-bulk-guide'],
    title: '디저트 답례품, 유통기한과 보관 온도부터 확인하세요',
    subtitle: '마카롱·초콜릿 등 디저트 답례품의 보관 조건과 배포 타이밍',
    excerpt: '디저트 답례품은 온도에 민감한 경우가 많아, 행사 시기와 배포 방식에 따라 선택이 달라져야 합니다.',
    coverImage: 'https://images.unsplash.com/photo-1771580824771-631850c7b609?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 2100,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['디저트답례품', '답례품디저트', '답례품추천'],
    seo: {
      metaTitle: '디저트 답례품, 유통기한과 보관 온도부터 확인하세요 | 선물저널',
      metaDescription: '마카롱·초콜릿 등 디저트 답례품의 보관 조건, 여름철 배포 시 주의사항을 정리했습니다.',
      targetKeywords: ['디저트답례품', '답례품디저트', '답례품과자'],
      canonicalUrl: 'https://present.tipspedia.kr/article/dessert-favor-storage-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '초콜릿류는 계절을 특히 가립니다',
        content: '초콜릿이 포함된 디저트 답례품은 여름철 실외 행사에서 녹을 위험이 있습니다. 야외 결혼식이나 여름철 행사라면 상온에서도 형태가 유지되는 쿠키·과자류로 대체하는 것이 안전합니다.',
      },
      {
        id: 'sec-2',
        title: '마카롱은 냉장 보관이 원칙',
        content: '마카롱은 크림이 들어가는 디저트라 냉장 보관이 필요한 경우가 많습니다. 행사 당일 상온에 오래 노출되면 식품안전 문제가 생길 수 있어, 배포 직전까지 냉장 보관이 가능한 환경인지 확인해야 합니다.',
      },
      {
        id: 'sec-3',
        title: '받는 사람의 이동 시간도 고려하세요',
        content: '하객이 답례품을 받고 바로 귀가하지 않고 몇 시간 더 이동하는 경우가 많습니다. 상온에서 오래 버틸 수 있는 디저트를 고르거나, 아이스팩 동봉이 가능한 업체를 선택하는 것이 실패를 줄이는 방법입니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-033',
    slug: 'gift-return-cracker-guide',
    relatedSlugs: ['gift-return-snack-guide', 'granola-favor-guide'],
    title: '답례품 과자, 개별포장과 유통기한 확인법',
    subtitle: '대량 구매 시 실패하지 않는 과자류 답례품 선택 기준',
    excerpt: '과자류 답례품은 가격 부담이 적고 보관이 쉬워 널리 쓰이지만, 개별포장 여부에 따라 위생과 만족도가 크게 갈립니다.',
    coverImage: 'https://images.unsplash.com/photo-1622467827417-bbe2237067a9?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 3,
    viewCount: 1500,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['답례품과자', '답례품간식', '답례품추천'],
    seo: {
      metaTitle: '답례품 과자, 개별포장과 유통기한 확인법 | 선물저널',
      metaDescription: '과자류 답례품 대량 구매 시 개별포장, 유통기한, 가격대별 선택 기준을 정리했습니다.',
      targetKeywords: ['답례품과자', '답례품간식'],
      canonicalUrl: 'https://present.tipspedia.kr/article/gift-return-cracker-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '개별포장이 위생과 만족도를 가른다',
        content: '큰 봉지를 소분하는 방식보다 애초에 개별포장이 된 소포장 과자를 선택하는 것이 위생적이고, 받는 사람이 나눠 먹기도 편합니다. 답례품 전용으로 소포장된 제품군이 별도로 있는지 판매처에 확인해보세요.',
      },
      {
        id: 'sec-2',
        title: '유통기한 여유는 최소 2주 이상',
        content: '답례품은 받은 뒤 바로 소비하지 않는 경우가 많아, 유통기한이 넉넉히 남은 제품을 골라야 합니다. 특가 상품 중에는 유통기한이 임박한 재고인 경우도 있어 주문 전 확인이 필요합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-034',
    slug: 'granola-favor-guide',
    relatedSlugs: ['gift-return-snack-guide', 'gift-return-cracker-guide'],
    title: '그래놀라 답례품, 건강 답례품을 찾는다면',
    subtitle: '당 함량이 낮고 보관이 쉬운 그래놀라 답례품의 장단점',
    excerpt: '단 음식 위주의 답례품이 부담스럽다면, 그래놀라나 견과류 기반 답례품이 대안이 될 수 있습니다.',
    coverImage: 'https://images.unsplash.com/photo-1542990253-a781e04c0082?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 3,
    viewCount: 980,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['그래놀라답례품', '답례품간식', '건강답례품'],
    seo: {
      metaTitle: '그래놀라 답례품, 건강 답례품을 찾는다면 | 선물저널',
      metaDescription: '당 함량이 낮은 그래놀라·견과류 답례품의 장단점과 알레르기 확인 포인트를 정리했습니다.',
      targetKeywords: ['그래놀라답례품', '답례품간식'],
      canonicalUrl: 'https://present.tipspedia.kr/article/granola-favor-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '건강 지향 답례품이 늘어나는 이유',
        content: '쿠키·초콜릿 위주의 답례품에 피로감을 느끼는 하객이 늘면서, 그래놀라나 견과류처럼 상대적으로 부담이 적은 답례품을 찾는 경우가 늘고 있습니다. 다만 호불호가 있을 수 있으니 행사 참석자 연령대를 고려해 선택하는 것이 좋습니다.',
      },
      {
        id: 'sec-2',
        title: '견과류는 알레르기 표시가 필수',
        content: '견과류는 대표적인 알레르기 유발 식품입니다. 포장지에 어떤 견과류가 들어갔는지 명확히 표시된 제품을 고르고, 필요하다면 행사 안내문에도 견과류 포함 여부를 함께 안내하는 것이 안전합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-035',
    slug: 'wedding-favor-by-guest-count',
    relatedSlugs: ['wedding-invitation-favor-guide', 'wedding-favor-budget-guide', 'wedding-cookie-favor-bulk-guide'],
    title: '웨딩답례품, 하객 수에 따라 준비 방식이 달라집니다',
    subtitle: '소규모·대규모 결혼식별로 답례품 개수와 예산을 정하는 기준',
    excerpt: '웨딩답례품은 하객 수를 미리 예상하는 것이 핵심입니다. 여유분을 얼마나 준비할지, 예산은 어떻게 나눌지 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1764380747789-f9a09e3c01f3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 5,
    viewCount: 4100,
    isFeatured: true,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['웨딩답례품', '결혼답례품선물', '답례품전문'],
    seo: {
      metaTitle: '웨딩답례품, 하객 수에 따라 준비 방식이 달라집니다 | 선물저널',
      metaDescription: '결혼식 하객 수에 맞춰 웨딩답례품 개수를 정하는 법, 예산을 나누는 기준, 남는 물량을 처리하는 방법을 정리했습니다.',
      targetKeywords: ['웨딩답례품', '결혼답례품선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/wedding-favor-by-guest-count',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '예상 하객 수보다 여유 있게 준비하는 이유',
        content: '청첩장을 보낸 인원과 실제 참석 인원은 대부분 차이가 납니다. 답례품은 예상 하객 수의 10~15% 정도를 여유분으로 추가 준비하는 것이 당일 부족 상황을 막는 일반적인 기준입니다.',
      },
      {
        id: 'sec-2',
        title: '대규모 결혼식은 단가, 소규모는 구성에 집중',
        content: '하객이 200명을 넘는 대규모 결혼식은 개당 단가를 낮추는 대신 개별포장·품질을 일정 수준으로 유지하는 것이 예산 관리에 유리합니다. 반대로 소규모 결혼식은 하객 한 명 한 명에게 더 정성이 담긴 구성을 준비할 여유가 있습니다.',
      },
      {
        id: 'sec-3',
        title: '남는 답례품 처리 계획도 미리 세우세요',
        content: '결혼식 당일 예상보다 하객이 적게 오면 답례품이 남을 수 있습니다. 유통기한이 짧은 제품이라면 지인들에게 미리 나눠줄 계획을, 보관 가능한 제품이라면 신혼집에서 소비할 계획을 세워두는 것이 좋습니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-036',
    slug: 'kindergarten-birthday-favor-allergy-guide',
    relatedSlugs: ['elementary-kid-birthday-gift-guide', 'granola-favor-guide'],
    title: '유치원 생일답례품, 알레르기 표시부터 확인하세요',
    subtitle: '아이들에게 나눠주는 답례품, 성분 표시와 소분 포장이 핵심입니다',
    excerpt: '유치원·어린이집 생일답례품은 아이들이 직접 먹는 만큼 알레르기 유발 성분 확인이 가장 중요합니다.',
    coverImage: 'https://images.unsplash.com/photo-1531956531700-dc0ee0f1f9a5?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 3900,
    isFeatured: true,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      relationship: '자녀',
      occasion: '답례품',
    },
    tags: ['유치원생일답례품', '어린이집답례품', '답례품추천'],
    seo: {
      metaTitle: '유치원 생일답례품, 알레르기 표시부터 확인하세요 | 선물저널',
      metaDescription: '유치원·어린이집 생일답례품 준비 시 알레르기 성분 확인, 소분 포장, 원비 규정 확인법을 정리했습니다.',
      targetKeywords: ['유치원생일답례품', '어린이집답례품'],
      canonicalUrl: 'https://present.tipspedia.kr/article/kindergarten-birthday-favor-allergy-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '원에 먼저 확인해야 할 것 — 반입 가능 품목',
        content: '일부 유치원·어린이집은 위생·안전 문제로 특정 식품(젤리, 사탕 등 질식 위험이 있는 간식)의 반입을 제한합니다. 답례품을 준비하기 전에 담임 선생님이나 원 행정실에 반입 가능한 품목 기준을 먼저 확인하는 것이 순서입니다.',
      },
      {
        id: 'sec-2',
        title: '알레르기 유발 성분은 원에서 파악하고 있는 경우가 많다',
        content: '원에서는 반 아이들의 알레르기 정보를 파악하고 있는 경우가 많습니다. 특정 성분(견과류, 우유, 달걀 등) 알레르기가 있는 아이가 있는지 미리 확인하고, 해당 성분이 없는 답례품을 준비하거나 대체품을 함께 준비하는 것이 안전합니다.',
      },
      {
        id: 'sec-3',
        title: '개별 소분 포장은 필수에 가깝다',
        content: '여러 명의 아이에게 나눠주는 만큼, 반드시 개별 소분 포장이 된 제품을 선택해야 합니다. 아이가 스스로 열기 쉬운 포장인지도 함께 고려하면 더 좋습니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-037',
    slug: 'funeral-favor-etiquette-guide',
    relatedSlugs: ['gift-return-basics-guide'],
    title: '조의답례품, 격식에 맞게 준비하는 방법',
    subtitle: '장례식 답례품의 색상·포장·문구에서 지켜야 할 예의',
    excerpt: '조의답례품은 결혼식·생일 답례품과 달리 차분한 색상과 간결한 포장이 원칙입니다. 흔히 실수하는 부분을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1551001626-86e913f8baf7?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 2600,
    isFeatured: false,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['조의답례품', '장례답례품', '답례품전문'],
    seo: {
      metaTitle: '조의답례품, 격식에 맞게 준비하는 방법 | 선물저널',
      metaDescription: '장례식 조의답례품의 색상, 포장, 문구 작성 시 지켜야 할 예의와 흔한 실수를 정리했습니다.',
      targetKeywords: ['조의답례품', '장례답례품'],
      canonicalUrl: 'https://present.tipspedia.kr/article/funeral-favor-etiquette-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '색상과 포장은 최대한 절제되게',
        content: '조의답례품은 화려한 리본이나 밝은 색상 포장을 피하고, 흰색·무채색 계열의 차분한 포장을 사용하는 것이 일반적인 예의입니다. 결혼식·생일 답례품에 쓰이는 화려한 포장재를 그대로 쓰지 않도록 주의가 필요합니다.',
      },
      {
        id: 'sec-2',
        title: '문구는 짧고 정중하게',
        content: '조의답례품에 문구를 넣는다면 "감사합니다", "위로에 감사드립니다" 정도의 짧고 정중한 표현이 적절합니다. 장식적인 표현이나 과도하게 긴 메시지는 피하는 것이 좋습니다.',
      },
      {
        id: 'sec-3',
        title: '품목 선택도 보수적으로',
        content: '떡, 수건, 소금 등 전통적으로 써 온 품목이 여전히 무난하게 받아들여집니다. 최근에는 간단한 다과류도 쓰이지만, 화려하게 꾸며진 상품보다는 담백한 포장을 선택하는 것이 상황에 맞습니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-038',
    slug: '70th-birthday-favor-guide',
    relatedSlugs: ['70th-birthday-message-examples', '70th-birthday-banner-text-guide', '70th-80th-birthday-parents-gift-100k'],

    title: "칠순 답례품 추천 기준, 참석하신 어르신들이 실제로 좋아하는 품목",

    subtitle: "주최자 취향이 아니라, 받으시는 어르신 기준으로 고르는 법",

    excerpt: "칠순 답례선물은 주인공이 아니라 참석하시는 어르신 취향 기준으로 고르면 실패가 적습니다. 추천 유형 5가지와 피할 것, 준비 순서를 정리했습니다.",
    coverImage: 'https://images.unsplash.com/photo-1759442727146-55664527bcab?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 2200,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },

    tags: ["칠순잔치답례품", "고희답례품", "답례품추천", "칠순답례선물", "칠순답례품추천"],
    seo: {
      metaTitle: "칠순잔치 답례품 추천 기준, 어르신 세대가 좋아하는 실용 품목과 피할 것 | 선물저널",
      metaDescription: "칠순 답례선물 고르는 법의 답은 실용적이고 들고 가기 편하며 정갈한 품목입니다. 어르신이 좋아하는 유형 5가지, 피할 것, 수량 계산과 주문 시점을 확인하세요. 포장과 문구 요령도 담았습니다.",
      targetKeywords: ["칠순잔치답례품", "고희답례품", "칠순 답례선물 고르는법", "칠순 답례품 추천"],
      canonicalUrl: 'https://present.tipspedia.kr/article/70th-birthday-favor-guide',
    },
    bodySections: [{"id": "sec-1", "title": "이런 답례품이 어르신들께 맞습니다", "content": "결론부터 말씀드리면, 칠순 답례품은 실용적이고 들고 가기 편하며 포장이 정갈한 것이 좋습니다. 받으시는 분들이 집에 가서 바로 쓰거나 드실 수 있어야 합니다.\n전통차·곡물차 세트: 부담 없이 드실 수 있고 보관이 편합니다. 개별 포장이 되어 있는지 확인하세요.\n견과·곡류 선물: 보관이 쉽습니다. 알레르기와 치아 상태를 고려해 알이 작거나 부드러운 것으로 고르세요.\n수건이나 양말 같은 생활용품: 오래 쓰고 가격 부담이 없습니다. 색상은 무난한 것이 좋습니다.\n떡·한과류 간식: 나눠 드시기 좋습니다. 유통기한과 보관 방법을 꼭 확인하세요.\n건강식품 소포장: 효능을 내세우지 않고 챙겨 드시기 편한 형태로 고르세요."}, {"id": "sec-1b", "title": "예산은 이렇게 정하세요", "content": "총예산에서 답례품에 쓸 금액을 먼저 정하고, 참석 예상 인원으로 나누어 1인당 단가를 구하세요. 단가가 정해지면 품목 후보가 자연스럽게 좁혀집니다.\n수량은 예상 인원보다 조금 여유 있게 준비합니다. 예상하지 못한 하객이 있거나 대신 받아 가시는 분이 있을 수 있습니다. 남은 것은 가족끼리 나누면 됩니다.\n같은 품목을 한 가지로 통일하면 준비가 간단하고 포장도 일정합니다. 반대로 두세 가지에서 고르도록 하면 취향을 반영할 수 있지만 수량 관리가 어려워집니다. 하객이 많으면 통일이 편합니다."}, {"id": "sec-2", "title": "이런 답례품은 피하세요", "content": "지나치게 크거나 무거운 포장은 들고 이동하기 불편합니다. 유통기한이 짧은 식품은 바로 드시지 못하면 버리게 됩니다.\n젊은 취향의 디자인이나 향이 강한 제품은 호불호가 갈립니다. 하객 연령대가 높을수록 정갈하고 무난한 스타일이 낫습니다.\n포장을 풀어야 쓸 수 있는 복잡한 제품도 부담이 됩니다."}, {"id": "sec-2b", "title": "포장과 문구는 이렇게 하세요", "content": "포장은 정갈하고 무난한 색이 좋습니다. 손잡이가 있는 쇼핑백이나 가벼운 박스처럼 들고 이동하기 편한 형태를 고르세요.\n감사 문구는 짧게 쓰세요. 참석에 감사드리고 건강을 기원하는 내용이면 충분합니다. 글자는 어르신이 읽기 편하도록 크게 인쇄하는 것이 좋습니다.\n식품이라면 유통기한과 보관 방법을 포장 겉면이나 안내 카드에 적어 두면 받으신 분이 편합니다."}, {"id": "sec-3", "title": "준비 순서와 수량 계산", "content": "1. 참석 인원을 대략 파악합니다. 부부 동반인지에 따라 수량이 달라집니다.\n2. 예산을 정하고 1인당 단가를 계산합니다.\n3. 하객 연령대를 고려해 품목을 고릅니다.\n4. 수량은 여유분을 포함해 준비합니다. 예상 인원보다 조금 더 필요할 수 있습니다.\n5. 포장과 문구를 정하고, 행사 일정에서 역산해 주문합니다.", "tipBox": {"title": "미리 주문하세요", "description": "대량 주문은 포장과 배송에 시간이 걸릴 수 있습니다. 행사일 기준으로 여유 있게 주문하고, 샘플이나 상품 구성을 확인하세요."}, "links": [{"slug": "70th-80th-birthday-parents-gift-100k", "label": "칠순·팔순 부모님 선물 보기"}, {"slug": "70th-birthday-message-examples", "label": "칠순 문구 예시 보기"}]}, {"id": "sec-4", "title": "하객 구성별로 이렇게 고르세요", "content": "가족과 친지가 중심이라면 취향을 아는 분들이 많으니 조금 개성 있는 품목도 괜찮습니다. 지인과 이웃이 많이 오신다면 누구에게나 무난한 차, 곡류, 생활용품이 안전합니다.\n멀리서 오시는 분이 많다면 가볍고 오래 보관되는 것을 고르세요.", "links": [{"slug": "70th-birthday-banner-text-guide", "label": "칠순 현수막 문구 보기"}]}],
    faq: [{"q": "칠순 답례선물은 어떻게 고르나요?", "a": "참석하시는 어르신 취향을 기준으로 실용적이고 들고 가기 편한 것을 고르세요. 차, 견과·곡류, 생활용품, 떡·한과류가 무난합니다."}, {"q": "칠순 답례품은 얼마 정도가 적당한가요?", "a": "정해진 금액은 없습니다. 하객 수와 전체 예산을 정한 뒤 1인당 단가를 계산해 맞추세요."}, {"q": "칠순 답례품은 언제 주문하는 것이 좋나요?", "a": "행사일에서 역산해 여유 있게 주문하세요. 포장과 배송에 시간이 걸릴 수 있으니 상품 페이지의 배송 기간을 확인하세요."}],
    products: [],
  },
  {
    id: 'art-039',
    slug: 'wedding-invitation-favor-guide',
    relatedSlugs: ['wedding-favor-by-guest-count', 'wedding-favor-budget-guide'],
    title: '청첩장 답례품, 웨딩답례품과 뭐가 다를까',
    subtitle: '결혼식 당일이 아니라 청첩장을 전달할 때 함께 준비하는 소소한 답례품',
    excerpt: '청첩장답례품은 결혼식 당일 하객에게 주는 웨딩답례품과 성격이 다릅니다. 시점과 대상, 예산 기준의 차이를 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1764380747789-f9a09e3c01f3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 1700,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['청첩장답례품', '웨딩답례품', '결혼답례품선물'],
    seo: {
      metaTitle: '청첩장 답례품, 웨딩답례품과 뭐가 다를까 | 선물저널',
      metaDescription: '청첩장을 직접 전달할 때 함께 준비하는 소소한 답례품과 결혼식 당일 웨딩답례품의 차이를 정리했습니다.',
      targetKeywords: ['청첩장답례품', '웨딩답례품'],
      canonicalUrl: 'https://present.tipspedia.kr/article/wedding-invitation-favor-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '시점이 다르면 목적도 다르다',
        content: '청첩장답례품은 결혼식 당일이 아니라, 청첩장을 직접 전달하는 자리(모임, 회사 등)에서 미리 감사 인사를 전하는 목적으로 준비합니다. 결혼식 당일 하객 전체에게 나눠주는 웨딩답례품과는 준비 대상과 시점이 다릅니다.',
      },
      {
        id: 'sec-2',
        title: '대상 범위가 좁은 만큼 예산은 여유 있게',
        content: '청첩장답례품은 청첩장을 직접 전달하는 소수의 가까운 지인·직장 동료가 대상이라, 웨딩답례품보다 개당 예산을 조금 더 여유 있게 잡을 수 있습니다. 다만 너무 부담스러운 고가품보다는 청첩장과 자연스럽게 어울리는 소품 수준이 무난합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-040',
    slug: 'farewell-cookie-favor-guide',
    relatedSlugs: ['coworker-birthday-gift-50k', 'gift-return-snack-guide'],
    title: '퇴사답례품 쿠키, 회사 분위기에 맞게 고르는 법',
    subtitle: '동료들에게 마지막으로 전하는 인사, 부담 없이 준비하는 기준',
    excerpt: '퇴사답례품은 큰 부담 없이, 그러나 성의 있게 준비하는 것이 핵심입니다. 회사 분위기에 맞는 선택 기준을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1622467827417-bbe2237067a9?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 3,
    viewCount: 1100,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      relationship: '직장동료',
      occasion: '답례품',
    },
    tags: ['퇴사답례품쿠키', '퇴사선물', '답례품추천'],
    seo: {
      metaTitle: '퇴사답례품 쿠키, 회사 분위기에 맞게 고르는 법 | 선물저널',
      metaDescription: '퇴사 시 동료들에게 나눠주는 답례품 쿠키, 예산과 분위기별 선택 기준을 정리했습니다.',
      targetKeywords: ['퇴사답례품쿠키', '퇴사선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/farewell-cookie-favor-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '개별 자리에 바로 놓을 수 있는 포장이 편리',
        content: '퇴사답례품은 보통 마지막 근무일에 각자의 책상에 놓거나 직접 나눠주는 방식으로 전달됩니다. 개별 포장된 쿠키 1~2개 단위 소포장이 나눠주기에도, 받는 사람이 부담 없이 받기에도 적당합니다.',
      },
      {
        id: 'sec-2',
        title: '메시지 카드는 짧고 담백하게',
        content: '거창한 문구보다 "그동안 감사했습니다" 정도의 짧고 담백한 인사가 부담 없이 받아들여집니다. 회사 분위기가 격식 있는 곳이라면 개인 이름을 넣은 메시지 카드를 함께 준비하는 것도 좋은 방법입니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-041',
    slug: 'wedding-favor-budget-guide',
    relatedSlugs: ['wedding-favor-by-guest-count', 'wedding-favor-online-shop-guide', 'gift-return-specialist-checklist'],
    title: '결혼답례품, 예산별로 실속있게 준비하는 법',
    subtitle: '1,000원대부터 5,000원대까지, 예산 구간별로 무엇이 달라지는지',
    excerpt: '결혼답례품 예산은 하객 수와 곱해지는 만큼 총액 부담이 커집니다. 구간별로 실속 있게 준비하는 기준을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1764380747789-f9a09e3c01f3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 3400,
    isFeatured: false,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['결혼답례품선물', '답례선물', '답례품쇼핑몰'],
    seo: {
      metaTitle: '결혼답례품, 예산별로 실속있게 준비하는 법 | 선물저널',
      metaDescription: '결혼답례품 예산 구간별(1천원대~5천원대) 품목 차이와 하객 수에 따른 총액 계산법을 정리했습니다.',
      targetKeywords: ['결혼답례품선물', '답례선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/wedding-favor-budget-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '개당 단가보다 총액을 먼저 계산하세요',
        content: '결혼답례품은 하객 수와 개당 단가를 곱한 총액이 예상보다 커지는 경우가 많습니다. 예산을 정할 때는 개당 가격이 아니라 예상 하객 수 기준 총 예산을 먼저 정하고, 그 안에서 개당 단가를 거꾸로 계산하는 순서가 실속 있습니다.',
      },
      {
        id: 'sec-2',
        title: '단가가 낮아도 포장으로 격을 높일 수 있다',
        content: '내용물 단가가 낮은 답례품이라도 포장을 정갈하게 하면 전체적인 만족도가 크게 달라집니다. 예산이 넉넉하지 않다면 내용물보다 포장 품질에 돈을 조금 더 쓰는 것도 방법입니다.',
      },
      {
        id: 'sec-3',
        title: '견적은 최소 2~3곳 비교',
        content: '같은 품목이라도 판매처에 따라 대량 주문 단가 차이가 꽤 큽니다. 발주 전 최소 2~3곳의 견적을 비교해보고, 배송비와 최소 주문 수량 조건까지 함께 확인하는 것이 총비용을 줄이는 방법입니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-042',
    slug: 'wedding-favor-online-shop-guide',
    relatedSlugs: ['wedding-favor-budget-guide', 'gift-return-specialist-checklist'],
    title: '결혼답례품 쇼핑몰, 온라인 주문 전 확인할 5가지',
    subtitle: '실물을 못 보고 주문하는 만큼, 후기와 샘플 확인이 필수입니다',
    excerpt: '온라인 답례품 쇼핑몰은 오프라인보다 선택지가 많지만, 실물 확인이 어려운 만큼 사전에 확인해야 할 것들이 있습니다.',
    coverImage: 'https://images.unsplash.com/photo-1674620213535-9b2a2553ef40?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 1900,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['결혼답례품쇼핑몰', '답례품쇼핑몰', '답례품전문'],
    seo: {
      metaTitle: '결혼답례품 쇼핑몰, 온라인 주문 전 확인할 5가지 | 선물저널',
      metaDescription: '온라인 답례품 쇼핑몰에서 대량 주문 전 확인해야 할 샘플, 후기, 배송기한, 환불 정책을 정리했습니다.',
      targetKeywords: ['결혼답례품쇼핑몰', '답례품쇼핑몰'],
      canonicalUrl: 'https://present.tipspedia.kr/article/wedding-favor-online-shop-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '샘플 주문이 가능한지 먼저 확인',
        content: '대량 주문 전에 소량 샘플을 먼저 받아볼 수 있는 쇼핑몰인지 확인하세요. 사진과 실물의 색상·크기 차이는 흔한 문제라, 샘플 확인 없이 대량 발주하면 만족스럽지 않은 결과를 되돌릴 수 없습니다.',
      },
      {
        id: 'sec-2',
        title: '최근 실제 구매자 후기를 확인',
        content: '평점보다 최근 3개월 이내 후기 내용을 확인하는 것이 더 정확합니다. 특히 대량 주문 관련 후기(배송 지연, 포장 파손 등)가 있는지 찾아보는 것이 실패를 줄이는 방법입니다.',
      },
      {
        id: 'sec-3',
        title: '배송 기한과 행사일 여유를 계산하세요',
        content: '결혼식 날짜에 맞춰 정확히 도착해야 하므로, 제작·배송 기간을 거꾸로 계산해서 최소 며칠 여유를 두고 주문해야 하는지 판매처에 명확히 확인해야 합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-043',
    slug: 'gift-return-specialist-checklist',
    relatedSlugs: ['gift-return-basics-guide', 'wedding-favor-online-shop-guide'],
    title: '답례품 전문 업체, 고르기 전 체크리스트',
    subtitle: '가격만 보고 정하면 후회하기 쉬운 답례품 업체 선택 기준',
    excerpt: '답례품 전문 업체는 검색만 해도 수십 곳이 나옵니다. 가격 비교 전에 먼저 확인해야 할 기준들을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1627955434623-3054d0d4cc7d?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 2500,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['답례품전문', '답례품쇼핑몰', '답례품추천'],
    seo: {
      metaTitle: '답례품 전문 업체, 고르기 전 체크리스트 | 선물저널',
      metaDescription: '답례품 전문 업체 선택 시 확인해야 할 최소 주문 수량, 샘플 제공 여부, 배송 기한, 환불 정책을 정리했습니다.',
      targetKeywords: ['답례품전문', '답례품쇼핑몰'],
      canonicalUrl: 'https://present.tipspedia.kr/article/gift-return-specialist-checklist',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '최소 주문 수량부터 확인',
        content: '답례품 전문 업체는 대부분 최소 주문 수량이 정해져 있습니다. 예상 하객 수보다 최소 주문 수량이 많으면 여유분 명목으로 소화할 수 있는지, 아니면 다른 업체를 찾아야 하는지 미리 계산해야 합니다.',
      },
      {
        id: 'sec-2',
        title: '커스텀 인쇄·각인 가능 여부',
        content: '이름이나 날짜를 넣는 커스텀 답례품을 원한다면, 해당 업체가 이 서비스를 제공하는지, 추가 비용은 얼마인지, 시안 확인 절차가 있는지 확인해야 합니다.',
      },
      {
        id: 'sec-3',
        title: '환불·교환 정책은 반드시 사전 확인',
        content: '커스텀 제작 상품은 대부분 단순 변심 환불이 불가능한 경우가 많습니다. 주문 확정 전 시안을 꼼꼼히 확인하고, 환불·교환 정책을 미리 숙지한 뒤 결제하는 것이 안전합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-044',
    slug: 'gift-return-basics-guide',
    relatedSlugs: ['gift-return-specialist-checklist', 'gift-return-box-packaging-guide'],
    title: '답례선물, 언제 무엇을 준비해야 할지 모르겠다면',
    subtitle: '답례품이 필요한 상황과 준비 순서를 처음부터 정리했습니다',
    excerpt: '답례품을 처음 준비한다면 무엇부터 시작해야 할지 막막할 수 있습니다. 상황별 준비 순서를 기초부터 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1674620213535-9b2a2553ef40?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 4,
    viewCount: 1600,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['답례선물', '답례품선물', '답례품추천'],
    seo: {
      metaTitle: '답례선물, 언제 무엇을 준비해야 할지 모르겠다면 | 선물저널',
      metaDescription: '결혼·돌잔치·장례 등 답례품이 필요한 상황과 처음 준비할 때의 순서를 기초부터 정리했습니다.',
      targetKeywords: ['답례선물', '답례품선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/gift-return-basics-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '답례품이 필요한 대표 상황',
        content: '답례품은 결혼식, 돌잔치, 장례식, 칠순·환갑잔치, 회사 행사(퇴사·승진) 등 축하나 감사의 자리에서 참석해준 사람들에게 감사 표시로 준비하는 것이 일반적입니다. 상황에 따라 격식과 예산 기준이 크게 다릅니다.',
      },
      {
        id: 'sec-2',
        title: '준비 순서 — 예산과 인원부터',
        content: '가장 먼저 예상 참석 인원을 파악하고, 이를 기준으로 총 예산을 정합니다. 이후 행사 성격에 맞는 품목을 고르고, 최소 2~3주 전에는 발주해 제작·배송 기간을 확보하는 순서가 안전합니다.',
      },
      {
        id: 'sec-3',
        title: '처음이라면 전문 업체 상담을 활용하세요',
        content: '답례품 전문 업체 중에는 상황을 설명하면 예산과 인원에 맞는 구성을 제안해주는 곳들이 있습니다. 처음 준비한다면 이런 상담 서비스를 먼저 활용해보는 것도 시행착오를 줄이는 방법입니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-045',
    slug: '70th-birthday-message-examples',
    relatedSlugs: ['70th-birthday-favor-guide', '70th-birthday-banner-text-guide', '60th-birthday-message-examples'],
    title: '칠순 문구, 자녀가 쓰기 좋은 축하 메시지 예시',
    subtitle: '현수막·카드·답례품에 넣을 수 있는 상황별 문구 정리',
    excerpt: '칠순 문구는 너무 격식 차리거나 너무 가벼우면 어색할 수 있습니다. 상황별로 쓰기 좋은 예시를 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1646442064656-1f5442f906d3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 3,
    viewCount: 4600,
    isFeatured: true,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      relationship: '부모님',
      ageGroup: '60대 이상',
      occasion: '생일',
    },
    tags: ['칠순문구', '칠순잔치답례품', '고희답례품'],
    seo: {
      metaTitle: '칠순 문구, 자녀가 쓰기 좋은 축하 메시지 예시 | 선물저널',
      metaDescription: '칠순 카드·현수막·답례품에 넣을 수 있는 자녀·손주용 축하 문구를 상황별로 정리했습니다.',
      targetKeywords: ['칠순문구', '칠순잔치답례품'],
      canonicalUrl: 'https://present.tipspedia.kr/article/70th-birthday-message-examples',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '자녀가 부모님께 쓰는 문구',
        content: '"아버지, 어머니 칠순을 진심으로 축하드립니다. 지금처럼 건강하게, 오래오래 함께해요"처럼 감사와 건강 기원을 함께 담는 것이 무난합니다. 지나치게 형식적인 한자어보다는 평소 쓰는 말투로 진심을 전하는 것이 더 자연스럽게 읽힙니다.',
      },
      {
        id: 'sec-2',
        title: '손주가 할머니·할아버지께 쓰는 문구',
        content: '"할머니, 할아버지 칠순 축하드려요! 앞으로도 건강하게 저희 곁에 오래 계셔주세요"처럼 짧고 다정한 표현이 어울립니다. 아이가 직접 쓴 손글씨라면 문구가 짧아도 그 자체로 의미가 있습니다.',
      },
      {
        id: 'sec-3',
        title: '답례품 카드에 넣을 짧은 문구',
        content: '답례품에 동봉하는 카드는 길게 쓰기보다 "귀한 걸음 해주셔서 감사합니다", "칠순 잔치에 함께해주셔서 감사드립니다" 정도로 짧고 정중하게 마무리하는 것이 일반적입니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-046',
    slug: '60th-birthday-message-examples',
    relatedSlugs: ['60th-birthday-banner-text-guide', '70th-birthday-message-examples'],
    title: '환갑 문구, 상황별로 다르게 써야 하는 이유',
    subtitle: '카드·현수막·초대장, 매체에 따라 문구 길이와 톤이 달라집니다',
    excerpt: '환갑 문구는 넣을 매체(카드, 현수막, 초대장)에 따라 길이와 톤을 다르게 준비하는 것이 자연스럽습니다.',
    coverImage: 'https://images.unsplash.com/photo-1646442064656-1f5442f906d3?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 3,
    viewCount: 3800,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      relationship: '부모님',
      ageGroup: '60대 이상',
      occasion: '생일',
    },
    tags: ['환갑문구', '환갑현수막문구'],
    seo: {
      metaTitle: '환갑 문구, 상황별로 다르게 써야 하는 이유 | 선물저널',
      metaDescription: '환갑 카드, 현수막, 초대장 등 매체별로 다르게 준비하는 환갑 축하 문구 예시를 정리했습니다.',
      targetKeywords: ['환갑문구', '환갑현수막문구'],
      canonicalUrl: 'https://present.tipspedia.kr/article/60th-birthday-message-examples',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '초대장은 정보 전달이 우선',
        content: '초대장에 들어가는 문구는 축하 메시지보다 일시·장소 같은 정보 전달이 우선이므로, "부모님의 환갑을 맞아 소중한 분들을 모시고자 합니다" 정도로 간결하게 목적을 밝히는 것이 자연스럽습니다.',
      },
      {
        id: 'sec-2',
        title: '현수막은 멀리서도 읽히게 짧게',
        content: '현수막 문구는 행사장 입구에서 멀리서도 눈에 들어와야 하므로 "OOO님 환갑을 축하합니다"처럼 핵심만 크고 짧게 넣는 것이 효과적입니다. 부가적인 설명은 최대한 줄이는 것이 읽기 편합니다.',
      },
      {
        id: 'sec-3',
        title: '카드는 개인적인 감정을 담아도 좋다',
        content: '초대장이나 현수막과 달리 개인이 전하는 카드에는 좀 더 개인적인 감정과 추억을 담아도 좋습니다. 함께한 시간에 대한 구체적인 감사 인사를 넣으면 더 진심이 전달됩니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-047',
    slug: '70th-birthday-banner-text-guide',
    relatedSlugs: ['70th-birthday-message-examples', '70th-birthday-favor-guide', '60th-birthday-banner-text-guide'],
    title: '칠순잔치 현수막 문구, 행사장에 걸기 좋은 표현',
    subtitle: '멀리서도 잘 읽히는 문구 길이와 배치 기준',
    excerpt: '칠순잔치 현수막은 행사장 분위기를 좌우합니다. 멀리서도 잘 읽히는 문구를 쓰는 기준을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1759442727146-55664527bcab?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 3,
    viewCount: 2000,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      relationship: '부모님',
      ageGroup: '60대 이상',
      occasion: '생일',
    },
    tags: ['칠순현수막문구', '칠순문구', '칠순잔치답례품'],
    seo: {
      metaTitle: '칠순잔치 현수막 문구, 행사장에 걸기 좋은 표현 | 선물저널',
      metaDescription: '칠순잔치 현수막 문구를 쓸 때 글자 수, 배치, 읽기 쉬운 정도를 어떻게 맞출지 정리했습니다.',
      targetKeywords: ['칠순현수막문구', '칠순문구'],
      canonicalUrl: 'https://present.tipspedia.kr/article/70th-birthday-banner-text-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '핵심 문구는 한 줄로 압축',
        content: '"OOO님 칠순을 축하합니다"처럼 누구의 칠순인지와 축하 메시지를 한 줄로 압축하는 것이 가장 널리 쓰이는 방식입니다. 여러 줄로 나누면 행사장 입구에서 순간적으로 읽히지 않을 수 있습니다.',
      },
      {
        id: 'sec-2',
        title: '글자 크기와 배치는 제작 업체와 상의',
        content: '현수막 크기에 따라 적정 글자 수와 크기가 달라지므로, 제작을 맡기는 업체에 행사장 규모를 알려주고 잘 읽히는 배치를 상의하는 것이 좋습니다. 문구가 너무 길면 제작 과정에서 글자 크기가 줄어들어 오히려 읽기 힘들어질 수 있습니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-048',
    slug: '60th-birthday-banner-text-guide',
    relatedSlugs: ['60th-birthday-message-examples', '70th-birthday-banner-text-guide'],
    title: '환갑잔치 현수막 문구, 자녀·손주가 준비할 때',
    subtitle: '누가 준비하느냐에 따라 달라지는 문구 톤',
    excerpt: '환갑잔치 현수막은 준비하는 사람(자녀·손주·회사 등)에 따라 문구 톤을 다르게 잡는 것이 자연스럽습니다.',
    coverImage: 'https://images.unsplash.com/photo-1759442727146-55664527bcab?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 3,
    viewCount: 1800,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      relationship: '부모님',
      ageGroup: '60대 이상',
      occasion: '생일',
    },
    tags: ['환갑현수막문구', '환갑문구'],
    seo: {
      metaTitle: '환갑잔치 현수막 문구, 자녀·손주가 준비할 때 | 선물저널',
      metaDescription: '환갑잔치 현수막 문구를 자녀, 손주, 회사 등 준비 주체별로 다르게 작성하는 기준을 정리했습니다.',
      targetKeywords: ['환갑현수막문구', '환갑문구'],
      canonicalUrl: 'https://present.tipspedia.kr/article/60th-birthday-banner-text-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '자녀가 준비할 때',
        content: '"사랑하는 어머니, 아버지의 환갑을 축하합니다"처럼 가족 관계를 밝히며 애정을 담은 표현이 자연스럽습니다.',
      },
      {
        id: 'sec-2',
        title: '손주가 준비할 때',
        content: '손주 이름을 함께 넣어 "OO, OO 올림" 식으로 마무리하면 누가 준비했는지 자연스럽게 드러나며 더 정감 있게 느껴집니다.',
      },
      {
        id: 'sec-3',
        title: '회사·단체에서 준비할 때',
        content: '개인적인 감정 표현보다는 "OOO님의 환갑을 진심으로 축하드립니다" 정도의 정중한 존칭 표현이 무난합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-049',
    slug: 'gift-return-box-packaging-guide',
    relatedSlugs: ['gift-return-basics-guide', 'gift-return-specialist-checklist'],
    title: '답례품 상자, 크기와 소재 고르는 기준',
    subtitle: '내용물에 맞는 상자 선택이 답례품 완성도를 좌우합니다',
    excerpt: '같은 내용물이라도 상자 크기와 소재에 따라 답례품의 인상이 크게 달라집니다. 선택 기준을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1674620213535-9b2a2553ef40?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-12',
    readTimeMinutes: 3,
    viewCount: 1400,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '답례품 큐레이터',
    },
    categories: {
      occasion: '답례품',
    },
    tags: ['답례품상자', '답례품포장', '답례품추천'],
    seo: {
      metaTitle: '답례품 상자, 크기와 소재 고르는 기준 | 선물저널',
      metaDescription: '답례품 상자의 크기, 소재(종이·플라스틱), 포장을 막는 방식 선택 기준을 정리했습니다.',
      targetKeywords: ['답례품상자', '답례품포장'],
      canonicalUrl: 'https://present.tipspedia.kr/article/gift-return-box-packaging-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '내용물보다 상자가 너무 크면 어색합니다',
        content: '상자가 내용물보다 지나치게 크면 배송이나 보관 중 내용물이 흔들려 손상될 위험이 있고, 받는 사람 입장에서도 실속이 없어 보일 수 있습니다. 내용물 부피에 맞는 상자 크기를 선택하는 것이 기본입니다.',
      },
      {
        id: 'sec-2',
        title: '소재는 내용물 특성에 맞춰서',
        content: '수분에 약한 디저트류는 습기를 차단하는 소재의 상자가, 무게가 있는 품목은 견고한 하드보드 상자가 적합합니다. 단순히 디자인만 보고 고르기보다 내용물 보호 기능을 함께 고려해야 합니다.',
      },
      {
        id: 'sec-3',
        title: '포장을 막는 방식도 확인하세요',
        content: '테이프 밀봉보다 자체 잠금 구조(슬리브형, 리본 고정형)가 있는 상자는 개봉 흔적 없이 깔끔하게 전달할 수 있어 선호도가 높습니다. 대량 주문 시 밀봉 작업에 걸리는 시간도 함께 고려하는 것이 좋습니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-050',
    slug: 'chuseok-gift-search-ranking',
    relatedSlugs: [
      'chuseok-gift-delivery-deadline-guide',
      '60s-parents-chuseok-gift-10man',
      'colleague-boss-chuseok-gift-50k',
    ],
    title: '추석 명절 선물 추천, 사람들이 가장 많이 찾아본 순위 1~10위',
    subtitle: '한 달 동안 네이버에서 실제로 검색된 횟수로 매긴 순위와, 품목마다 고를 때 확인할 점',
    excerpt: '지난 한 달 네이버 검색량으로 보면 추석 선물세트는 한우, 스팸, 과일 순으로 많이 찾아봤어요. 1위부터 10위까지 품목마다 고를 때 꼭 확인할 점을 함께 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1572056482082-a54a9e4bc648?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 7,
    viewCount: 0,
    isFeatured: true,
    isEditorPick: true,
    postType: 'trend',
    author: {
      name: '선물저널 편집팀',
      role: '트렌드 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석선물', '추석명절선물추천', '추석선물순위', '추석선물세트순위'],
    seo: {
      metaTitle: '추석 명절 선물 추천, 사람들이 가장 많이 찾아본 순위 1~10위 | 선물저널',
      metaDescription: '추석 명절 선물 추천을 네이버 한 달 검색량으로 정리했어요. 1위 한우, 2위 스팸, 3위 과일까지 품목별 순위와 고를 때 확인할 점을 담았습니다.',
      targetKeywords: ['추석 명절 선물 추천', '추석선물 순위', '추석선물세트 순위'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-gift-search-ranking',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '먼저 결론부터: 1위 한우, 2위 스팸, 3위 과일',
        content: '2026년 9월 13일에 네이버 검색광고 키워드 도구로 최근 한 달 검색량을 확인해 보니, 선물세트 중에서 사람들이 가장 많이 찾아본 건 한우였어요. 그다음이 스팸, 과일 순이에요.\n\n1위 한우 선물세트 — 60,100회\n2위 스팸 선물세트 — 42,100회\n3위 과일 선물세트 — 25,980회\n4위 김 선물세트 — 16,540회\n5위 한과 선물세트 — 13,670회\n6위 참치 선물세트 — 10,100회\n7위 떡 선물세트 — 6,600회\n8위 전복 선물세트 — 5,580회\n9위 꿀 선물세트 — 5,190회\n10위 참기름 선물세트 — 4,970회\n\n이 순위는 "많이 팔린 순위"가 아니라 "많이 찾아본 순위"예요. 요즘 다른 사람들이 무엇을 알아보고 있는지 참고하는 용도로 봐 주세요.',
      },
      {
        id: 'sec-2',
        title: '순위는 이렇게 매겼어요',
        content: '네이버 검색광고의 키워드 도구에서 "○○선물세트"처럼 같은 모양의 검색어로 PC와 모바일 검색 횟수를 더했어요. 검색어 모양을 맞춰야 품목끼리 공평하게 비교할 수 있기 때문이에요.\n\n최근 한 달은 8월 중순부터 추석 2주 전까지라서, 이 기간의 선물세트 검색은 대부분 추석 준비로 봐도 무리가 없어요. 다만 스팸이나 김처럼 평소에도 선물로 많이 찾는 품목은 숫자가 조금 크게 나올 수 있어요. 그래서 앞에 "추석"을 붙여 검색한 횟수도 품목마다 같이 적었어요.',
        tipBox: {
          title: '"추석"을 붙여 찾은 순위는 달라요',
          description: '"추석 ○○ 선물세트"로 검색한 횟수만 보면 과일(15,300회)이 1위, 한우(9,150회)가 2위, 떡(4,000회)이 3위예요. 추석이라는 날을 떠올리며 찾는 사람들은 과일과 떡을 먼저 떠올린다고 볼 수 있어요.',
        },
      },
      {
        id: 'sec-3',
        title: '1위 한우 — 받는 분 냉장고부터 생각하세요',
        content: '한 달 검색 60,100회 · "추석" 붙여 검색 9,150회\n\n한우는 명절 선물 하면 가장 먼저 떠오르는 품목이에요. 고를 때는 등급(1++, 1+, 1 같은 표시)과 부위 구성을 같이 보세요. 구이용인지, 국거리·불고기용인지에 따라 쓰임이 달라요.\n\n한우는 냉장이나 냉동으로 오기 때문에 받는 분 집 냉장고에 넣을 자리가 있는지가 생각보다 중요해요. 명절에는 음식이 많아서 냉장고가 금방 꽉 차요. 받는 날짜를 고를 수 있는 상품이면 받는 분이 집에 계신 날로 맞추세요.',
      },
      {
        id: 'sec-4',
        title: '2위 스팸 — 오래 두고 먹을 수 있어서 부담이 적어요',
        content: '한 달 검색 42,100회 · "추석" 붙여 검색 750회\n\n스팸 같은 캔 햄 세트는 상온에 오래 둘 수 있어서, 받는 분이 바로 먹지 않아도 괜찮아요. 여러 집에 똑같이 보내야 할 때 고르기 쉬운 품목이에요.\n\n세트마다 캔 크기와 개수, 식용유 같은 다른 상품이 섞였는지가 달라요. 사진만 보지 말고 구성표를 꼭 확인하세요. 건강 때문에 가공식품을 줄이는 분께는 과일이나 꿀 같은 다른 품목을 생각해 보세요.',
      },
      {
        id: 'sec-5',
        title: '3위 과일 — "추석"을 붙이면 1위예요',
        content: '한 달 검색 25,980회 · "추석" 붙여 검색 15,300회\n\n과일은 "추석 선물"이라는 말과 함께 찾을 때 가장 많이 검색되는 품목이에요. 과일 중에서는 사과 선물세트(7,050회)와 배 선물세트(5,060회)를 많이 찾았어요.\n\n과일은 배송 중에 멍이 들 수도 있어서, 받자마자 상자를 열어 상태를 봐 달라고 말씀드리는 게 좋아요. 문제가 있으면 바로 사진을 찍어 두면 교환받기 쉬워요. 오래 두기 어려운 품목이니 받는 날짜도 꼭 맞추세요.',
      },
      {
        id: 'sec-6',
        title: '4위 김 — 가볍고 보관이 쉬워요',
        content: '한 달 검색 16,540회 · "추석" 붙여 검색 930회\n\n김 세트는 가볍고 부피가 작아서 택배로 보내기도, 직접 들고 가기도 편해요. 오래 두고 드실 수 있는 것도 장점이에요.\n\n조미김인지, 김밥이나 반찬에 쓰는 구운 김인지 먼저 확인하세요. 식구가 적은 집에는 작은 봉지로 나뉜 도시락 김이 쓰기 편해요.',
      },
      {
        id: 'sec-7',
        title: '5위 한과 — 어르신이 반가워하지만 날짜를 꼭 보세요',
        content: '한 달 검색 13,670회 · "추석" 붙여 검색 1,870회\n\n한과는 약과, 유과, 강정처럼 명절 분위기가 나는 전통 과자예요. 부모님이나 할머니·할아버지 댁에 보내면 반가워하시는 경우가 많아요.\n\n제품마다 유통기한이 꽤 다르니 상세 페이지에서 날짜를 꼭 확인하세요. 딱딱한 강정은 이가 약한 분께 불편할 수 있으니, 그런 분께는 부드러운 약과나 유과가 많이 든 구성을 고르세요.',
      },
      {
        id: 'sec-8',
        title: '6위 참치 — 스팸과 함께 많이 비교해요',
        content: '한 달 검색 10,100회 · "추석" 붙여 검색 340회\n\n참치 캔 세트도 스팸처럼 오래 둘 수 있어서 여러 곳에 보내기 좋아요. 참치만 들어 있는 세트도 있고, 스팸이나 식용유와 섞인 세트도 있어요.\n\n요리를 자주 하는 집이라면 섞인 구성이, 혼자 사는 분이라면 작은 캔 여러 개가 든 세트가 쓰기 편해요.',
      },
      {
        id: 'sec-9',
        title: '7위 떡 — 받는 날 도착하는지가 제일 중요해요',
        content: '한 달 검색 6,600회 · "추석" 붙여 검색 4,000회\n\n떡은 "추석"을 붙여 검색한 순위로는 3위일 만큼 명절에 많이 찾는 선물이에요. 송편처럼 추석과 잘 어울리는 것도 많아요.\n\n떡은 금방 굳거나 상할 수 있어서, 받는 날에 맞춰 도착하는지가 가장 중요해요. 냉동으로 오는 떡이면 받는 분 냉동실 자리도 생각해 주세요. 받는 분이 멀리 사신다면 오래 두는 품목이 마음 편할 수 있어요.',
      },
      {
        id: 'sec-10',
        title: '8위 전복 — 손질할 수 있는 분께 보내세요',
        content: '한 달 검색 5,580회 · "추석" 붙여 검색 100회\n\n전복은 귀한 느낌이 있어서 어른께 드리는 선물로 많이 찾아요. 살아 있는 채로 오는 활전복과, 손질해서 얼린 냉동 전복이 있어요.\n\n활전복은 받자마자 손질해야 해서, 받는 분이 직접 손질할 수 있는지 먼저 생각해 보세요. 손질이 부담스러운 집이라면 손질된 냉동 제품이 더 편해요.',
      },
      {
        id: 'sec-11',
        title: '9위 꿀 — 오래 두고 드실 수 있어요',
        content: '한 달 검색 5,190회 · "추석" 붙여 검색 90회\n\n꿀은 오래 보관할 수 있고, 차에 타거나 요리에 넣어 두루 쓸 수 있어요. 병이 깨지지 않게 포장이 튼튼한지 구매 후기를 보고 고르세요.\n\n꿀은 종류(아카시아꿀, 잡화꿀 등)와 원산지 표시가 제품마다 다르니 상세 페이지에서 확인하세요.',
      },
      {
        id: 'sec-12',
        title: '10위 참기름 — 요리하는 집에 반가운 선물이에요',
        content: '한 달 검색 4,970회 · "추석" 붙여 검색 40회\n\n참기름·들기름 세트는 매일 요리하는 집이라면 쓸 곳이 많아요. 병으로 오기 때문에 배송 중에 깨지거나 새지 않게 포장을 꼼꼼히 하는 곳을 고르세요.\n\n참기름은 한 번 열면 향이 점점 약해지니, 식구가 적은 집에는 작은 병 여러 개로 된 세트가 더 알맞아요.',
      },
      {
        id: 'sec-13',
        title: '11위부터는 이런 품목이 있어요',
        content: '10위 밖에서는 홍삼(3,930회), 커피(3,650회), 굴비(3,240회), 와인(2,430회), 샴푸(1,910회), 생활용품(1,100회), 견과(1,100회) 선물세트를 많이 찾았어요.\n\n홍삼은 브랜드 이름으로 따로 찾는 경우도 있어서, 실제 관심은 이 숫자보다 클 수 있어요. 식단을 조절하거나 음식 알레르기가 있는 분께는 샴푸나 생활용품처럼 음식이 아닌 세트가 부담이 없어요.',
      },
      {
        id: 'sec-14',
        title: '순위보다 중요한 건 받는 분이에요',
        content: '많이 찾는 품목이 곧 나에게 맞는 선물은 아니에요. 고르기 전에 이 네 가지만 떠올려 보세요.\n\n1. 받는 분 집에 식구가 몇 명인지\n2. 냉장고·냉동실에 자리가 있는지\n3. 이가 약하거나 드시지 못하는 음식이 있는지\n4. 받는 날 집에 계시는지\n\n부모님이나 직장 상사·거래처처럼 받는 분이 정해져 있다면, 아래 글에서 더 좁혀 볼 수 있어요.',
        links: [
          {
            slug: '60s-parents-chuseok-gift-10man',
            label: '60대 이상 부모님께 드리는 추석 선물 고르기',
          },
          {
            slug: 'colleague-boss-chuseok-gift-50k',
            label: '직장 상사·거래처 추석 선물 5만원대 고르기',
          },
        ],
      },
      {
        id: 'sec-15',
        title: '주문은 조금 일찍 해 두세요',
        content: '올해 추석은 9월 25일(금)이에요. 추석 직전에는 택배 물량이 몰려서 원하는 날에 못 받을 수도 있어요. 떡이나 과일처럼 오래 못 두는 품목일수록, 받는 날짜를 정할 수 있는지 먼저 확인하세요.\n\n받는 분이 공무원이나 선생님처럼 청탁금지법 대상이라면 선물 금액에 한도가 있어요. 보내기 전에 꼭 확인하세요.',
        links: [
          {
            slug: 'chuseok-gift-delivery-deadline-guide',
            label: '추석 선물 택배 마감일 확인하기',
          },
          {
            slug: 'teachers-day-gratitude-tea-set-under-30k',
            label: '선생님 선물 전에 청탁금지법 확인하기',
          },
        ],
      },
    ],
    products: [],
  },
  {
    id: 'art-051',
    slug: 'chuseok-hanwoo-gift-set-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', 'chuseok-beef-gift-set-guide', '60s-parents-chuseok-gift-10man'],
    title: '추석 한우선물세트, 등급 표시와 부위 구성 확인하는 법',
    subtitle: '1++·1+·1등급이 뭘 뜻하는지부터, 냉장고 자리까지 미리 생각해두세요',
    excerpt: '한우선물세트는 등급과 부위 구성을 모르고 고르면 가격만 보고 결정하기 쉽습니다. 등급 표시 읽는 법과 받는 분 상황에 맞춘 부위 고르는 법을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1690983325551-b922137727be?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: true,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석한우선물세트', '한우추석선물세트', '명절한우선물세트', '추석선물한우'],
    seo: {
      metaTitle: '추석 한우선물세트, 등급 표시와 부위 구성 확인하는 법 | 선물저널',
      metaDescription: '한우선물세트를 고를 때 1++·1+·1등급이 뭘 뜻하는지, 구이용과 국거리용 부위 구성은 어떻게 다른지 정리했습니다.',
      targetKeywords: ['추석한우선물세트', '한우추석선물세트', '명절한우선물세트'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-hanwoo-gift-set-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '등급 표시, 숫자와 플러스가 뭘 뜻할까요',
        content: '한우 등급은 1++, 1+, 1, 2, 3등급으로 나뉩니다. 숫자와 플러스가 많을수록 마블링(고기 사이에 낀 지방)이 많다는 뜻이에요. 마블링이 많으면 구웠을 때 부드럽고 육즙이 많지만, 그만큼 가격도 올라갑니다.\n\n선물로는 1++나 1+ 등급을 많이 고르지만, 받는 분이 기름진 고기보다 담백한 고기를 좋아하신다면 1등급도 충분히 좋은 선택이 될 수 있어요.',
      },
      {
        id: 'sec-2',
        title: '구이용과 국거리용, 부위 구성부터 확인하세요',
        content: '세트 이름은 비슷해도 안에 들어 있는 부위가 다를 수 있습니다. 등심·안심처럼 구워 먹기 좋은 부위인지, 양지·사태처럼 끓여 먹기 좋은 부위인지 상세 페이지에서 꼭 확인하세요.\n\n받는 분이 자주 요리하지 않는다면 손질이 쉬운 불고기용이나 국거리용이 더 실용적일 수 있어요. 구이용은 신선할 때 바로 먹어야 맛있기 때문에, 받는 날 바로 요리할 수 있는지도 함께 생각해보세요.',
        tipBox: {
          title: '한우는 냉장고 자리부터 생각하세요',
          description: '한우는 부피가 있어서 명절 음식이 가득한 냉장고에 넣을 자리가 부족할 수 있어요. 냉장 상품인지 냉동 상품인지 확인하고, 받는 분 집 냉장고 사정도 함께 고려하면 좋습니다.',
        },
      },
      {
        id: 'sec-3',
        title: '포장과 원산지 표시도 함께 봐두세요',
        content: '한우는 개체마다 이력번호가 있어서, 포장지에서 원산지와 이력번호를 확인할 수 있습니다. 선물용으로 나온 세트는 대부분 보자기나 상자로 포장되어 있는데, 포장 상태가 배송 중에 훼손되지 않는지 후기를 함께 살펴보는 것도 도움이 됩니다.',
      },
    ],
    faq: [
      {
        q: '한우와 그냥 국내산 소고기는 다른 건가요?',
        a: '네, 다릅니다. 한우는 한국 고유 품종의 소를 말하고, 국내산 소고기는 외국 품종이라도 국내에서 키운 소면 표시할 수 있어요. 포장지에서 "한우"라는 표시를 직접 확인하는 것이 정확합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-052',
    slug: 'chuseok-beef-gift-set-guide',
    relatedSlugs: ['chuseok-hanwoo-gift-set-guide', 'chuseok-gift-search-ranking', '60s-parents-chuseok-gift-10man'],
    title: '추석 소고기선물세트, 한우와 수입산은 뭐가 다를까요',
    subtitle: '가격 차이가 나는 이유와, 예산에 맞춰 고르는 기준을 정리했습니다',
    excerpt: '소고기선물세트를 검색하면 한우 세트와 수입산 세트가 섞여 나옵니다. 둘의 차이와 예산에 맞는 선택 기준을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1690983323238-0b91789e1b5a?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석소고기선물세트', '소고기추석선물세트', '추석한우선물세트'],
    seo: {
      metaTitle: '추석 소고기선물세트, 한우와 수입산은 뭐가 다를까요 | 선물저널',
      metaDescription: '소고기선물세트를 고를 때 한우와 수입산의 가격·맛 차이, 예산에 맞춰 고르는 기준을 정리했습니다.',
      targetKeywords: ['추석소고기선물세트', '소고기추석선물세트'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-beef-gift-set-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '한우와 수입산, 가격 차이가 나는 이유',
        content: '한우는 국내에서 키우는 기간이 길고 사육 비용이 많이 들어서 수입산보다 가격이 높게 형성됩니다. 반면 수입산 소고기(주로 미국산, 호주산)는 상대적으로 가격이 낮으면서도 부위별 맛의 특성이 뚜렷한 편이에요.\n\n"소고기선물세트"라고만 검색하면 두 가지가 섞여서 나오니, 상세 페이지에서 원산지를 꼭 확인하고 고르는 것이 중요합니다.',
      },
      {
        id: 'sec-2',
        title: '예산에 맞춰 고르는 기준',
        content: '예산이 넉넉하고 명절이라는 특별함을 강조하고 싶다면 한우가 무난한 선택이에요. 반대로 여러 곳에 선물해야 해서 예산을 나눠야 한다면, 수입산 중에서도 등급이 높은 상품을 고르는 것이 실속 있는 방법입니다.\n\n같은 예산이라면 한우 저등급보다 수입산 고급 부위가 더 만족스러울 수 있으니, 등급과 부위를 함께 비교해보세요.',
      },
      {
        id: 'sec-3',
        title: '조리 방법에 맞는 부위 고르기',
        content: '구이로 드실 계획이면 등심이나 채끝처럼 마블링이 있는 부위가, 국이나 찜으로 드실 계획이면 양지나 사태처럼 결이 있는 부위가 더 잘 어울립니다. 받는 분의 조리 습관을 미리 알고 있다면 그에 맞춰 부위를 선택하는 것이 좋습니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-053',
    slug: 'daycare-chuseok-gift-guide',
    relatedSlugs: ['kindergarten-birthday-favor-allergy-guide', 'new-semester-teacher-gift-under-30k', 'chuseok-gift-search-ranking'],

    title: "어린이집 선생님 선물, 얼마가 적당하고 언제 드려야 할까요 (원 규정 확인부터)",

    subtitle: "명절뿐 아니라 연말·종업식에도 같은 순서로 확인하면 됩니다",

    excerpt: "어린이집 선생님 선물은 원 규정 확인이 가장 먼저이고, 가능하다면 부담 없는 실용품을 여유 있게 전달하면 됩니다. 확인 순서와 금액·시점 기준을 정리했습니다.",
    coverImage: 'https://images.unsplash.com/photo-1620398722262-969d8f2bc875?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: true,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },

    tags: ["어린이집명절선물", "어린이집선생님선물", "어린이집선물금액", "어린이집종업식선물", "어린이집연말선물"],
    seo: {
      metaTitle: "어린이집 선생님 선물 금액·시점 기준, 원 규정 확인 순서 | 선물저널",
      metaDescription: "어린이집 선생님 선물은 원 규정 확인이 먼저입니다. 가능하다면 소소한 실용품을 연휴나 행사 며칠 전에 전달하세요. 확인 순서와 금액·시점 기준을 확인하세요. 연말·종업식에도 같습니다.",
      targetKeywords: ["어린이집명절선물", "어린이집 선생님 선물", "어린이집 선물 금액", "어린이집 종업식 선물", "어린이집 연말 선물"],
      canonicalUrl: 'https://present.tipspedia.kr/article/daycare-chuseok-gift-guide',
    },
    bodySections: [{"id": "sec-1", "title": "가장 먼저 원 규정을 확인하세요", "content": "결론부터 말씀드리면, 선물을 준비하기 전에 원 안내문이나 가정통신문으로 선물 수령 규정을 확인하는 것이 순서입니다. 국공립 어린이집은 청탁금지법 등 관련 규정 때문에 선물이 제한될 수 있고, 사립도 원 자체 방침으로 사양하는 경우가 있습니다.\n규정을 모르겠다면 원에 직접 문의하거나, 선물 대신 아이 편으로 짧은 감사 카드만 전달하는 방법도 있습니다. 선생님을 곤란하게 하지 않는 것이 가장 중요합니다.\n명절뿐 아니라 연말이나 종업식 때도 같은 순서로 확인하면 됩니다.", "tipBox": {"title": "확인 한 줄이 가장 안전합니다", "description": "\"선물을 가져와도 되는지 궁금합니다\"라고 간단히 문의하면 됩니다. 원마다 기준이 다르니 이웃 학부모 이야기만 믿지 마세요."}}, {"id": "sec-2", "title": "선물이 가능하다면 이런 선물이 무난합니다", "content": "부담 없는 실용품이 받아들여지는 편입니다.\n핸드크림이나 립밤: 소포장이라 여러 선생님께 나눠 드리기 쉽습니다.\n티백·차 세트: 쉬는 시간에 드실 수 있습니다.\n간단한 다과: 원 전체가 나눠 먹을 수 있는 구성이 좋습니다. 알레르기 표시를 확인하세요.\n손편지나 아이 그림 카드: 비용 부담 없이 마음을 전할 수 있습니다.\n금액은 정해진 기준이 없습니다. 너무 고가의 선물은 선생님에게 오히려 부담이 되니 소소한 선에서 정하세요. 가장 안전한 기준은 원 안내를 따르는 것입니다."}, {"id": "sec-2b", "title": "여러 학부모가 함께 준비할 때", "content": "학부모끼리 모아서 하는 선물은 원 방침이 다를 수 있으니 반드시 확인하세요. 한 분이 대표로 정하면 금액 부담이 커지거나 참여하지 못하는 분이 생겨 불편해질 수 있습니다.\n단체 선물은 금액을 아주 작게 정하고, 참여는 자율로 하는 것이 분위기를 해치지 않습니다. 원이 학부모 대표를 통한 선물을 받지 않는다면 카드 한 장으로 마음을 전하는 쪽이 낫습니다.\n개별로 준비한다면 다른 학부모와 비교하지 않아도 되는 소소한 선으로 정하세요. 아이가 직접 그린 그림이나 손편지는 가장 부담 없는 선택입니다."}, {"id": "sec-3", "title": "언제 전달하면 좋을까요", "content": "연휴나 행사 당일 직전은 원도 선생님도 바쁩니다. 연휴나 종업식 며칠 전, 여유 있는 날에 전달하는 편이 서로에게 편합니다.\n다른 학부모 눈에 띄지 않게 등원 시간에 간단히 전하거나, 원이 안내한 방식을 따르세요.", "links": [{"slug": "new-semester-teacher-gift-under-30k", "label": "새 학기 선생님 선물 3만원 이하 보기"}, {"slug": "kindergarten-birthday-favor-allergy-guide", "label": "어린이집 답례품 알레르기 확인법 보기"}]}, {"id": "sec-4", "title": "이런 선물은 피하세요", "content": "고가의 선물, 상품권이나 현금은 규정에 걸리기 쉽습니다. 개별 선물이 아니라 학부모끼리 모아서 하는 선물도 원 방침을 확인해야 합니다.\n알레르기가 있을 수 있는 식품은 성분과 표시를 확인하세요."}, {"id": "sec-3b", "title": "카드에 이렇게 적어 보세요", "content": "선물을 사양하는 원이라면 짧은 감사 카드가 좋습니다. 아이가 좋아하는 활동이나 선생님께 고마웠던 순간을 한두 줄 적으면 충분합니다.\n거창한 표현보다 구체적인 장면이 마음에 남습니다. 예를 들어 아이가 낯선 환경에 적응하도록 도와주신 점이나 식습관을 잡아 주신 점처럼 실제로 있었던 일을 쓰세요.\n연말이나 종업식이라면 한 해 동안의 감사를 짧게 더하세요. 읽는 데 오래 걸리지 않는 길이가 좋습니다."}],

    faq: [{"q": "어린이집 선생님 선물은 얼마가 적당한가요?", "a": "정해진 금액은 없습니다. 원 규정을 먼저 확인하고, 가능하다면 부담 없는 소소한 실용품 정도로 정하세요."}, {"q": "국공립 어린이집 선생님께는 선물을 드리면 안 되나요?", "a": "청탁금지법 등 관련 규정으로 담임 선생님이 선물을 받는 것이 제한될 수 있습니다. 정확한 기준은 원에 직접 확인하는 것이 가장 안전합니다."}, {"q": "어린이집 선생님 선물은 언제 드리나요?", "a": "연휴나 행사 며칠 전 여유 있는 날이 서로에게 편합니다. 원이 안내한 방식이 있다면 그것을 따르세요."}],
    products: [],
  },
  {
    id: 'art-054',
    slug: 'chuseok-fruit-gift-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', 'chuseok-hanwoo-gift-set-guide', '60s-parents-chuseok-gift-10man'],
    title: '추석 선물 과일, 사과와 배 비율은 이렇게 정하세요',
    subtitle: '보관 기간이 짧은 만큼, 받는 날짜부터 먼저 확인해야 합니다',
    excerpt: '추석 선물로 과일을 고를 때는 사과와 배의 비율, 그리고 받는 날짜가 중요합니다. 확인할 점을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1634385193839-ea3e2dfff4bf?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석선물과일', '추석선물세트과일', '추석과일선물세트'],
    seo: {
      metaTitle: '추석 선물 과일, 사과와 배 비율은 이렇게 정하세요 | 선물저널',
      metaDescription: '추석 과일 선물세트를 고를 때 사과와 배 비율, 신선도 확인법, 받는 날짜를 맞추는 이유를 정리했습니다.',
      targetKeywords: ['추석선물과일', '추석선물세트과일'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-fruit-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '사과와 배, 비율은 받는 분 취향에 맞추세요',
        content: '전통적으로 차례상에는 사과와 배가 함께 오르지만, 선물로는 받는 분이 더 좋아하는 과일 비중을 높이는 것도 좋은 방법이에요. 세트마다 사과와 배의 개수 비율이 다르니 상세 페이지에서 구성을 확인하세요.',
      },
      {
        id: 'sec-2',
        title: '크기와 등급 표시 확인하기',
        content: '과일은 크기(대과·중과)와 당도 등급으로 나뉘어 팔립니다. 크기가 크다고 무조건 맛있는 것은 아니니, 후기에서 실제 맛과 신선도에 대한 평가를 함께 살펴보는 것이 도움이 됩니다.',
      },
      {
        id: 'sec-3',
        title: '받는 날짜부터 먼저 정하세요',
        content: '과일은 오래 보관하기 어려운 품목이라, 받는 분이 집에 계신 날에 맞춰 배송되도록 날짜를 지정하는 것이 중요합니다. 명절 직전에는 택배가 몰려 배송이 늦어질 수 있으니 여유 있게 주문하세요.',
      },
    ],
    products: [],
  },
  {
    id: 'art-055',
    slug: 'chuseok-hangwa-gift-set-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', 'chuseok-rice-cake-gift-guide', 'chuseok-nuts-gift-guide'],
    title: '추석 한과선물세트, 유통기한과 딱딱한 정도 확인하기',
    subtitle: '어르신께 드릴 땐 특히 두 가지를 먼저 챙기세요',
    excerpt: '한과는 명절 선물로 무난하지만, 유통기한과 식감을 확인하지 않으면 받는 분이 드시기 불편할 수 있습니다.',
    coverImage: 'https://images.unsplash.com/photo-1699865580838-8347da7f218c?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석한과선물세트', '추석선물한과'],
    seo: {
      metaTitle: '추석 한과선물세트, 유통기한과 딱딱한 정도 확인하기 | 선물저널',
      metaDescription: '한과선물세트를 고를 때 유통기한, 딱딱한 정도, 어르신께 드릴 때 확인할 점을 정리했습니다.',
      targetKeywords: ['추석한과선물세트', '추석선물한과'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-hangwa-gift-set-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '유통기한은 생각보다 짧을 수 있습니다',
        content: '한과는 기름에 튀기거나 꿀에 조려 만드는 특성상, 공장에서 대량 생산한 제품이라도 유통기한이 예상보다 짧게 표시된 경우가 있습니다. 명절이 지나고도 한동안 두고 드실 수 있도록 유통기한을 미리 확인하세요.',
      },
      {
        id: 'sec-2',
        title: '어르신께는 딱딱한 정도를 먼저 확인하세요',
        content: '유과나 강정처럼 딱딱하거나 이에 붙는 식감의 한과는 틀니를 하신 어르신이나 치아가 약하신 분께는 불편할 수 있습니다. 약과처럼 상대적으로 부드러운 구성이 많은 세트를 고르는 것이 안전합니다.',
        tipBox: {
          title: '개별 포장 여부도 함께 확인하세요',
          description: '한과는 눅눅해지기 쉬운 간식이라, 낱개로 포장되어 있는 제품이 신선하게 오래 보관하기 좋습니다.',
        },
      },
      {
        id: 'sec-3',
        title: '전통 한과와 퓨전 한과, 구성 확인하기',
        content: '요즘은 초콜릿이나 견과류를 넣은 퓨전 한과도 많이 나옵니다. 전통적인 맛을 선호하시는 분께는 약과·유과 위주의 구성을, 젊은 세대에게는 퓨전 한과가 섞인 구성을 고려해보세요.',
      },
    ],
    products: [],
  },
  {
    id: 'art-056',
    slug: 'chuseok-rice-cake-gift-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', 'chuseok-hangwa-gift-set-guide', 'chuseok-gift-delivery-deadline-guide'],
    title: '추석 떡선물, 받는 날짜부터 먼저 맞추세요',
    subtitle: '떡은 다른 명절 선물보다 훨씬 빨리 상할 수 있습니다',
    excerpt: '떡은 신선식품이라 유통기한이 짧습니다. 추석 떡선물을 고를 때 가장 먼저 확인해야 할 것은 배송 날짜입니다.',
    coverImage: 'https://images.unsplash.com/photo-1599012357324-80c2bf6dff5e?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 3,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석떡선물', '추석선물떡'],
    seo: {
      metaTitle: '추석 떡선물, 받는 날짜부터 먼저 맞추세요 | 선물저널',
      metaDescription: '추석 떡선물은 유통기한이 짧습니다. 냉동 여부, 배송 날짜 지정, 보관 방법을 정리했습니다.',
      targetKeywords: ['추석떡선물', '추석선물떡'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-rice-cake-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '떡은 왜 유통기한이 짧을까요',
        content: '떡은 방부제를 넣지 않는 것이 일반적이라 실온에서는 하루 이틀 안에 딱딱해지거나 상할 수 있습니다. 그래서 떡선물은 다른 명절 선물보다 배송 날짜를 훨씬 정확하게 맞춰야 합니다.',
      },
      {
        id: 'sec-2',
        title: '냉동 떡인지 생떡인지 확인하기',
        content: '일부 업체는 떡을 급속 냉동해서 배송합니다. 이 경우 받는 분이 냉동실에서 자연 해동하거나 찜기에 데워야 하니, 받는 분께 미리 안내해드리는 것이 좋습니다. 생떡(냉동하지 않은 떡)은 받는 즉시 드시거나 짧은 시간 안에 냉동 보관해야 합니다.',
      },
      {
        id: 'sec-3',
        title: '받는 분이 집에 계신 날로 배송 날짜를 정하세요',
        content: '떡은 상온에 오래 방치되면 금방 상하기 때문에, 받는 분이 확실히 댁에 계신 날로 배송일을 지정하는 것이 중요합니다. 명절 당일보다는 하루 이틀 전으로 잡는 것이 안전합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-057',
    slug: 'chuseok-seaweed-gift-set-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', 'chuseok-nuts-gift-guide', 'company-chuseok-gift-guide'],
    title: '추석 선물세트 김, 조미김과 구운김 중 뭘 고를까요',
    subtitle: '보관이 쉬워서 명절 선물로 인기 있는 이유와 고르는 기준',
    excerpt: '김선물세트는 부피가 작고 오래 보관할 수 있어 명절 선물로 자주 쓰입니다. 조미김과 구운김의 차이와 고르는 기준을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1563998956996-5c863bfe0dfd?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 3,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석선물세트김', '추석김선물세트', '추석선물김'],
    seo: {
      metaTitle: '추석 선물세트 김, 조미김과 구운김 중 뭘 고를까요 | 선물저널',
      metaDescription: '김선물세트를 고를 때 조미김과 구운김의 차이, 낱개 포장 확인법, 보관 기준을 정리했습니다.',
      targetKeywords: ['추석선물세트김', '추석김선물세트'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-seaweed-gift-set-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '조미김과 구운김, 뭐가 다를까요',
        content: '조미김은 참기름과 소금으로 밑간을 해서 그대로 먹기 좋게 만든 김이고, 구운김은 밑간 없이 살짝 구워 다른 요리에 활용하기 좋은 김입니다. 밥반찬으로 바로 드실 분께는 조미김이, 김밥이나 요리에 쓰실 분께는 구운김이 더 실용적입니다.',
      },
      {
        id: 'sec-2',
        title: '낱개 포장이 보관에 유리합니다',
        content: '김은 눅눅해지기 쉬운 식품이라, 큰 봉지 하나보다 낱개로 소포장된 제품이 마지막 한 장까지 바삭하게 보관하기 좋습니다. 세트 구성에서 총 매수와 포장 단위를 함께 확인하세요.',
      },
      {
        id: 'sec-3',
        title: '보관은 서늘하고 습기 없는 곳에',
        content: '김은 습기에 특히 약합니다. 개봉 후에는 밀봉해서 서늘한 곳에 보관해야 눅눅해지지 않아요. 선물할 때 이런 보관 팁을 함께 알려드리면 더 오래 맛있게 드실 수 있습니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-058',
    slug: 'chuseok-dried-persimmon-gift-set-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', '60s-parents-chuseok-gift-10man', 'chuseok-hangwa-gift-set-guide'],
    title: '추석 곶감선물세트, 건시와 반건시 차이부터 아세요',
    subtitle: '수분 함량에 따라 식감과 보관법이 크게 달라집니다',
    excerpt: '곶감을 고를 때 건시와 반건시를 구분하지 않으면 원하는 식감과 다를 수 있습니다. 차이와 보관법을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1670978939385-dfe1dd4c6c0b?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석곶감선물세트', '추석선물곶감'],
    seo: {
      metaTitle: '추석 곶감선물세트, 건시와 반건시 차이부터 아세요 | 선물저널',
      metaDescription: '곶감선물세트를 고를 때 건시와 반건시의 식감·보관법 차이, 하얀 가루의 정체를 정리했습니다.',
      targetKeywords: ['추석곶감선물세트', '추석선물곶감'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-dried-persimmon-gift-set-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '건시와 반건시, 수분 함량이 다릅니다',
        content: '건시는 감을 오랫동안 말려 수분이 거의 빠진 상태로, 쫀득하고 진한 단맛이 특징입니다. 반건시는 상대적으로 짧게 말려 수분이 남아 있어 홍시에 가까운 부드러운 식감을 가지고 있어요. 어떤 식감을 좋아하시는지에 따라 골라야 합니다.',
      },
      {
        id: 'sec-2',
        title: '표면의 하얀 가루, 곰팡이가 아닙니다',
        content: '곶감 표면에 생기는 하얀 가루는 감 속 당분이 밖으로 나와 결정화된 것으로, 오히려 잘 마른 곶감이라는 신호입니다. 다만 색이 검게 변하거나 냄새가 이상하다면 상한 것이니 구분해서 확인하세요.',
      },
      {
        id: 'sec-3',
        title: '보관은 냉동이 안전합니다',
        content: '곶감은 실온에 오래 두면 마르거나 곰팡이가 생길 수 있어서, 오래 두고 드실 계획이라면 냉동 보관을 추천합니다. 낱개로 포장해서 얼리면 필요할 때마다 꺼내 드시기 편합니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-059',
    slug: 'company-chuseok-gift-guide',
    relatedSlugs: ['colleague-boss-chuseok-gift-50k', 'chuseok-gift-search-ranking', 'chuseok-seaweed-gift-set-guide'],
    title: '회사 추석선물, 직원 예산 정하는 기준과 나눠주는 법',
    subtitle: '전 직원에게 같은 선물을 돌릴 때 확인해야 할 것들',
    excerpt: '회사에서 직원들에게 추석선물을 돌릴 때는 개인 선물과 다른 기준이 필요합니다. 예산 정하는 법과 나눠주는 방법을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1618381801643-3d253a63a386?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 4,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['회사추석선물', '직원추석선물', '회사명절선물'],
    seo: {
      metaTitle: '회사 추석선물, 직원 예산 정하는 기준과 나눠주는 법 | 선물저널',
      metaDescription: '회사에서 직원들에게 추석선물을 돌릴 때 예산 정하는 기준, 세금 처리, 나눠주는 방법을 정리했습니다.',
      targetKeywords: ['회사추석선물', '직원추석선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/company-chuseok-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '전 직원 대상이라면 호불호가 적은 품목으로',
        content: '개인 취향을 다 맞추기 어려운 만큼, 명절선물은 대부분 좋아하는 품목(한우·스팸·과일·상품권 등)으로 정하는 것이 무난합니다. 알레르기나 종교적 이유로 특정 식품을 못 드시는 직원이 있을 수 있으니, 상품권 같은 대안도 함께 준비해두면 좋습니다.',
      },
      {
        id: 'sec-2',
        title: '예산은 인원수와 총 비용을 먼저 계산하세요',
        content: '개인이 선물을 준비할 때와 달리, 회사는 인원수가 많아 개당 단가 차이가 총 비용에 크게 영향을 줍니다. 개당 예산을 먼저 정하기보다, 전체 예산을 정한 뒤 인원수로 나눠 개당 단가를 역산하는 것이 관리하기 편합니다.',
        tipBox: {
          title: '대량 주문은 미리 견적을 받아두세요',
          description: '명절 직전에는 업체들도 주문이 몰려서 원하는 날짜에 배송받기 어려울 수 있습니다. 최소 2~3주 전에는 업체에 문의해서 견적과 배송 일정을 확인하는 것이 안전합니다.',
        },
      },
      {
        id: 'sec-3',
        title: '나눠주는 방법과 시점',
        content: '재택근무자나 지방 근무자가 있다면 택배로 각자 집에 배송하는 방법이 편리하고, 사무실 출근 직원이 대부분이라면 명절 연휴 전 마지막 근무일에 한 번에 나눠주는 것이 일반적입니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-060',
    slug: 'chuseok-spam-gift-set-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', 'company-chuseok-gift-guide', 'chuseok-seaweed-gift-set-guide'],
    title: '추석 스팸선물세트, 캔 개수와 구성표 꼭 확인하세요',
    subtitle: '세트마다 캔 크기와 다른 상품 포함 여부가 다릅니다',
    excerpt: '스팸선물세트는 명절 선물로 꾸준히 인기 있지만, 세트마다 캔 개수와 구성이 달라서 비교 없이 고르면 손해를 볼 수 있습니다.',
    coverImage: 'https://images.unsplash.com/photo-1782141269072-0440b640ae02?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 3,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석스팸선물세트', '스팸추석선물세트'],
    seo: {
      metaTitle: '추석 스팸선물세트, 캔 개수와 구성표 꼭 확인하세요 | 선물저널',
      metaDescription: '스팸선물세트를 고를 때 캔 크기와 개수, 식용유 등 다른 상품 포함 여부를 확인하는 방법을 정리했습니다.',
      targetKeywords: ['추석스팸선물세트', '스팸추석선물세트'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-spam-gift-set-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '캔 크기와 개수부터 확인하세요',
        content: '스팸은 캔 용량(200g, 340g 등)이 여러 가지라, 같은 "몇 캔 세트"라도 총량이 다를 수 있습니다. 가격만 비교하지 말고 총 중량 기준으로 비교하는 것이 정확합니다.',
      },
      {
        id: 'sec-2',
        title: '식용유나 참치캔이 섞인 구성도 있습니다',
        content: '스팸만 들어 있는 세트도 있고, 식용유나 참치캔이 함께 구성된 세트도 있습니다. 자주 요리하는 집이라면 다양하게 섞인 구성이, 스팸만 필요하다면 스팸 단일 구성이 더 실속 있을 수 있어요.',
      },
      {
        id: 'sec-3',
        title: '오래 두고 드실 수 있어 여러 곳에 보내기 좋습니다',
        content: '캔 제품이라 유통기한이 길고 상온 보관이 가능해서, 배송 날짜에 크게 얽매이지 않아도 됩니다. 여러 곳에 선물을 보내야 할 때 관리하기 편한 품목입니다.',
      },
    ],
    products: [],
  },
  {
    id: 'art-061',
    slug: 'chuseok-nuts-gift-guide',
    relatedSlugs: ['chuseok-gift-search-ranking', 'chuseok-hangwa-gift-set-guide', 'granola-favor-guide'],
    title: '추석 선물 견과류, 알레르기 표시부터 확인하세요',
    subtitle: '건강을 생각한 선물이지만 확인할 것이 있습니다',
    excerpt: '견과류는 건강한 명절 선물로 인기가 많지만, 알레르기와 신선도를 확인하지 않으면 오히려 곤란한 상황이 생길 수 있습니다.',
    coverImage: 'https://images.unsplash.com/photo-1626697556426-8a55a8af4999?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-13',
    readTimeMinutes: 3,
    viewCount: 0,
    isFeatured: false,
    isEditorPick: false,
    postType: 'guide',
    author: {
      name: '선물저널 편집팀',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      occasion: '명절',
    },
    tags: ['추석선물견과류', '견과류선물세트'],
    seo: {
      metaTitle: '추석 선물 견과류, 알레르기 표시부터 확인하세요 | 선물저널',
      metaDescription: '견과류선물세트를 고를 때 알레르기 확인, 산패 여부, 보관법을 정리했습니다.',
      targetKeywords: ['추석선물견과류', '견과류선물세트'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-nuts-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '견과류 알레르기는 생각보다 흔합니다',
        content: '땅콩이나 호두 같은 견과류는 알레르기 반응을 일으키는 대표적인 식품입니다. 선물하기 전에 받는 분이나 가족 중 견과류 알레르기가 있는지 한 번쯤 확인해보는 것이 안전합니다.',
      },
      {
        id: 'sec-2',
        title: '신선도, 산패 냄새로 확인할 수 있습니다',
        content: '견과류는 기름 성분이 많아 오래 두면 산패(기름이 상하는 현상)될 수 있습니다. 산패된 견과류는 쓴맛이 나거나 퀴퀴한 냄새가 나니, 구매 전 최근 후기에서 신선도에 대한 평가를 확인하세요.',
        tipBox: {
          title: '보관은 서늘하고 어두운 곳에',
          description: '견과류는 빛과 열에 약해서 실온보다 냉장 보관이 신선도를 오래 유지하는 데 도움이 됩니다.',
        },
      },
      {
        id: 'sec-3',
        title: '다양한 종류가 섞인 세트가 무난합니다',
        content: '아몬드·호두·캐슈넛 등 여러 종류가 섞인 세트는 받는 분이 좋아하는 것을 골라 드실 수 있어 실패 확률이 낮습니다. 특정 견과류만 좋아하지 않으시는 분이라면 한 가지로만 구성된 세트도 고려해보세요.',
      },
    ],
    products: [],
  },
  {
    id: 'art-062',
    slug: 'chuseok-in-laws-gift-guide',
    title: '추석 시댁 선물 추천, 실패 없는 센스있는 인기 선물 BEST & 예산별 가이드',
    subtitle: '첫 명절 인사부터 5~10만원대 실속 선물까지 호불호 없는 완벽 정리',
    excerpt: '추석 시댁 선물은 정성과 실용성의 균형을 맞추는 것이 핵심입니다. 과일, 한우, 수제 디저트 등 예산대별 추천 품목과 첫 명절 방문 시 꼭 챙겨야 할 팁을 정리했습니다.',
    coverImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    publishedAt: '2026-09-14',
    readTimeMinutes: 5,
    viewCount: 1850,
    isFeatured: true,
    isEditorPick: true,
    postType: 'guide',
    author: {
      name: '이수민 에디터',
      role: '명절 시즌 큐레이터',
    },
    categories: {
      relationship: '부모님',
      ageGroup: '50대',
      occasion: '명절',
    },
    tags: ['추석시댁선물', '시부모님추석선물', '추석선물추천', '명절시댁선물', '시댁첫인사선물'],
    seo: {
      metaTitle: '추석 시댁 선물 추천, 실패 없는 센스있는 인기 선물 BEST & 예산별 가이드 | 선물저널',
      metaDescription: '추석 시댁 선물 고민 끝! 5만원대 실속형부터 10~20만원대 한우·과일·수제 한과 세트까지 시부모님이 만족하시는 추천 리스트와 첫 명절 에티켓 팁.',
      targetKeywords: ['추석시댁선물', '시부모님추석선물', '추석시댁선물추천', '명절시댁선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/chuseok-in-laws-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '시댁 추석 선물, 실패하지 않는 3가지 황금 기준',
        content: '시댁이나 시부모님께 드리는 명절 선물은 "호불호가 적고 온 가족이 함께 즐길 수 있는 품목"을 선택하는 것이 가장 안전합니다. 개인의 건강 상태나 복용 약물에 따라 갈리는 특정 건강기능식품보다는, 명절 상차림에 보탬이 되거나 다과 시간에 함께 나눌 수 있는 고급 식품류가 선호도가 높습니다.',
        quote: '"첫인상이나 명절 선물은 실용성만큼이나 고급스러운 포장(보자기, 한지 등)에서 느껴지는 정성이 큰 비중을 차지합니다."',
        tipBox: {
          title: '에디터의 선택 팁',
          description: '부모님의 당뇨나 고혈압 여부, 치아 건강 상태를 배우자에게 미리 물어보고 곶감이나 정과 등 당도/경도가 있는 식품 선택에 참고하세요.'
        }
      },
      {
        id: 'sec-2',
        title: '예산대별 맞춤 추천 리스트',
        content: '예산과 방문 목적(정기 명절 방문 vs 첫 인사)에 맞춰 가장 반응이 좋은 품목을 정리했습니다.\n\n• 5~10만원대 (실속 & 센스형): 고급 샤인머스캣/애플망고 혼합 과일 세트, 프리미엄 수제 도라지정과 & 양갱 세트, 명품 곶감(반건시) 세트\n• 10~20만원대 (정성 & 대표 선물): 1등급 한우 정육/구이 세트, 백화점 상품권 + 과일 바구니, 정관장 등 6년근 홍삼 농축액\n• 20만원 이상 (첫 명절/특별한 효도): 1++ 프리미엄 한우 선물세트, 프리미엄 굴비/전복 세트',
      },
      {
        id: 'sec-3',
        title: '첫 명절이나 결혼 후 첫 방문이라면 꼭 기억할 점',
        content: '결혼 후 첫 추석이거나 예비 시댁으로 처음 인사드리러 가는 자리라면, 택배 발송보다는 직접 정갈한 보자기 포장으로 들고 가는 것을 권장합니다. 선물과 함께 짧은 손편지나 감사 메시지 카드를 동봉하면 훨씬 따뜻하고 배려 깊은 인상을 남길 수 있습니다.',
        tipBox: {
          title: '명절 선물 전달 타이밍',
          description: '명절 연휴 당일에는 차례 음식과 선물로 냉장고 공간이 부족할 수 있으므로, 상온 보관이 가능한 고급 디저트류나 식사 후 바로 나눠 먹을 수 있는 과일 세트가 부담 없는 센스 있는 선물이 됩니다.'
        }
      }
    ],
    products: [],
  },
  {
    "id": "art-063",
    "slug": "gift-by-situation-guide",
    "title": "상황별 선물 고르는 법 총정리: 생일·명절·기념일·집들이 한눈에 보기",
    "subtitle": "받는 사람과 때에 따라 기준이 달라지는 선물, 상황별로 먼저 볼 글을 묶었습니다",
    "excerpt": "선물은 누구에게, 어떤 날에, 얼마를 쓰느냐에 따라 고르는 기준이 달라집니다. 연인·부모님·동료·선생님 등 상황별로 먼저 읽을 글과 예산 기준을 한 곳에 정리했습니다.",
    "coverImage": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80",
    "publishedAt": "2026-11-14",
    "readTimeMinutes": 6,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": true,
    "postType": "guide",
    "author": {
      "name": "선물저널 편집부",
      "role": "선물 큐레이터"
    },
    "categories": {
      "relationship": "전체",
      "ageGroup": "전체",
      "budget": "전체",
      "occasion": "생일"
    },
    "tags": [
      "상황별선물",
      "선물추천",
      "선물고르는법",
      "생일선물",
      "명절선물"
    ],
    "seo": {
      "metaTitle": "상황별 선물 추천 총정리 | 생일·명절·기념일·집들이 | 선물저널",
      "metaDescription": "생일, 명절, 기념일, 집들이까지 상황별 선물 고르는 기준과 예산을 한 번에 정리했습니다. 받는 사람별 상세 가이드로 바로 이동하세요.",
      "targetKeywords": [
        "상황별 선물",
        "선물 추천",
        "선물 고르는 법"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/gift-by-situation-guide"
    },
    "bodySections": [
      {
        "id": "sec-1",
        "title": "선물 고르기 전에 정할 세 가지",
        "content": "첫째, 받는 사람과의 관계입니다. 연인·부모님·동료·선생님은 허용되는 가격대와 분위기가 서로 다릅니다. 둘째, 예산입니다. 상대가 부담을 느끼지 않는 선은 보통 관계가 가까울수록 넓고, 직장·학교처럼 공적인 관계일수록 좁습니다. 셋째, 때입니다. 생일은 개인 취향, 명절은 가족 모두가 나눌 수 있는 것, 기념일은 함께한 시간을 담은 것이 잘 맞습니다."
      },
      {
        "id": "sec-2",
        "title": "연인·배우자 선물",
        "content": "취향이 분명한 상대일수록 평소 한 말을 기억해 두었다가 고르는 쪽이 실패가 적습니다. 기념일 선물은 값보다 함께한 시간이 드러나는지가 중요합니다. 아래 글에서 예산별 후보를 볼 수 있습니다.",
        "links": [
          {
            "slug": "30s-boyfriend-birthday-gift-50k",
            "label": "30대 남자 애인 생일선물, 10만원 이하로 고르기"
          },
          {
            "slug": "couple-100days-gift-under-30k",
            "label": "100일 기념 3만원 이하 선물"
          },
          {
            "slug": "40s-spouse-wedding-anniversary-gift-100k",
            "label": "결혼기념일 10만원대 선물"
          },
          {
            "slug": "20s-couple-christmas-gift-over-100k",
            "label": "연인 크리스마스 선물"
          }
        ]
      },
      {
        "id": "sec-3",
        "title": "부모님·어른께 드리는 선물",
        "content": "어른께는 취향보다 쓰임과 건강을 먼저 봅니다. 명절 선물은 가족이 함께 나눌 수 있는 식품이 무난하고, 건강 관련 제품은 드시는 약과 겹치지 않는지 먼저 확인해야 합니다. 시댁·처가에는 호불호가 적은 품목이 안전합니다.",
        "tipBox": {
          "title": "건강 선물은 확인부터",
          "description": "영양제를 선물하려면 지금 드시는 약과 성분이 겹치지 않는지 먼저 여쭤보세요. 선물하기 전 확인 순서는 아래 가이드에 정리돼 있습니다."
        },
        "links": [
          {
            "slug": "50s-parents-holiday-gift-over-100k",
            "label": "50대 부모님 명절·환갑 선물"
          },
          {
            "slug": "60s-parents-chuseok-gift-10man",
            "label": "60대 부모님 추석 선물"
          },
          {
            "slug": "chuseok-in-laws-gift-guide",
            "label": "시댁 추석 선물 가이드"
          },
          {
            "slug": "parents-supplement-gift-guide",
            "label": "부모님 영양제 선물, 나이보다 먼저 볼 기준 (뉴트리핏)",
            "href": "https://nutrifit.kr/health/parents-supplement-gift-guide"
          }
        ]
      },
      {
        "id": "sec-4",
        "title": "직장·학교 선물",
        "content": "공적인 관계에서는 받는 사람이 답례를 고민하지 않을 정도가 좋습니다. 선생님께 드리는 선물은 청탁금지법 기준을 먼저 확인하고, 동료에게는 소모품이나 간식처럼 가벼운 것이 부담이 적습니다.",
        "links": [
          {
            "slug": "coworker-birthday-gift-50k",
            "label": "동료 생일선물 5만원 이하"
          },
          {
            "slug": "20s-colleague-career-gift-under-30k",
            "label": "입사·이직 축하 선물"
          },
          {
            "slug": "office-secret-santa-gift-under-30k",
            "label": "시크릿 산타 3만원 이하"
          },
          {
            "slug": "teachers-day-gratitude-tea-set-under-30k",
            "label": "스승의 날 감사 선물"
          }
        ]
      },
      {
        "id": "sec-5",
        "title": "집들이·가족 행사 선물",
        "content": "집들이는 겹치기 쉬운 생필품보다 집에 오래 두고 쓰는 소품이 좋고, 아이가 있는 가족 행사에서는 나이에 맞는 선물이 우선입니다.",
        "links": [
          {
            "slug": "newlywed-housewarming-gifts-50k-100k",
            "label": "신혼부부 집들이 선물"
          },
          {
            "slug": "elementary-kid-birthday-gift-guide",
            "label": "초등학생 생일 선물"
          },
          {
            "slug": "niece-nephew-christmas-gift-guide",
            "label": "조카 크리스마스 선물"
          }
        ]
      },
      {
        "id": "sec-6",
        "title": "선물의 마무리는 한 줄의 말",
        "content": "같은 선물도 건네는 말에 따라 받아들이는 느낌이 달라집니다. 카드 문구와 건네는 말은 관계 대화법 가이드에서 이어서 볼 수 있습니다.",
        "links": [
          {
            "slug": "gift-conversation-etiquette-guide",
            "label": "선물을 주고받을 때 쓰는 말과 마음 전하는 법"
          },
          {
            "slug": "gift-wrapping-card-message-etiquette-guide",
            "label": "선물 카드 문구와 포장 에티켓"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "선물 예산은 어떻게 정하나요?",
        "a": "관계가 가까울수록 높게, 직장·학교처럼 공적인 관계일수록 낮게 잡는 것이 일반적입니다. 받는 사람이 답례를 고민하지 않을 정도가 기준입니다."
      },
      {
        "q": "명절 선물은 무엇이 무난한가요?",
        "a": "가족 모두가 나눠 먹을 수 있는 과일·정육·한과 같은 식품이 호불호가 적습니다. 건강 관련 제품은 받는 분의 복용 약을 확인한 뒤 고르세요."
      }
    ],
    "relatedSlugs": [
      "gift-wrapping-card-message-etiquette-guide",
      "50s-parents-holiday-gift-over-100k",
      "coworker-birthday-gift-50k"
    ],
    "products": []
  },
  {
    "id": "art-064",
    "slug": "gift-conversation-etiquette-guide",
    "title": "선물 줄 때·받을 때 쓰는 말: 관계별 대화법과 거절하는 법",
    "subtitle": "선물의 느낌은 건네는 한마디에서 달라집니다",
    "excerpt": "부모님, 연인, 직장 상사, 친구에게 선물을 건넬 때 어떤 말이 자연스러운지, 받기 부담스러운 선물은 어떻게 정중히 거절하는지 관계별로 정리했습니다.",
    "coverImage": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80",
    "publishedAt": "2026-11-14",
    "readTimeMinutes": 6,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": true,
    "postType": "guide",
    "author": {
      "name": "선물저널 편집부",
      "role": "선물 큐레이터"
    },
    "categories": {
      "relationship": "직장동료",
      "ageGroup": "전체",
      "budget": "전체",
      "occasion": "일상·응원"
    },
    "tags": [
      "선물대화법",
      "선물멘트",
      "선물거절",
      "관계심리",
      "선물에티켓"
    ],
    "seo": {
      "metaTitle": "선물 줄 때 하는 말, 받을 때 답하는 말 | 관계별 대화법 | 선물저널",
      "metaDescription": "선물을 건넬 때와 받을 때 쓰는 자연스러운 말, 부담스러운 선물을 정중하게 거절하는 법을 관계별로 정리했습니다.",
      "targetKeywords": [
        "선물 멘트",
        "선물 줄 때 하는 말",
        "선물 거절하는 법"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/gift-conversation-etiquette-guide"
    },
    "bodySections": [
      {
        "id": "sec-1",
        "title": "선물을 건넬 때: 값을 말하지 않는다",
        "content": "선물을 건넬 때 가격이나 얼마나 고생해서 골랐는지를 길게 말하면 받는 사람이 부담을 느낍니다. \"이거 보고 생각났어요\", \"요즘 자주 쓰신다고 해서요\"처럼 상대를 떠올린 계기를 한 문장으로 말하면 충분합니다."
      },
      {
        "id": "sec-2",
        "title": "관계별로 달라지는 한마디",
        "content": "• 부모님: \"필요하실 것 같아서 골랐어요. 쓰시다가 불편하면 말씀해 주세요.\"\n• 연인: \"지난번에 갖고 싶다고 했던 거 기억나서 샀어.\"\n• 직장 동료: \"작은 거지만 같이 드세요. 늘 고마웠어요.\"\n• 친구: \"생일 축하해. 취향 틀리면 교환해도 돼.\"\n• 선생님: \"한 해 동안 감사했습니다. 마음만 전합니다.\"",
        "tipBox": {
          "title": "교환 가능하다고 말해 주세요",
          "description": "취향을 확신하기 어려운 상대에게는 교환이 가능하다고 미리 알리면 받는 쪽이 편합니다."
        }
      },
      {
        "id": "sec-3",
        "title": "선물을 받을 때: 먼저 기쁨, 그다음 고마움",
        "content": "받자마자 가격을 묻거나 이미 가진 물건이라고 말하는 것은 피합니다. \"생각해 줘서 고마워요\"처럼 마음에 먼저 답하고, 쓰게 되면 사용한 뒤 한마디 전하면 주는 사람이 가장 기뻐합니다."
      },
      {
        "id": "sec-4",
        "title": "부담스러운 선물을 정중히 거절하는 법",
        "content": "값이 지나치게 비싸거나 청탁금지법 등 규정상 받을 수 없는 선물은 마음에 먼저 감사하고 이유를 짧게 밝힙니다. 예: \"마음은 정말 감사해요. 다만 규정상 받기 어려워서 마음만 받을게요.\" 이유를 길게 설명하거나 상대의 의도를 의심하는 표현은 관계를 어색하게 만듭니다."
      },
      {
        "id": "sec-5",
        "title": "어떤 선물을 고를지 고민된다면",
        "content": "말을 정했다면 상황에 맞는 선물을 고를 차례입니다. 상황별 선물 총정리와 카드 문구 가이드가 도움이 됩니다.",
        "links": [
          {
            "slug": "gift-by-situation-guide",
            "label": "상황별 선물 고르는 법 총정리"
          },
          {
            "slug": "gift-wrapping-card-message-etiquette-guide",
            "label": "선물 카드 문구 20선"
          },
          {
            "slug": "coworker-birthday-gift-50k",
            "label": "동료 생일선물 5만원 이하"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "선물을 받았는데 마음에 들지 않을 때는?",
        "a": "먼저 마음에 감사를 전하세요. 교환이 가능한 선물이라면 나중에 조용히 바꾸는 것이 주는 사람에게도 실례가 되지 않습니다."
      },
      {
        "q": "직장 상사에게 선물을 줘도 되나요?",
        "a": "회사 규정과 청탁금지법 적용 여부를 먼저 확인하세요. 허용되는 범위라면 간식처럼 가벼운 것이 부담이 적습니다."
      }
    ],
    "relatedSlugs": [
      "gift-by-situation-guide",
      "gift-wrapping-card-message-etiquette-guide",
      "coworker-birthday-gift-50k"
    ],
    "products": []
  },
  {
    "id": "art-065",
    "slug": "retirement-gift-100k-guide",
    "title": "정년퇴직 선물 10만 원대, 무엇을 고르면 좋을까?",
    "subtitle": "부모님은 시간을 채워 줄 선물, 상사는 함께 모은 기념품, 동료 단체는 1인 1만~2만 원이면 충분해요",
    "excerpt": "정년퇴직 선물은 받는 사람에 따라 고르는 기준이 달라요. 부모님께는 퇴직 뒤 생긴 시간을 채워 줄 선물을, 상사나 동료에게는 여럿이 모아 10만~20만 원대 기념품과 손편지를 함께 드리는 방법이 가장 무난해요.",
    "coverImage": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
    "publishedAt": "2026-12-05",
    "readTimeMinutes": 7,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 편집팀",
      "role": "선물 큐레이터"
    },
    "categories": {
      "relationship": "전체",
      "ageGroup": "60대 이상",
      "budget": "10만원대",
      "occasion": "승진·이직"
    },
    "tags": [
      "정년퇴직선물",
      "퇴직선물",
      "부모님퇴직선물",
      "상사퇴직선물",
      "퇴직선물문구",
      "퇴직선물단체"
    ],
    "seo": {
      "metaTitle": "정년퇴직 선물 10만 원대, 무엇을 고르면 좋을까? | 선물저널",
      "metaDescription": "정년퇴직 선물은 10만 원대면 충분해요. 부모님·직장 상사·동료 단체별 추천 품목과 가격대, 1인당 모을 금액 계산표, 카드 문구 예시, 피해야 할 선물까지 한 번에 정리했어요.",
      "targetKeywords": [
        "정년퇴직 선물",
        "퇴직 선물 추천",
        "부모님 정년퇴직 선물",
        "상사 퇴직 선물",
        "퇴직 선물 문구"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/retirement-gift-100k-guide"
    },
    "bodySections": [
      {
        "id": "sec-1",
        "title": "정년퇴직 선물, 얼마가 적당할까요?",
        "content": "먼저 답부터 드릴게요. 개인이 혼자 준비한다면 10만 원 안팎, 팀이나 부서가 함께 모은다면 전체 10만~30만 원 정도가 부담 없이 많이 고르는 범위예요. 부모님처럼 가까운 가족이라면 형제가 함께 모아 더 큰 선물을 해도 좋아요.\n\n금액보다 중요한 건 \"앞으로의 시간\"을 떠올리게 하는 선물이에요. 30년 넘게 다닌 회사를 떠나는 분께 업무용품을 드리면 아쉬움만 커질 수 있어요. 취미, 건강, 여행처럼 퇴직 뒤의 하루를 채워 줄 물건이 오래 기억에 남아요.\n\n아래 가격대는 선물저널 편집팀이 관계별 부담을 기준으로 정리한 참고 범위예요. 통계나 정해진 기준이 아니니 형편과 관계에 맞게 조절하세요."
      },
      {
        "id": "sec-2",
        "title": "받는 사람별로 무엇을, 얼마에 고를까요?",
        "content": "받는 사람 | 참고 가격대 | 어울리는 선물\n부모님(자녀 1명) | 10만~20만 원 | 취미 도구, 운동용품, 건강 관리 기기, 국내 여행 숙박권\n부모님(형제가 함께) | 30만 원 이상 | 부부 여행, 사진첩과 영상 편지, 고급 가전 1개\n직장 상사(팀 전체) | 합계 10만~30만 원 | 감사패나 각인 기념품, 꽃다발, 취미 관련 선물\n가까운 동료(개인) | 3만~10만 원 | 좋아하는 차·커피, 산책용 소품, 손편지\n동료 단체(부서) | 1인 1만~2만 원 | 모아서 기념품 1개 + 롤링페이퍼\n\n표에서 보듯 회사 사람에게 주는 선물은 개인보다 단체로 준비하는 쪽이 받는 사람도 주는 사람도 편해요. 누가 얼마를 냈는지 드러나지 않고, 금액이 모이니 기념이 될 만한 물건을 고를 수 있어요."
      },
      {
        "id": "sec-3",
        "title": "부모님 정년퇴직 선물은 뭐가 좋을까요?",
        "content": "부모님께는 \"그동안 고생하셨다\"는 마음과 \"이제 하고 싶은 걸 하시라\"는 응원을 같이 담는 선물이 좋아요.\n\n시간을 채워 주는 선물: 등산·골프·자전거처럼 평소 하시던 운동용품, 악기나 그림 도구 같은 새 취미 입문 세트, 문화센터 수강권이 있어요. 평소에 \"나중에 시간 나면 해야지\" 하시던 게 있었다면 그게 정답이에요.\n\n건강을 챙기는 선물: 혈압계나 체성분 체중계처럼 매일 쓰는 건강 관리 기기, 걷기 좋은 운동화가 있어요. 영양제는 드시는 약과 겹칠 수 있으니 미리 여쭤보고 고르세요.\n\n기억을 남기는 선물: 입사 때부터 지금까지의 사진을 모은 앨범, 가족이 한마디씩 담은 영상 편지는 돈이 많이 들지 않으면서 오래 간직하세요. 부부가 함께 가는 국내 여행 숙박권과 묶으면 더 좋아요.\n\n현금이나 상품권을 드리고 싶다면 봉투만 드리지 말고 손편지를 꼭 함께 넣으세요. 같은 금액이라도 받는 느낌이 달라요.",
        "links": [
          {
            "slug": "70th-80th-birthday-parents-gift-100k",
            "label": "부모님 칠순·팔순 선물 10만 원대 고르기"
          },
          {
            "slug": "parents-supplement-gift-guide",
            "label": "부모님 영양제 선물 전에 확인할 것"
          }
        ]
      },
      {
        "id": "sec-4",
        "title": "직장 상사 정년퇴직 선물은 어떻게 준비할까요?",
        "content": "상사에게는 개인이 따로 비싼 선물을 하기보다 팀이나 부서가 함께 준비하는 편이 자연스러워요. 많이 고르는 구성은 이래요.\n\n1. 감사패 또는 이름과 근속 기간을 새긴 기념품\n2. 퇴임식 날 드릴 꽃다발이나 꽃바구니\n3. 상사의 취미에 맞춘 선물 1개(골프공 세트, 등산 스틱, 차 세트 등)\n4. 팀원들이 한 줄씩 쓴 롤링페이퍼\n\n이 중 2~3가지를 묶으면 합계 10만~30만 원 안에서 충분히 정성스럽게 준비할 수 있어요. 취미를 모르겠다면 가까운 동료나 가족에게 슬쩍 물어보는 게 가장 확실해요.\n\n퇴임식이 따로 없는 회사라면 마지막 출근 날 점심이나 티타임에 맞춰 드리세요. 선물을 건넬 때는 금액이나 고른 과정을 길게 말하지 않는 게 좋아요.",
        "links": [
          {
            "slug": "farewell-cookie-favor-guide",
            "label": "송별회 답례 쿠키 고르는 법"
          },
          {
            "slug": "gift-conversation-etiquette-guide",
            "label": "선물 건넬 때 하는 말, 받을 때 하는 말"
          }
        ]
      },
      {
        "id": "sec-5",
        "title": "단체로 모을 때 1인 얼마씩 내면 될까요?",
        "content": "목표 금액을 먼저 정하고 인원수로 나누면 돼요. 아래는 단순 계산이에요.\n\n목표 금액 | 5명 | 10명 | 15명 | 20명\n10만 원 | 2만 원 | 1만 원 | 약 6,700원 | 5,000원\n15만 원 | 3만 원 | 1만 5,000원 | 1만 원 | 7,500원\n20만 원 | 4만 원 | 2만 원 | 약 1만 3,400원 | 1만 원\n30만 원 | 6만 원 | 3만 원 | 2만 원 | 1만 5,000원\n\n1인 금액은 1만~2만 원 사이로 맞추면 신입부터 선임까지 부담이 크지 않아요. 나누어 떨어지지 않으면 1,000원 단위로 올리고, 남는 돈은 꽃다발이나 케이크에 보태세요.\n\n총무 한 명을 정해 계좌로 받고, 모인 금액과 쓴 내역을 단톡방에 짧게 공유하면 뒷말이 없어요. 내고 싶지 않은 사람에게 강요하지 않는 것도 중요해요.",
        "tipBox": {
          "title": "받는 분이 공무원·교원이라면 금액을 먼저 확인하세요",
          "description": "국민권익위원회 청탁금지법 질의응답에 따르면 퇴직 예정인 상급자에게 직무관련성이 있는 하급자가 선물할 때는 여럿이 모아도 합계가 선물 가액 기준(5만 원, 농수산물과 그 가공품은 15만 원) 안이어야 하고 현금은 안 돼요. 직무관련성이 없는 동료끼리는 1회 100만 원 이내가 허용될 수 있어요. 특별히 비싸지 않은 감사패·기념패는 사회상규에 따라 허용될 수 있고, 이미 퇴직한 뒤라면 법 적용 대상이 아니에요. 구체적인 판단은 소속 기관 청탁금지 담당자에게 확인하세요."
        }
      },
      {
        "id": "sec-6",
        "title": "정년퇴직 선물 문구, 어떻게 쓰면 좋을까요?",
        "content": "긴 글보다 진심이 담긴 두세 문장이 더 오래 남아요. 받는 사람별로 바로 쓸 수 있는 예시를 모았어요.\n\n부모님께\n\"아빠, 35년 동안 한 번도 쉬지 않고 달려 주셔서 고맙습니다. 이제는 아빠가 하고 싶은 일만 하셨으면 좋겠어요.\"\n\"엄마의 두 번째 출근은 오늘부터 시작이에요. 여행도 운동도 마음껏 하세요. 저희가 늘 응원할게요.\"\n\n직장 상사께\n\"부장님 덕분에 일을 배우고 버텼습니다. 그동안 보여 주신 모습 오래 기억하겠습니다. 건강하고 즐거운 날만 가득하시길 바랍니다.\"\n\"함께 일할 수 있어서 영광이었습니다. 이제는 회사가 아닌 곳에서 더 자주 웃으시길 바랍니다.\"\n\n동료에게\n\"옆자리에서 늘 든든했어요. 퇴직 축하드리고, 등산 가실 때 저도 한 번 불러 주세요.\"\n\n\"이제 편히 쉬세요\"는 좋은 뜻이지만 듣는 분에 따라 일에서 밀려나는 느낌을 받을 수 있어요. \"새로 시작하시는 날들을 응원해요\"처럼 앞으로를 향한 말로 바꾸면 더 따뜻해요.",
        "links": [
          {
            "slug": "gift-wrapping-card-message-etiquette-guide",
            "label": "선물 카드 문구와 포장 예절"
          }
        ]
      },
      {
        "id": "sec-7",
        "title": "정년퇴직 선물로 피해야 할 것은 무엇일까요?",
        "content": "좋은 뜻으로 골랐는데 받는 분이 서운해하는 선물이 있어요.\n\n업무용품: 명함지갑, 업무용 다이어리, 서류가방은 이제 쓸 일이 줄어요. 오히려 떠나는 회사를 떠올리게 해요.\n\n나이를 강조하는 물건: 돋보기, 지팡이처럼 노화를 떠올리게 하는 물건은 필요하더라도 퇴직 선물로는 피하세요. 꼭 필요하다면 다른 날 따로 챙기는 게 좋아요.\n\n취향이 강한 물건: 향수, 옷, 그림처럼 취향을 많이 타는 선물은 실패하기 쉬워요. 고르기 어렵다면 교환이 되는 상품이나 체험권이 안전해요.\n\n관리가 필요한 물건: 큰 화분이나 손이 많이 가는 반려식물은 집에서 돌볼 사람이 없으면 부담이 돼요.\n\n지나치게 비싼 선물: 동료나 부하 직원이 혼자 고가 선물을 하면 받는 쪽이 오히려 부담스러워해요. 회사 사람 선물은 단체로, 적당한 금액으로 준비하세요."
      },
      {
        "id": "sec-8",
        "title": "결론: 받는 사람의 \"다음 하루\"를 떠올리세요",
        "content": "정리하면 이래요.\n\n부모님: 10만~20만 원대 취미·건강·여행 선물에 손편지\n직장 상사: 팀이 함께 모아 기념품 + 꽃다발 + 롤링페이퍼\n동료 단체: 1인 1만~2만 원으로 기념품 1개\n공무원·교원: 퇴직 전에는 청탁금지법 가액 기준부터 확인\n\n어떤 선물이든 \"그동안 고생하셨다\"는 말과 \"앞으로를 응원한다\"는 말이 함께 들어가면 충분히 좋은 선물이에요.",
        "links": [
          {
            "slug": "gift-by-situation-guide",
            "label": "상황별 선물 고르는 법 총정리"
          }
        ]
      },
      {
        "id": "sec-9",
        "title": "확인한 공식 자료",
        "content": "2026년 12월 5일에 아래 자료를 직접 확인했어요.\n\n국가법령정보센터 「고용상 연령차별금지 및 고령자고용촉진에 관한 법률」 제19조: 사업주는 근로자의 정년을 60세 이상으로 정해야 해요(law.go.kr).\n국민권익위원회 청탁금지법 질의응답 「교직원들이 퇴직선물로 준 퇴직축하금」(2017) 및 「퇴임공직자에 대한 퇴임기념품 지급 관련 문의」(2018): 퇴직 예정 공직자에게 주는 선물의 허용 범위와 기념패 관련 해석(acrc.go.kr).\n국민권익위원회 「2026 스승의 날 알아야 할 청탁금지법 Q&A」: 선물 가액 기준 5만 원, 농수산물과 그 가공품 15만 원(acrc.go.kr).\n\n권익위 질의응답은 개별 사안에 대한 일반적인 답변이라 실제 상황에 따라 판단이 달라질 수 있어요. 가격대는 편집팀 참고 범위이고 특정 상품 가격이 아니에요."
      }
    ],
    "faq": [
      {
        "q": "정년퇴직 선물로 현금을 드려도 괜찮을까요?",
        "a": "부모님께는 현금이나 상품권도 좋은 선물이에요. 손편지를 함께 넣으면 마음이 더 잘 전해져요. 다만 받는 분이 퇴직 전인 공무원·교원이고 직무관련성이 있다면 청탁금지법상 현금은 선물로 인정되지 않아 줄 수 없어요."
      },
      {
        "q": "부서 직원들이 모아서 드릴 때 1인당 얼마가 적당한가요?",
        "a": "1인 1만~2만 원이 부담이 적어요. 목표 금액을 정해 인원수로 나누면 되는데, 10명이 15만 원을 모으면 1인 1만 5,000원이에요."
      },
      {
        "q": "퇴직 선물은 언제 드리는 게 좋나요?",
        "a": "퇴임식이나 송별회가 있으면 그 자리에서, 없다면 마지막 출근 날 점심이나 티타임에 맞춰 드리세요. 부모님께는 퇴직 당일 저녁 가족 식사 자리가 좋아요."
      }
    ],
    "relatedSlugs": [
      "70th-80th-birthday-parents-gift-100k",
      "gift-wrapping-card-message-etiquette-guide",
      "farewell-cookie-favor-guide"
    ],
    "products": []
  },
  {
    "id": "art-066",
    "slug": "kindergarten-graduation-class-gift-budget",
    "title": "유치원 졸업선물, 반 친구 모두에게 돌릴 때 1인 얼마가 적당할까?",
    "subtitle": "반 전체에 나눠 줄 선물은 1인 3,000~5,000원이면 충분해요. 원 안내, 알레르기, KC 표시부터 확인하세요",
    "excerpt": "반 친구 모두에게 돌리는 유치원 졸업선물은 1인 3,000~5,000원이 무난해요. 20명 반이면 6만~10만 원이에요. 원에 먼저 묻고, 먹는 선물은 알레르기 표시를, 장난감·학용품은 KC 표시와 사용 연령을 확인하세요.",
    "coverImage": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80",
    "publishedAt": "2026-12-05",
    "readTimeMinutes": 7,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 편집팀",
      "role": "선물 큐레이터"
    },
    "categories": {
      "relationship": "자녀",
      "ageGroup": "전체",
      "budget": "3만원 이하",
      "occasion": "입학·졸업"
    },
    "tags": [
      "유치원졸업선물",
      "유치원졸업답례",
      "반친구선물",
      "유치원선생님선물",
      "청탁금지법",
      "졸업선물추천"
    ],
    "seo": {
      "metaTitle": "유치원 졸업선물, 반 친구 모두에게 돌릴 때 1인 얼마가 적당할까? | 선물저널",
      "metaDescription": "유치원 졸업선물을 반 전체에 돌릴 때는 1인 3,000~5,000원이면 충분해요. 인원별 총액 표, 알레르기·KC 확인법, 선생님 선물과 청탁금지법, 우리 아이 졸업선물 아이디어까지 정리했어요.",
      "targetKeywords": [
        "유치원 졸업선물",
        "유치원 졸업 답례품",
        "유치원 반 친구 선물",
        "유치원 선생님 졸업 선물",
        "유치원 졸업선물 추천"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/kindergarten-graduation-class-gift-budget"
    },
    "bodySections": [
      {
        "id": "sec-1",
        "title": "반 친구 모두에게 돌릴 때 1인 얼마가 적당할까요?",
        "content": "답부터 드리면 1인 3,000~5,000원이면 충분해요. 반 인원이 20명이라면 전체 6만~10만 원 정도예요.\n\n이 범위를 권하는 이유는 두 가지예요. 하나는 받는 쪽 부모가 \"우리도 답례해야 하나\" 하는 부담을 느끼지 않는 선이라는 점이고, 다른 하나는 아이 손에 쥐여 줘도 아깝지 않은 작은 물건으로 고를 수 있다는 점이에요. 1만 원이 넘어가면 다른 집에 부담을 줄 수 있어요.\n\n이 금액은 선물저널 편집팀이 정리한 참고 범위예요. 원에서 \"선물 돌리지 않기\"로 안내하는 경우도 있으니 준비하기 전에 담임 선생님이나 원 알림장 공지를 먼저 확인하세요."
      },
      {
        "id": "sec-2",
        "title": "1인 예산 구간별로 무엇을 고를 수 있을까요?",
        "content": "1인 예산 | 어울리는 선물 | 확인할 점\n2,000원 이하 | 스티커, 연필 2~3자루, 작은 메모지 | 연필 끝·포장 상태\n3,000~5,000원 | 색연필·크레파스 소형 세트, 낱개 포장 간식 꾸러미, 이름 스티커 | 알레르기 표시, KC 표시\n5,000~1만 원 | 얇은 그림책, 스케치북과 색연필 세트, 줄넘기 | 사용 연령, 부피\n1만 원 이상 | 권하지 않음 | 다른 집 부모에게 부담\n\n반 전체에 돌리는 선물은 모두 똑같은 것으로 준비하세요. 색이나 그림이 다르면 아이들끼리 바꾸자고 다투는 일이 생겨요. 남녀 구분 없이 쓸 수 있는 디자인이 편해요.\n\n봉투나 포장에 \"○○반 친구들, 졸업 축하해! ○○ 드림\"처럼 짧은 이름표를 붙이면 아이도 직접 나눠 주며 뿌듯해해요."
      },
      {
        "id": "sec-3",
        "title": "반 인원별로 총 얼마가 들까요?",
        "content": "친구 수에 선생님 몫을 따로 넣지 않고 아이들 몫만 계산했어요. 결석생이나 깜빡한 친구가 생길 수 있으니 2~3개 여유분을 더 준비하세요.\n\n반 인원 | 1인 3,000원 | 1인 4,000원 | 1인 5,000원\n15명 | 4만 5,000원 | 6만 원 | 7만 5,000원\n20명 | 6만 원 | 8만 원 | 10만 원\n25명 | 7만 5,000원 | 10만 원 | 12만 5,000원\n\n같은 물건을 여러 개 사면 묶음 할인을 받는 경우가 많아요. 다만 묶음 상품은 개별 포장인지, 한 상자에 섞여 오는지 먼저 확인하세요. 섞여 오면 나눠 담을 봉투와 시간을 따로 준비해야 해요."
      },
      {
        "id": "sec-4",
        "title": "먹는 선물이라면 알레르기 표시를 어디서 확인할까요?",
        "content": "간식 꾸러미를 돌린다면 포장지 원재료명 근처의 알레르기 표시란을 꼭 보세요. 「식품 등의 표시·광고에 관한 법률 시행규칙」 별표 2에 따라 아래 원재료를 쓴 식품은 양과 관계없이 표시해야 해요.\n\n알류(가금류), 우유, 메밀, 땅콩, 대두, 밀, 고등어, 게, 새우, 돼지고기, 복숭아, 토마토, 아황산류, 호두, 닭고기, 쇠고기, 오징어, 조개류(굴·전복·홍합 포함), 잣\n\n2026년 11월 개정된 별표에는 참깨, 들깨, 아몬드, 캐슈너트도 추가됐어요. 다만 적용 시점이 따로 정해져 있어 지금 파는 제품 포장에는 아직 안 적혀 있을 수 있으니, 견과류가 든 간식은 원재료명을 직접 읽어 보세요.\n\n\"같은 제조시설에서 제조\" 같은 혼입 주의 문구도 함께 보세요. 반에 견과류나 우유 알레르기가 있는 친구가 있는지는 담임 선생님께 여쭤보면 돼요. 걱정된다면 먹는 선물 대신 학용품으로 바꾸는 게 가장 간단해요.\n\n국민권익위원회는 학부모가 학생들에게 간식을 주는 것은 학생이 청탁금지법상 공직자가 아니어서 제한을 받지 않는다고 안내해요. 그러니 아이들 몫의 답례는 법보다 원 방침과 안전을 기준으로 정하면 돼요.",
        "links": [
          {
            "slug": "kindergarten-birthday-favor-allergy-guide",
            "label": "유치원 생일답례품, 알레르기 확인하는 법"
          }
        ]
      },
      {
        "id": "sec-5",
        "title": "장난감·학용품은 KC 표시와 작은 부품을 확인하세요",
        "content": "만 13세 이하 어린이가 쓰는 제품은 「어린이제품 안전 특별법」에 따라 안전인증, 안전확인, 공급자적합성확인 중 하나를 거쳐야 하고 KC 표시를 해야 해요. 완구와 학용품은 안전확인 대상이에요.\n\n고를 때 이렇게 확인하세요.\n\n1. 포장이나 상세 페이지에 KC 마크와 인증번호가 있는지\n2. 사용 연령이 유치원생(만 5~7세)에게 맞는지\n3. 제품안전정보센터(safetykorea.kr) 인증정보 검색에서 번호가 조회되는지\n\n작은 부품도 중요해요. 국가기술표준원 「어린이제품 공통안전기준」은 36개월 미만용 제품에는 작은 부품이 들어가면 안 되고, 36개월 이상 72개월 미만용 제품은 작은 부품이 있으면 경고 표시를 하도록 정해요. 유치원생은 괜찮더라도 집에 어린 동생이 있는 친구가 많아요. 구슬, 작은 블록, 자석 장난감은 피하고, 지우개처럼 먹는 것과 비슷하게 생긴 물건도 빼는 게 좋아요.\n\n공급자적합성확인 제품은 인증정보 검색에 나오지 않을 수 있어요. 조회가 안 되면 판매자에게 확인서를 요청하세요."
      },
      {
        "id": "sec-6",
        "title": "유치원 선생님 졸업 선물은 해도 될까요?",
        "content": "유치원 선생님은 국공립이든 사립이든 청탁금지법 적용 대상이에요. 국민권익위원회는 유치원이 같은 법 제2조제1호라목의 \"각급 학교\"에 해당하고, 사립유치원을 포함한 유치원 교직원이 \"공직자등\"에 해당한다고 안내해요.\n\n그래서 아이를 지금 가르치는 담임 선생님께는 5만 원 이하의 작은 선물이라도 허용되기 어려워요. 반 학부모가 돈을 모아 드리는 것도 마찬가지예요. 기프티콘, 커피, 간식도 예외가 아니에요.\n\n대신 이렇게 마음을 전할 수 있어요.\n\n아이가 직접 쓰거나 그린 편지와 카드: 권익위는 학생이 직접 쓴 손편지나 카드는 특별히 과도하지 않다면 저촉되지 않는다고 안내해요.\n졸업한 뒤의 선물: 권익위 질의응답(2018)에 따르면 지도가 끝난 졸업 후에는 특별한 사정이 없는 한 금지 대상이 아니에요. 다만 동생이 같은 유치원에 다니는 등 직무관련성이 남아 있다면 사교·의례 목적의 5만 원 이내 선물만 허용될 수 있어요.\n\n어린이집 보육교사는 청탁금지법 적용 대상이 아니지만, 많은 어린이집이 자체 방침으로 선물을 받지 않아요. 어느 쪽이든 원 안내를 먼저 따르세요.",
        "tipBox": {
          "title": "졸업식 날 바로 드려도 될까요?",
          "description": "권익위 답변은 \"지도 등이 종료된 졸업 후\"를 기준으로 해요. 졸업식 당일은 상황에 따라 판단이 갈릴 수 있으니, 선물은 졸업 이후에 따로 전하고 졸업식 날에는 아이의 손편지만 드리는 방법이 가장 안전해요."
        },
        "links": [
          {
            "slug": "new-semester-teacher-gift-under-30k",
            "label": "담임선생님 선물과 청탁금지법 정리"
          }
        ]
      },
      {
        "id": "sec-7",
        "title": "우리 아이 본인 졸업선물은 뭐가 좋을까요?",
        "content": "반 친구 선물과 달리 우리 아이에게 주는 선물은 \"이제 초등학생\"이 된다는 의미를 담으면 좋아요.\n\n초등 입학 준비물: 책가방, 필통, 실내화 주머니는 입학 선물로 많이 준비해요. 아이와 함께 골라 주면 입학을 기다리는 마음이 커져요. 책가방도 KC 표시와 사용 연령을 확인하세요.\n\n첫 손목시계: 아날로그 시계 보는 법을 배우는 시기라 바늘 시계가 쓸모 있어요.\n\n그림책·학습 놀이 세트: 한글이나 숫자를 놀이로 익히는 책은 입학 전 겨울방학에 잘 써요.\n\n자전거·킥보드: 봄이 오기 전에 미리 준비하면 좋아요. 자전거는 어린이용 안전모를 함께 챙기고, 제품마다 정해진 키·몸무게 기준을 확인하세요.\n\n추억 선물: 유치원 3년 동안의 사진과 그림을 모은 앨범은 시간이 지날수록 값진 선물이 돼요.",
        "links": [
          {
            "slug": "elementary-kid-birthday-gift-guide",
            "label": "초등학생 생일선물 고르는 법"
          },
          {
            "slug": "high-school-graduation-friend-gift-50k",
            "label": "고등학교 졸업 친구 선물 5만 원대"
          }
        ]
      },
      {
        "id": "sec-8",
        "title": "결론: 작게, 똑같이, 안전하게",
        "content": "정리하면 이래요.\n\n반 친구 선물: 1인 3,000~5,000원, 모두 같은 것으로\n먹는 선물: 알레르기 표시란과 혼입 문구 확인\n장난감·학용품: KC 표시, 사용 연령, 작은 부품 확인\n선생님: 재원 중에는 선물 대신 아이의 손편지, 선물은 졸업 후에\n우리 아이: 초등 입학을 응원하는 선물\n\n준비 전에 원 공지부터 확인하면 대부분의 고민이 정리돼요."
      },
      {
        "id": "sec-9",
        "title": "확인한 공식 자료",
        "content": "2026년 12월 5일에 아래 자료를 직접 확인했어요.\n\n국민권익위원회 「2026 스승의 날 알아야 할 청탁금지법 Q&A」: 사립유치원 포함 유치원 교직원 적용 대상, 어린이집 보육교사 비적용, 학생 손편지·카드 허용(acrc.go.kr).\n국민권익위원회 「2026 개학시기 학교에서 알아야 할 청탁금지법 Q&A」: 학부모가 학생들에게 간식 제공 가능(acrc.go.kr).\n국민권익위원회 청탁금지법 질의응답 「유치원 졸업식 선생님 선물」(2018): 졸업 후 선물 허용 범위(acrc.go.kr).\n국가법령정보센터 「식품 등의 표시·광고에 관한 법률 시행규칙」 별표 2: 알레르기 유발물질 표시 대상(law.go.kr).\n국가법령정보센터 국가기술표준원 고시 「어린이제품 공통안전기준」: 연령별 작은 부품 기준(law.go.kr).\n제품안전정보센터(safetykorea.kr): KC 인증정보 검색.\n\n권익위 질의응답은 일반적인 답변이라 실제 상황에 따라 판단이 달라질 수 있어요. 가격대는 편집팀 참고 범위예요."
      }
    ],
    "faq": [
      {
        "q": "유치원 졸업 때 반 친구들에게 꼭 선물을 돌려야 하나요?",
        "a": "꼭 해야 하는 건 아니에요. 원에서 선물을 돌리지 않도록 안내하는 경우도 있으니 먼저 공지를 확인하세요. 돌린다면 1인 3,000~5,000원 안에서 모두 같은 것으로 준비하면 무난해요."
      },
      {
        "q": "사립유치원 선생님께는 졸업 선물을 드려도 되나요?",
        "a": "국민권익위원회는 사립유치원 교직원도 청탁금지법 적용 대상이라고 안내해요. 재원 중에는 작은 선물도 어렵고, 아이가 직접 쓴 손편지나 카드는 괜찮아요. 졸업 후에는 특별한 사정이 없다면 허용될 수 있어요."
      },
      {
        "q": "반 친구 선물로 간식을 줘도 되나요?",
        "a": "학생에게 주는 간식은 청탁금지법 제한을 받지 않아요. 다만 알레르기가 있는 친구가 있을 수 있으니 포장의 알레르기 표시를 확인하고, 담임 선생님께 반 친구들의 알레르기 여부를 여쭤보세요."
      }
    ],
    "relatedSlugs": [
      "kindergarten-birthday-favor-allergy-guide",
      "high-school-graduation-friend-gift-50k",
      "new-semester-teacher-gift-under-30k"
    ],
    "products": []
  },
  {
    "id": "art-067",
    "slug": "year-end-greeting-messages-by-relationship",
    "title": "연말 인사말, 상사·거래처·부모님께 보낼 때 어떻게 달라야 할까?",
    "subtitle": "받는 사람별로 바로 복사해 쓸 수 있는 연말 인사말 예시와 보내는 시점·길이 기준",
    "excerpt": "연말 인사말은 받는 사람과의 거리에 따라 길이와 말투를 바꾸면 돼요. 상사·거래처는 감사 한 줄+새해 기원 한 줄의 2~3문장, 부모님과 친구는 올해 있었던 일 하나를 넣으면 진심이 전해져요. 관계별 예시를 정리했어요.",
    "coverImage": "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1200&q=80",
    "publishedAt": "2026-12-11",
    "readTimeMinutes": 6,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 편집팀",
      "role": "선물 큐레이터"
    },
    "categories": {
      "relationship": "전체",
      "ageGroup": "전체",
      "budget": "3만원 이하",
      "occasion": "크리스마스"
    },
    "tags": [
      "연말인사말",
      "연말인사",
      "송년인사",
      "거래처연말인사",
      "상사연말인사",
      "새해인사말"
    ],
    "seo": {
      "metaTitle": "연말 인사말, 상사·거래처·부모님께 보낼 때 어떻게 달라야 할까? | 선물저널",
      "metaDescription": "연말 인사말을 상사, 거래처, 부모님, 친구, 단체 문자로 나눠 바로 쓸 수 있는 예시로 정리했어요. 보내는 시점, 적당한 길이, 피하면 좋은 표현까지 확인하세요.",
      "targetKeywords": [
        "연말 인사말",
        "연말 인사",
        "거래처 연말 인사말",
        "상사 연말 인사말",
        "송년 인사말"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/year-end-greeting-messages-by-relationship"
    },
    "bodySections": [
      {
        "id": "sec-1",
        "title": "연말 인사말, 무엇부터 정해야 할까요?",
        "content": "답부터 드리면 \"누구에게 보내는가\"만 정하면 나머지는 따라와요.\n\n윗사람·거래처: 2~3문장. 올해 고마웠던 점 한 줄, 새해 기원 한 줄이면 충분해요.\n가족·친한 친구: 3~5문장. 올해 함께한 장면 하나를 넣으면 같은 문장이라도 진심이 전해져요.\n단체 문자: 1~2문장. 이름 자리를 비워 두지 말고, 보낼 때 앞에 이름만 바꿔 넣으세요.\n\n같은 문장을 여러 사람에게 그대로 보내면 받는 쪽이 금방 알아채요. 예시를 고른 뒤 상대 이름과 올해 있었던 일 하나만 바꿔 넣어도 충분히 달라 보여요."
      },
      {
        "id": "sec-2",
        "title": "상사·선배에게는 어떻게 보낼까요?",
        "content": "존댓말을 쓰되 지나치게 긴 감사문은 오히려 부담이 돼요. 구체적인 일 하나를 짚어 주면 형식적인 인사와 달라져요.\n\n예시 1\n\"팀장님, 올 한 해 ○○ 프로젝트 때 방향을 잡아 주셔서 큰 힘이 됐습니다. 연말 잘 마무리하시고 새해에도 건강하시길 바랍니다.\"\n\n예시 2\n\"선배님 덕분에 첫해를 무사히 보냈습니다. 따뜻한 연말 보내시고 내년에도 많이 배우겠습니다.\"\n\n예시 3(짧게)\n\"올 한 해 감사했습니다, 부장님. 새해 복 많이 받으세요.\"\n\n업무 메신저보다 개인 문자나 카카오톡이 자연스럽고, 늦은 밤보다는 오전 9시~오후 8시 사이가 무난해요."
      },
      {
        "id": "sec-3",
        "title": "거래처·고객에게 보내는 연말 인사말은?",
        "content": "회사 이름과 내 이름을 꼭 넣으세요. 받는 쪽은 여러 곳에서 인사를 받기 때문에 누가 보냈는지 바로 보여야 해요.\n\n예시 1\n\"○○ 대표님, 올해도 저희 ○○와 함께해 주셔서 감사합니다. 2027년에도 믿고 맡기실 수 있도록 더 꼼꼼히 챙기겠습니다. 따뜻한 연말 보내세요. ○○ 홍길동 드림\"\n\n예시 2(고객 단체)\n\"올 한 해 ○○를 찾아 주신 고객님께 감사드립니다. 새해에도 건강과 행복이 가득하시길 바랍니다. ○○ 드림\"\n\n단체 문자로 광고를 함께 보내면 정보통신망법상 광고 표기 규칙을 지켜야 해요. 인사만 보내고 할인 안내는 따로 보내는 편이 깔끔해요."
      },
      {
        "id": "sec-4",
        "title": "부모님·가족에게는 어떤 말이 좋을까요?",
        "content": "가족에게는 격식보다 올해 함께한 장면이 더 와닿아요.\n\n예시 1\n\"엄마, 올해 이사할 때 반찬 챙겨 줘서 정말 든든했어. 내년엔 내가 더 자주 갈게. 따뜻하게 지내요.\"\n\n예시 2\n\"아버지, 올해도 건강하게 지내 주셔서 고맙습니다. 새해에는 같이 여행 한 번 가요.\"\n\n예시 3(시댁·처가)\n\"어머님, 올 한 해 아이들 챙겨 주셔서 감사했어요. 연말 따뜻하게 보내시고 새해에도 건강하세요.\"\n\n문자 대신 손글씨 카드 한 장을 선물과 함께 드리면 오래 남아요. 아래 카드 세트는 6천~9천 원대라 여러 장 쓰기 부담이 적어요.",
        "links": [
          {
            "slug": "year-end-card-1",
            "label": "[쿠팡] 프롬앤투 크리스마스카드 12종 세트(6,850원대) 보기",
            "href": "https://link.coupang.com/a/jm6tZygmeO"
          },
          {
            "slug": "year-end-card-2",
            "label": "[쿠팡] 크리스마스 카드 12종 세트 랜덤 발송(6,240원대) 보기",
            "href": "https://link.coupang.com/a/jm6uth0S1k"
          },
          {
            "slug": "year-end-card-3",
            "label": "[쿠팡] 아이엔피 크리스마스 팝업 입체카드 6종+봉투(8,900원대) 보기",
            "href": "https://link.coupang.com/a/jm6uWx7hjE"
          }
        ]
      },
      {
        "id": "sec-5",
        "title": "친구·동료에게는 얼마나 가볍게 써도 될까요?",
        "content": "반말 친구라면 한두 줄이면 충분해요. 다만 \"올해도 수고했어\" 한 줄로 끝내기보다 같이 한 일 하나를 붙여 주세요.\n\n예시 1\n\"올해 너랑 간 제주도 아직도 생각난다. 내년에도 자주 보자, 연말 잘 보내!\"\n\n예시 2(동료)\n\"○○님, 올해 마감 때마다 같이 버텨 줘서 고마웠어요. 남은 연말 푹 쉬세요.\""
      },
      {
        "id": "sec-6",
        "title": "언제 보내고, 무엇을 피해야 할까요?",
        "content": "시점 | 어울리는 인사\n12월 중순~25일 | 연말 인사, 크리스마스 인사\n12월 26~31일 | 송년 인사, \"올 한 해 감사했습니다\"\n1월 1일 이후 | 새해 인사(\"새해 복 많이 받으세요\")\n\n피하면 좋은 것\n받는 사람 이름 없이 복사한 장문\n종교색이 강한 문구(상대 종교를 모를 때)\n\"내년에는 꼭 ○○하세요\"처럼 지시하는 말투\n자정 이후 발송\n\n음력 설은 2027년 2월 6일이에요(한국천문연구원 월력요항 기준). 1월에 인사를 놓쳤다면 설 인사로 한 번 더 기회가 있어요."
      },
      {
        "id": "sec-7",
        "title": "결론: 이름 + 올해 한 장면 + 새해 기원",
        "content": "연말 인사말은 세 가지만 넣으면 돼요.\n\n1. 상대 이름(직함)\n2. 올해 고마웠던 일 하나\n3. 새해 기원 한 줄\n\n윗사람·거래처는 2~3문장, 가족·친구는 3~5문장이 적당해요. 손글씨 카드를 함께 건네면 같은 문장도 더 오래 기억돼요."
      }
    ],
    "faq": [
      {
        "q": "연말 인사는 언제 보내는 게 좋나요?",
        "a": "12월 중순부터 31일 사이가 무난해요. 26일 이후에는 \"올 한 해 감사했습니다\" 같은 송년 인사가, 1월 1일 이후에는 새해 인사가 자연스러워요."
      },
      {
        "q": "거래처 연말 인사에 꼭 넣어야 할 것은?",
        "a": "회사 이름과 보내는 사람 이름이에요. 여러 곳에서 인사를 받기 때문에 누가 보냈는지 바로 알 수 있어야 해요."
      },
      {
        "q": "단체 문자로 보내도 괜찮을까요?",
        "a": "괜찮지만 이름 자리만큼은 한 명씩 바꿔 넣으세요. 이름이 들어간 짧은 인사가 이름 없는 긴 인사보다 반응이 좋아요."
      }
    ],
    "relatedSlugs": [
      "christmas-card-message-examples"
    ],
    "products": []
  },
  {
    "id": "art-068",
    "slug": "christmas-card-message-examples",
    "title": "크리스마스 카드 문구, 연인·가족·동료에게 쓸 때 몇 줄이 적당할까?",
    "subtitle": "카드 크기별 적당한 분량과 받는 사람별로 바로 옮겨 쓸 수 있는 크리스마스 카드 문구",
    "excerpt": "크리스마스 카드는 손바닥만 한 카드 기준 3~5줄이면 충분해요. 첫 줄은 인사, 가운데는 올해 고마웠던 일, 마지막은 새해 기원으로 채우면 돼요. 연인·가족·아이·동료·선생님별 예시를 정리했어요.",
    "coverImage": "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1200&q=80",
    "publishedAt": "2026-12-11",
    "readTimeMinutes": 6,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 편집팀",
      "role": "선물 큐레이터"
    },
    "categories": {
      "relationship": "전체",
      "ageGroup": "전체",
      "budget": "3만원 이하",
      "occasion": "크리스마스"
    },
    "tags": [
      "크리스마스카드문구",
      "크리스마스카드",
      "크리스마스편지",
      "크리스마스인사말",
      "카드문구추천"
    ],
    "seo": {
      "metaTitle": "크리스마스 카드 문구, 연인·가족·동료에게 몇 줄이 적당할까? | 선물저널",
      "metaDescription": "크리스마스 카드 문구를 연인, 부모님, 아이, 동료, 선생님별로 바로 옮겨 쓸 수 있게 정리했어요. 카드 크기별 적당한 줄 수와 3단 구성법, 영어 한 줄 문구도 함께 확인하세요.",
      "targetKeywords": [
        "크리스마스 카드 문구",
        "크리스마스 카드",
        "크리스마스 편지 문구",
        "크리스마스 인사말",
        "크리스마스 카드 영어 문구"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/christmas-card-message-examples"
    },
    "bodySections": [
      {
        "id": "sec-1",
        "title": "크리스마스 카드에는 몇 줄을 써야 할까요?",
        "content": "답부터 드리면 손바닥만 한 카드(약 10cm 안팎) 기준 3~5줄이면 충분해요. 빈칸을 다 채우려고 하면 같은 말이 반복되기 쉬워요.\n\n카드 크기 | 적당한 분량\n명함 크기 태그 | 1~2줄\n10~12cm 정사각 카드 | 3~5줄\n엽서·A6 이상 | 6~10줄\n\n줄 수보다 중요한 건 순서예요. 아래 3단 구성만 지키면 어떤 사람에게도 어색하지 않아요."
      },
      {
        "id": "sec-2",
        "title": "어떤 순서로 쓰면 자연스러울까요?",
        "content": "1단 인사: \"메리 크리스마스, ○○아\"처럼 이름을 꼭 넣어요.\n2단 올해 한 장면: \"올해 ○○ 때 고마웠어\" 하고 구체적인 일 하나를 적어요.\n3단 기원: \"내년에도 건강하자\", \"새해에도 잘 부탁해\"로 마무리해요.\n\n2단이 카드의 전부라고 생각하면 쉬워요. \"항상 고마워\"보다 \"야근할 때 커피 사다 줘서 고마웠어\"가 훨씬 오래 기억돼요."
      },
      {
        "id": "sec-3",
        "title": "연인에게 쓰는 크리스마스 카드 문구",
        "content": "예시 1\n\"메리 크리스마스, ○○야. 올해 처음 같이 본 첫눈을 아직 기억해. 내년 크리스마스에도 지금처럼 옆에 있어 줘.\"\n\n예시 2(오래 만난 커플)\n\"○○아, 벌써 우리 세 번째 크리스마스네. 바쁜 와중에도 늘 내 편이 되어 줘서 고마워. 새해에도 잘 부탁해.\"\n\n예시 3(짧게)\n\"올해도 네 덕분에 따뜻했어. 메리 크리스마스.\""
      },
      {
        "id": "sec-4",
        "title": "부모님·가족에게 쓰는 문구",
        "content": "예시 1\n\"엄마 아빠, 메리 크리스마스! 올해도 아프지 않고 곁에 있어 줘서 고마워요. 새해에는 더 자주 찾아갈게요.\"\n\n예시 2(형제·자매)\n\"언니, 올해 이직 준비할 때 들어 줘서 고마웠어. 내년엔 내가 맛있는 거 살게. 메리 크리스마스!\""
      },
      {
        "id": "sec-5",
        "title": "아이에게, 아이가 쓰는 카드 문구",
        "content": "아이에게(부모가)\n\"○○야, 올해 혼자 자전거 탄 날 정말 멋졌어. 산타 할아버지도 다 보고 계셨을 거야. 메리 크리스마스!\"\n\n아이가 친구·선생님께(받아 적기 쉬운 문장)\n\"○○아, 올해 같이 놀아서 즐거웠어. 메리 크리스마스!\"\n\"선생님, 올해 잘 가르쳐 주셔서 감사합니다. 메리 크리스마스!\"\n\n담임 선생님께는 학생이 직접 쓴 손편지·카드가 청탁금지법상 허용된다고 국민권익위원회가 안내해요. 선물 대신 카드만 드리는 게 가장 안전해요."
      },
      {
        "id": "sec-6",
        "title": "동료·거래처에게 쓰는 문구",
        "content": "예시 1(동료)\n\"○○님, 올해 마감 때마다 함께해 주셔서 든든했어요. 따뜻한 크리스마스 보내세요.\"\n\n예시 2(거래처)\n\"○○ 대표님, 올 한 해 감사했습니다. 즐거운 성탄과 건강한 새해 보내시길 바랍니다. ○○ 홍길동 드림\"\n\n상대 종교를 모를 때는 \"즐거운 연말\", \"따뜻한 연말\"처럼 쓰는 것도 방법이에요."
      },
      {
        "id": "sec-7",
        "title": "영어로 한 줄만 넣고 싶다면?",
        "content": "카드 앞면이나 마지막 줄에 한 줄 정도 넣기 좋은 문장이에요.\n\nMerry Christmas and a Happy New Year! — 메리 크리스마스, 새해 복 많이 받아\nWishing you a warm and joyful Christmas. — 따뜻하고 즐거운 크리스마스 보내길\nThank you for everything this year. — 올해 모든 게 고마웠어\nSeason's greetings! — 즐거운 연말 보내세요(종교색 없이 쓰기 좋음)"
      },
      {
        "id": "sec-8",
        "title": "카드는 어디서, 얼마에 준비할까요?",
        "content": "여러 장 쓸 계획이라면 세트로 사는 게 나아요. 12장 세트는 6천 원대, 입체 팝업 카드 6장 세트는 9천 원대예요(2026년 12월 10일 쿠팡 판매가 기준, 가격은 바뀔 수 있어요).\n\n봉투가 함께 들어 있는지, 받는 사람이 아이라면 팝업 부품이 쉽게 떨어지지 않는지 확인하세요. 우편으로 보낼 거라면 성탄 전에 받도록 12월 셋째 주 안에 부치는 것이 좋아요.",
        "links": [
          {
            "slug": "christmas-card-set-1",
            "label": "[쿠팡] 프롬앤투 크리스마스카드 12종 세트(6,850원대) 보기",
            "href": "https://link.coupang.com/a/jm6tZygmeO"
          },
          {
            "slug": "christmas-card-set-2",
            "label": "[쿠팡] 크리스마스 카드 12종 세트 랜덤 발송(6,240원대) 보기",
            "href": "https://link.coupang.com/a/jm6uth0S1k"
          },
          {
            "slug": "christmas-card-set-3",
            "label": "[쿠팡] 아이엔피 크리스마스 팝업 입체카드 6종+봉투(8,900원대) 보기",
            "href": "https://link.coupang.com/a/jm6uWx7hjE"
          }
        ]
      },
      {
        "id": "sec-9",
        "title": "결론: 이름 + 올해 한 장면 + 기원, 3~5줄",
        "content": "크리스마스 카드 문구는 길게 쓰는 것보다 구체적으로 쓰는 게 중요해요.\n\n1. 이름을 넣은 인사\n2. 올해 고마웠던 일 하나\n3. 새해 기원 한 줄\n\n이 세 줄만 있으면 어떤 카드든 채울 수 있어요. 연말 문자 인사가 더 필요하다면 관계별 연말 인사말 글도 함께 보세요.",
        "links": [
          {
            "slug": "year-end-greeting-messages-by-relationship",
            "label": "연말 인사말, 상사·거래처·부모님께 보낼 때"
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "크리스마스 카드는 몇 줄 쓰는 게 적당한가요?",
        "a": "10~12cm 정사각 카드라면 3~5줄이 적당해요. 인사, 올해 고마웠던 일 하나, 새해 기원 순서로 쓰면 돼요."
      },
      {
        "q": "종교가 다른 사람에게도 크리스마스 카드를 보내도 되나요?",
        "a": "보내도 되지만 상대 종교를 모를 때는 \"즐거운 연말\", \"Season's greetings\"처럼 종교색이 없는 표현을 쓰면 부담이 적어요."
      },
      {
        "q": "담임 선생님께 크리스마스 카드를 드려도 되나요?",
        "a": "학생이 직접 쓴 손편지나 카드는 특별히 과도하지 않다면 청탁금지법에 저촉되지 않는다고 국민권익위원회가 안내해요."
      }
    ],
    "relatedSlugs": [
      "year-end-greeting-messages-by-relationship"
    ],
    "products": []
  },
  {
    "id": "art-069",
    "slug": "20s-boyfriend-christmas-gift-30k-50k",
    "relatedSlugs": [
      "20s-couple-christmas-gift-over-100k",
      "30s-boyfriend-birthday-gift-50k",
      "gift-wrapping-card-message-etiquette-guide"
    ],
    "title": "20대 남자친구 크리스마스 선물 3만원~5만원, 실용템과 감성템 나눠 고르는 법",
    "subtitle": "학생인지 직장인인지부터 정하면 고르기가 쉬워집니다",
    "excerpt": "20대 남자친구 크리스마스 선물을 3만원에서 5만원 사이로 준비할 때 실용템·감성템 고르는 기준과 피할 선물, 카드 문구를 정리했습니다.",
    "coverImage": "https://present.tipspedia.kr/img/xmas2026/20s-boyfriend-christmas-gift-30k-50k.jpg",
    "publishedAt": "2026-12-14",
    "readTimeMinutes": 5,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 에디터",
      "role": "선물저널 시즌 큐레이터"
    },
    "categories": {
      "relationship": "연인",
      "ageGroup": "20대",
      "budget": "5만원대",
      "occasion": "크리스마스"
    },
    "tags": [
      "남자친구크리스마스선물",
      "20대남자친구선물",
      "크리스마스선물5만원",
      "크리스마스선물3만원",
      "남친선물추천"
    ],
    "seo": {
      "metaTitle": "남자친구 크리스마스 선물 3~5만원 추천 기준 | 선물저널",
      "metaDescription": "20대 남자친구 크리스마스 선물을 3만원에서 5만원 사이로 준비할 때 실용템·감성템 고르는 기준과 피할 선물, 카드 문구를 정리했습니다.",
      "targetKeywords": [
        "남자친구크리스마스선물",
        "20대남자친구선물",
        "크리스마스선물5만원",
        "크리스마스선물3만원"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/20s-boyfriend-christmas-gift-30k-50k"
    },
    "bodySections": [
      {
        "id": "sec-0",
        "title": "한눈에 보기",
        "content": "20대 남자친구 크리스마스 선물은 3만원에서 5만원 사이로 맞추는 경우가 많습니다. 이 예산대에서는 \"매일 쓰는 실용템\"과 \"크리스마스 분위기를 내는 감성템\" 중 어느 쪽으로 갈지 먼저 정하면 고르는 시간이 크게 줄어듭니다. 남자친구가 학생인지 직장인인지, 평소 어떤 물건을 아끼는지를 기준으로 유형을 나눠 정리했습니다.",
        "tipBox": {
          "title": "바로 고르고 싶다면",
          "description": "고민할 시간이 없다면 스마트덕 양가죽 터치 장갑부터 살펴보세요. 아래에 고르는 기준과 피할 선물을 정리했습니다."
        },
        "links": [
          {
            "slug": "coupang-pick",
            "label": "스마트덕 양가죽 터치 장갑 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsEOLqaLLx"
          }
        ]
      },
      {
        "id": "sec-1",
        "content": "실용템은 받은 다음 날부터 쓰는 물건입니다. 겨울 장갑, 머플러, 카드지갑, 무선 충전 거치대처럼 손이 자주 가는 물건이 여기에 해당합니다. 감성템은 함께한 시간을 떠올리게 하는 물건입니다. 커플 머그, 사진을 넣은 포토북, 함께 할 수 있는 보드게임이 대표적입니다. 연애 초반에는 실용템이 부담이 적고, 함께한 시간이 길수록 감성템의 의미가 커집니다.",
        "title": "먼저 정할 것: 실용템인가, 감성템인가",
        "image": {
          "src": "https://images.unsplash.com/photo-1670817500268-a16c6b1850a3?auto=format&fit=crop&w=1200&q=75",
          "alt": "크리스마스트리 앞에서 사진을 찍는 커플",
          "credit": "Nguyễn Hiệp",
          "creditUrl": "https://unsplash.com/photos/04kXDo_OryQ"
        }
      },
      {
        "id": "sec-2",
        "content": "· 대학생: 추천 유형 터치 장갑, 백팩 키링, 보드게임, 가격대 2~4만원대, 확인할 점 통학 거리, 자주 메는 가방\n· 사회초년생: 추천 유형 카드지갑, 머플러, 명함지갑, 가격대 3~5만원대, 확인할 점 회사 복장 분위기\n· 운동을 즐김: 추천 유형 넥워머, 스포츠 양말 세트, 마사지볼, 가격대 2~4만원대, 확인할 점 즐기는 운동 종류\n· 게임·집돌이: 추천 유형 손목 쿠션, 데스크 매트, 무드등, 가격대 2~4만원대, 확인할 점 책상 크기, 기존 장비 색",
        "title": "상황별로 고르기 좋은 유형"
      },
      {
        "id": "sec-2b",
        "content": "장갑이라면 스마트폰 터치가 되는 가죽 장갑이 무난합니다. 스마트덕 남성용 양가죽 터치 장갑은 2만원대입니다.",
        "links": [
          {
            "slug": "coupang-2-1",
            "label": "스마트덕 양가죽 터치 장갑 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsEOLqaLLx"
          }
        ]
      },
      {
        "id": "sec-2c",
        "content": "사회초년생이라면 명함지갑도 좋습니다. 이니셜스 메탈 명함지갑은 1만원대이고, 상품명에 이름 무료 각인이 표시돼 있습니다.",
        "links": [
          {
            "slug": "coupang-2-2",
            "label": "이니셜스 메탈 명함지갑 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsDNC0mWcK"
          }
        ]
      },
      {
        "id": "sec-3",
        "content": "크리스마스에 함께 시간을 보낼 예정이라면 둘이 바로 쓸 수 있는 선물도 좋습니다. 2인용 보드게임은 데이트 장소를 집으로 옮겨도 시간이 잘 가고, 이후에도 친구들과 모였을 때 꺼내 쓸 수 있습니다.",
        "title": "함께 즐길 거리로 고르는 방법",
        "image": {
          "src": "https://images.unsplash.com/photo-1670846146274-9c0f64f221d6?auto=format&fit=crop&w=1200&q=75",
          "alt": "크리스마스 조명이 켜진 서울 거리를 걷는 사람들",
          "credit": "Nurulloh A.A",
          "creditUrl": "https://unsplash.com/photos/4NtiiUhkQDk"
        }
      },
      {
        "id": "sec-3b",
        "content": "코리아보드게임즈 할리갈리는 1만원대입니다.",
        "links": [
          {
            "slug": "coupang-3-1",
            "label": "할리갈리 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jnW6YPDjuC"
          }
        ]
      },
      {
        "id": "sec-3c",
        "content": "보드게임 하나만으로는 예산이 남는다면 커플 머그나 핫초코 세트를 함께 담아 3만원대로 맞추는 방법도 있습니다."
      },
      {
        "id": "sec-4",
        "content": "선물을 정하기 전 2~3주 동안 대화를 조금만 신경 써서 들어 보세요. \"장갑 잃어버렸다\", \"지갑이 다 해졌다\" 같은 말이 가장 확실한 힌트입니다. 함께 쇼핑할 때 오래 보던 물건을 기억해 두거나, 친구에게 최근에 갖고 싶다고 한 물건을 슬쩍 물어보는 방법도 있습니다. 자주 쓰는 휴대폰 기종과 가방 종류 정도만 알아도 고를 수 있는 선물이 크게 늘어납니다.",
        "title": "취향을 티 나지 않게 확인하는 법"
      },
      {
        "id": "sec-5",
        "content": "· 취향을 모르는 향수: 향수는 호불호가 가장 크게 갈리는 선물입니다.\n· 사이즈가 필요한 옷과 신발: 교환하러 가는 일이 생기면 선물의 기분이 흐려집니다.\n· 이미 가진 전자기기의 액세서리: 기종이 맞지 않으면 쓸 수가 없으니 모델명을 꼭 확인하세요.\n· 커플 아이템을 강요하는 느낌의 물건: 커플 티셔츠처럼 착용을 전제로 하는 선물은 취향을 확인한 뒤에 고르세요.",
        "title": "20대 남자친구에게 피하면 좋은 선물",
        "image": {
          "src": "https://images.unsplash.com/photo-1480717846107-87837abec1e9?auto=format&fit=crop&w=1200&q=75",
          "alt": "빨간 리본을 묶은 선물 상자",
          "credit": "Ben White",
          "creditUrl": "https://unsplash.com/photos/1ujXUwqLfO8"
        }
      },
      {
        "id": "sec-6",
        "content": "3만원이라면 한 가지 물건을 확실하게 고르고, 포장과 손편지에 정성을 더하는 편이 낫습니다. 5만원이라면 메인 선물 3~4만원에 작은 간식이나 핫팩 같은 소품을 더해 \"크리스마스 박스\"처럼 구성할 수 있습니다. 박스를 열었을 때 물건이 두세 개 보이면 같은 금액이라도 더 풍성하게 느껴집니다.",
        "title": "예산 3만원과 5만원은 이렇게 다르게 짜세요"
      },
      {
        "id": "sec-7",
        "content": "· \"올해 크리스마스는 너 덕분에 따뜻하다.\"\n· \"장갑 끼고 손 시릴 일 없게, 대신 내 손은 계속 잡아 줘.\"\n· \"내년에도 크리스마스는 나랑 보내기로 약속.\"",
        "title": "카드에 쓰기 좋은 한 줄 예시",
        "links": []
      }
    ],
    "faq": [
      {
        "q": "남자친구 크리스마스 선물 3만원이면 너무 적지 않나요?",
        "a": "금액보다 고른 이유가 전해지는지가 중요합니다. 평소 불편해하던 물건을 기억해 바꿔 주면 3만원 선물도 충분히 반응이 좋습니다."
      },
      {
        "q": "사귄 지 한 달인데 크리스마스 선물을 꼭 해야 하나요?",
        "a": "꼭 해야 하는 것은 아닙니다. 다만 서로 부담이 없도록 \"3만원 이하로 하자\"처럼 미리 이야기해 두면 어색함을 줄일 수 있습니다."
      },
      {
        "q": "직접 만든 선물은 어떤가요?",
        "a": "손편지나 사진 앨범처럼 직접 만든 것은 진심이 잘 전해집니다. 실용적인 소품 하나와 함께 주면 부담도 덜합니다."
      }
    ],
    "products": []
  },
  {
    "id": "art-070",
    "slug": "30s-girlfriend-christmas-gift-50k",
    "relatedSlugs": [
      "20s-couple-christmas-gift-over-100k",
      "home-fragrance-gift-guide-by-brand",
      "gift-wrapping-card-message-etiquette-guide"
    ],
    "title": "30대 여자친구 크리스마스 선물 5만원대, 부담 없이 센스 있게 고르는 기준",
    "subtitle": "일상에서 자주 쓰는 물건을 한 단계 좋은 것으로 바꿔 주세요",
    "excerpt": "30대 여자친구 크리스마스 선물을 5만원대로 준비할 때 고르기 좋은 유형, 피할 선물, 카드 문구와 예산 구성법을 정리했습니다.",
    "coverImage": "https://present.tipspedia.kr/img/xmas2026/30s-girlfriend-christmas-gift-50k.jpg",
    "publishedAt": "2026-12-14",
    "readTimeMinutes": 5,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 에디터",
      "role": "선물저널 시즌 큐레이터"
    },
    "categories": {
      "relationship": "연인",
      "ageGroup": "30대",
      "budget": "5만원대",
      "occasion": "크리스마스"
    },
    "tags": [
      "여자친구크리스마스선물",
      "30대여자친구선물",
      "크리스마스선물5만원대",
      "여친선물추천",
      "연말선물"
    ],
    "seo": {
      "metaTitle": "30대 여자친구 크리스마스 선물 5만원대 고르는 기준 | 선물저널",
      "metaDescription": "30대 여자친구 크리스마스 선물을 5만원대로 준비할 때 고르기 좋은 유형, 피할 선물, 카드 문구와 예산 구성법을 정리했습니다.",
      "targetKeywords": [
        "여자친구크리스마스선물",
        "30대여자친구선물",
        "크리스마스선물5만원대",
        "여친선물추천"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/30s-girlfriend-christmas-gift-50k"
    },
    "bodySections": [
      {
        "id": "sec-0",
        "title": "한눈에 보기",
        "content": "30대 여자친구에게 주는 크리스마스 선물은 \"갖고 싶었지만 내 돈 주고 사기엔 애매했던 물건\"이 가장 반응이 좋습니다. 5만원대 예산이라면 화려한 명품보다 매일 손에 닿는 물건의 품질을 올리는 쪽이 실패가 적습니다. 이 글에서는 5만원대에서 고르기 좋은 유형, 사기 전에 확인할 점, 피하면 좋은 선물, 카드 한 줄 예시까지 차례로 정리했습니다.",
        "tipBox": {
          "title": "바로 고르고 싶다면",
          "description": "고민할 시간이 없다면 레노마 캐시미어 머플러부터 살펴보세요. 아래에 고르는 기준과 피할 선물을 정리했습니다."
        },
        "links": [
          {
            "slug": "coupang-pick",
            "label": "레노마 캐시미어 머플러 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsEPW4Nqns"
          }
        ]
      },
      {
        "id": "sec-1",
        "content": "30대는 취향이 어느 정도 자리 잡은 시기라, 새로운 물건을 늘리기보다 이미 쓰는 물건을 업그레이드해 주는 선물이 잘 맞습니다.\n· 캐시미어·울 혼방 머플러: 가격대 4~5만원대, 잘 맞는 상황 출퇴근이 잦은 직장인, 주의할 점 혼용률과 세탁 방법 확인\n· 핸드크림·바디로션 세트: 가격대 3~5만원대, 잘 맞는 상황 건조한 사무실 생활, 주의할 점 향 강도, 평소 쓰는 브랜드\n· 홈 프래그런스(캔들·디퓨저): 가격대 3~5만원대, 잘 맞는 상황 집에서 쉬는 시간을 중시, 주의할 점 향 취향, 반려동물 유무\n· 실크 스크런치·헤어 액세서리 세트: 가격대 2~4만원대, 잘 맞는 상황 머리가 긴 경우, 주의할 점 색상은 무채색 위주\n· 카드지갑·키링 등 소가죽 소품: 가격대 4~5만원대, 잘 맞는 상황 지갑을 자주 바꾸는 경우, 주의할 점 이미 쓰는 지갑 브랜드 확인",
        "title": "5만원대에서 고르기 좋은 선물 유형",
        "image": {
          "src": "https://images.unsplash.com/photo-1609362065704-0e1da86d582a?auto=format&fit=crop&w=1200&q=75",
          "alt": "흰색과 검은색 머플러를 두른 여성",
          "credit": "Simona Sergi",
          "creditUrl": "https://unsplash.com/photos/KYBzCBBGyvg"
        }
      },
      {
        "id": "sec-1b",
        "content": "머플러는 무채색이 실패가 적습니다. 레노마 캐시미어 머플러(남녀공용)는 4만원대입니다.",
        "links": [
          {
            "slug": "coupang-1-1",
            "label": "레노마 캐시미어 머플러 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsEPW4Nqns"
          }
        ]
      },
      {
        "id": "sec-1c",
        "content": "메인 선물에 가볍게 곁들이려면 작은 핸드크림 세트가 좋습니다. 비욘드 핸드크림 30ml 3종 세트는 1만원대입니다.",
        "links": [
          {
            "slug": "coupang-1-2",
            "label": "비욘드 핸드크림 3종 세트 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsDSL85Adg"
          }
        ]
      },
      {
        "id": "sec-2",
        "content": "첫째, 향이 들어간 제품이라면 평소 쓰는 향수나 핸드크림의 계열을 떠올려 보세요. 플로럴을 좋아하는 사람에게 우디 계열은 호불호가 갈릴 수 있습니다. 둘째, 색상은 평소 옷차림을 기준으로 고르세요. 겨울 소품은 블랙·그레이·베이지처럼 어느 코트에나 맞는 색이 오래 쓰입니다. 셋째, 교환 가능 여부를 확인하세요. 사이즈나 색이 맞지 않을 때 교환할 수 있는 판매처를 고르면 받는 사람도 마음이 편합니다.",
        "title": "사기 전에 확인할 세 가지",
        "image": {
          "src": "https://images.unsplash.com/photo-1649137954461-a567f33154d0?auto=format&fit=crop&w=1200&q=75",
          "alt": "서울 건물 외벽의 메리 크리스마스 장식",
          "credit": "BBiDDac",
          "creditUrl": "https://unsplash.com/photos/BOLwtb-hewE"
        }
      },
      {
        "id": "sec-3",
        "content": "· 사이즈가 필요한 의류: 니트나 잠옷은 핏이 맞지 않으면 교환 부담이 큽니다.\n· 피부 타입을 타는 기초 화장품: 스킨케어는 이미 정해 둔 루틴이 있는 경우가 많습니다.\n· 너무 실용적인 생활용품: 텀블러나 보조배터리는 이미 가지고 있을 확률이 높고, 크리스마스 분위기가 약합니다.\n· 반짝이는 캐릭터 소품: 30대에게는 취향 차이가 큰 편이라 확실히 좋아하는 캐릭터가 아니라면 피하세요.",
        "title": "5만원대에서는 피하면 좋은 선물"
      },
      {
        "id": "sec-4",
        "content": "만난 지 얼마 안 됐다면 머플러나 핸드크림처럼 부담 없는 소모품·소품이 적당합니다. 1년 이상 만났다면 평소 \"이거 예쁘다\"고 말했던 물건을 기억해 두었다가 그 브랜드의 작은 소품을 고르는 방법이 좋습니다. 함께 사는 사이거나 결혼을 앞두고 있다면 캔들이나 디퓨저처럼 두 사람의 공간에 두는 선물도 의미가 있습니다.",
        "title": "연애 기간에 따라 이렇게 조절하세요",
        "image": {
          "src": "https://images.unsplash.com/photo-1603218678692-3967d7523bb0?auto=format&fit=crop&w=1200&q=75",
          "alt": "선물용 향초",
          "credit": "Brittani Burns",
          "creditUrl": "https://unsplash.com/photos/JbLuAdWm4tg"
        }
      },
      {
        "id": "sec-4b",
        "content": "불을 붙이지 않고 쓰는 캔들 워머 세트는 혼자 사는 집에서도 부담이 적습니다. 에인디 아르볼 소이캔들 120g 워머 세트는 3만원대입니다.",
        "links": [
          {
            "slug": "coupang-4-1",
            "label": "에인디 소이캔들 워머 세트 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsEQ5bj4XA"
          }
        ]
      },
      {
        "id": "sec-5",
        "content": "5만원을 한 가지 물건에 다 쓰기 어렵다면 \"메인 하나 + 작은 것 하나\"로 나눠 보세요. 예를 들어 4만원대 머플러에 1만원 안팎의 립밤이나 핫초코를 곁들이면 상자를 열었을 때 풍성해 보입니다. 포장은 판매처의 선물 포장 서비스를 이용하거나, 크리스마스 리본만 따로 사서 직접 묶어도 충분합니다.",
        "title": "예산 안에서 구성하는 법"
      },
      {
        "id": "sec-6",
        "content": "· \"올해 제일 잘한 일은 너를 만난 거야. 메리 크리스마스.\"\n· \"추운 출근길에 이거 두르고 내 생각 한 번 해 줘.\"\n· \"내년 크리스마스에도 같이 있자.\"\n길게 쓰기 어렵다면 한 줄이면 충분합니다. 손글씨 한 줄이 선물 가격보다 오래 기억에 남습니다.",
        "title": "카드에 쓰기 좋은 한 줄 예시",
        "links": []
      }
    ],
    "faq": [
      {
        "q": "30대 여자친구 크리스마스 선물 예산은 얼마가 적당한가요?",
        "a": "정해진 기준은 없습니다. 두 사람이 평소 주고받던 선물 금액에 맞추는 것이 가장 자연스럽고, 서로 부담을 줄이고 싶다면 5만원대를 상한으로 미리 정해 두는 커플도 많습니다."
      },
      {
        "q": "향수는 5만원대 선물로 괜찮은가요?",
        "a": "평소 쓰는 향수를 정확히 안다면 괜찮지만, 모른다면 향이 약한 핸드크림이나 캔들처럼 실패 부담이 적은 쪽을 권합니다."
      },
      {
        "q": "선물과 함께 데이트 비용도 써야 하나요?",
        "a": "선물 예산과 데이트 예산은 따로 생각하세요. 선물에 5만원을 쓰고 저녁 식사는 함께 나눠 내는 식으로 정하는 경우도 많습니다."
      }
    ],
    "products": []
  },
  {
    "id": "art-071",
    "slug": "parents-christmas-gift-50k",
    "relatedSlugs": [
      "50s-couple-christmas-gift-over-100k",
      "60s-parents-chuseok-gift-10man",
      "50s-parents-holiday-gift-over-100k"
    ],
    "title": "크리스마스 부모님 선물 5만원대, 겨울을 따뜻하게 보내시도록 고르는 기준",
    "subtitle": "명절만큼 부담스럽지 않게, 연말 안부를 겸해 드리는 선물",
    "excerpt": "크리스마스에 부모님께 5만원대 선물을 드릴 때 겨울 건강·생활을 챙기는 유형, 피할 선물, 전화 인사와 카드 문구를 정리했습니다.",
    "coverImage": "https://present.tipspedia.kr/img/xmas2026/parents-christmas-gift-50k.jpg",
    "publishedAt": "2026-12-14",
    "readTimeMinutes": 5,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 에디터",
      "role": "선물저널 시즌 큐레이터"
    },
    "categories": {
      "relationship": "부모님",
      "ageGroup": "60대 이상",
      "budget": "5만원대",
      "occasion": "크리스마스"
    },
    "tags": [
      "부모님크리스마스선물",
      "부모님연말선물",
      "크리스마스선물5만원대",
      "겨울선물",
      "효도선물"
    ],
    "seo": {
      "metaTitle": "크리스마스 부모님 선물 5만원대 고르는 기준 | 선물저널",
      "metaDescription": "크리스마스에 부모님께 5만원대 선물을 드릴 때 겨울 건강·생활을 챙기는 유형, 피할 선물, 전화 인사와 카드 문구를 정리했습니다.",
      "targetKeywords": [
        "부모님크리스마스선물",
        "부모님연말선물",
        "크리스마스선물5만원대",
        "겨울선물"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/parents-christmas-gift-50k"
    },
    "bodySections": [
      {
        "id": "sec-0",
        "title": "한눈에 보기",
        "content": "크리스마스는 명절처럼 선물을 꼭 챙겨야 하는 날은 아니지만, 연말 안부를 겸해 부모님께 작은 선물을 보내는 자녀가 많습니다. 5만원대라면 부모님도 \"뭘 이런 걸\" 하며 부담 없이 받으실 수 있고, 추운 계절에 실제로 쓰실 물건을 고르기 좋은 금액입니다. 이 글에서는 겨울철 생활에 맞춘 선물 유형과 고를 때 확인할 점, 함께 전하면 좋은 한 줄 인사를 정리했습니다.",
        "tipBox": {
          "title": "바로 고르고 싶다면",
          "description": "고민할 시간이 없다면 쌍계명차 전통차 8종부터 살펴보세요. 아래에 고르는 기준과 피할 선물을 정리했습니다."
        },
        "links": [
          {
            "slug": "coupang-pick",
            "label": "쌍계명차 전통차 8종 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jnXeKkfcoC"
          }
        ]
      },
      {
        "id": "sec-1",
        "content": "부모님 선물은 \"보기 좋은 것\"보다 \"겨울 내내 손이 가는 것\"이 오래 기억됩니다.\n· 전통차·차 선물세트: 가격대 3~5만원대, 잘 맞는 부모님 따뜻한 차를 즐기시는 분, 주의할 점 카페인 여부, 복용 중인 약\n· 실내 방한 슬리퍼·덧신: 가격대 1~3만원대, 잘 맞는 부모님 바닥이 찬 집에 사시는 분, 주의할 점 미끄럼 방지 밑창\n· 무릎담요·극세사 블랭킷: 가격대 2~4만원대, 잘 맞는 부모님 TV 보며 쉬시는 시간이 긴 분, 주의할 점 세탁기 사용 가능 여부\n· 보온 머플러·장갑: 가격대 3~5만원대, 잘 맞는 부모님 산책·외출이 잦은 분, 주의할 점 두께, 가벼운 소재\n· 핸드크림·풋크림 세트: 가격대 2~4만원대, 잘 맞는 부모님 손발이 잘 트시는 분, 주의할 점 무향 또는 은은한 향",
        "title": "겨울에 잘 쓰시는 5만원대 선물 유형",
        "image": {
          "src": "https://images.unsplash.com/photo-1576089073624-b5751a8f4de9?auto=format&fit=crop&w=1200&q=75",
          "alt": "식탁에 둘러앉아 식사하는 아시아인 가족",
          "credit": "National Cancer Institute",
          "creditUrl": "https://unsplash.com/photos/BQPi8F_UON0"
        }
      },
      {
        "id": "sec-1b",
        "content": "쌍계명차 마스터클래스 전통차 8종은 5만원대입니다.",
        "links": [
          {
            "slug": "coupang-1-1",
            "label": "쌍계명차 전통차 8종 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jnXeKkfcoC"
          }
        ]
      },
      {
        "id": "sec-1c",
        "content": "나우핏 남녀공용 방한슬리퍼는 1만원대입니다.",
        "links": [
          {
            "slug": "coupang-1-2",
            "label": "나우핏 방한슬리퍼 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jnXf1bgj5o"
          }
        ]
      },
      {
        "id": "sec-2",
        "content": "건강 상태부터 떠올리세요. 차나 건강식품은 부모님이 복용 중인 약과 맞지 않을 수 있습니다. 혈압약이나 당뇨약을 드시는 경우 성분이 단순한 차를 고르거나, 미리 여쭤보는 편이 안전합니다.\n미끄럼 방지는 필수입니다. 슬리퍼나 덧신은 밑창이 미끄럽지 않은지 상세 설명에서 꼭 확인하세요. 겨울철 실내 낙상은 생각보다 흔합니다.\n사용법이 복잡하지 않은지 보세요. 버튼이 많은 전자제품은 결국 서랍에 들어가기 쉽습니다. 켜고 끄는 것만으로 쓸 수 있는 물건이 좋습니다.",
        "title": "고를 때 꼭 확인하세요",
        "image": {
          "src": "https://images.unsplash.com/photo-1664735245539-69a4846823ce?auto=format&fit=crop&w=1200&q=75",
          "alt": "회색 겨울 양말 한 켤레",
          "credit": "Kelly Sikkema",
          "creditUrl": "https://unsplash.com/photos/_ZK691wQaS0"
        }
      },
      {
        "id": "sec-3",
        "content": "· 사이즈를 타는 겉옷이나 신발\n· 유통기한이 짧아 보관이 번거로운 생물 식품\n· 조립이나 설치가 필요한 가전\n· 자녀 취향이 강하게 들어간 인테리어 소품",
        "title": "5만원대에서 피하면 좋은 선물"
      },
      {
        "id": "sec-4",
        "content": "멀리 사신다면 택배로 보내기 쉬운 차 세트나 슬리퍼, 담요처럼 부피와 무게가 부담 없는 물건이 좋습니다. 12월 하순은 택배 물량이 많아지는 시기이니 성탄 당일에 맞추려면 여유 있게 주문하세요. 가까이 사신다면 선물은 소박하게 준비하고, 직접 찾아뵙고 함께 식사하는 시간을 더하는 것도 좋은 방법입니다.",
        "title": "함께 사는지, 멀리 사시는지에 따라",
        "image": {
          "src": "https://images.unsplash.com/photo-1612373914372-79a8a0311f78?auto=format&fit=crop&w=1200&q=75",
          "alt": "담요를 덮고 쉬는 겨울 방 안",
          "credit": "Egor Ivlev",
          "creditUrl": "https://unsplash.com/photos/0seRAP1mXgY"
        }
      },
      {
        "id": "sec-4b",
        "content": "어깨에 둘러도 흘러내리지 않는 똑딱이형 담요가 편합니다. 에틴스 극세사 똑딱이 무릎담요는 1만원대입니다.",
        "links": [
          {
            "slug": "coupang-4-1",
            "label": "에틴스 극세사 무릎담요 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsESca5XnE"
          }
        ]
      },
      {
        "id": "sec-5",
        "content": "부모님 두 분께 각각 드리고 싶다면 5만원을 반씩 나눠 보세요. 예를 들어 어머니께 핸드크림 세트, 아버지께 방한 장갑을 드리면 각자 \"내 선물\"이 생겨 더 좋아하시는 경우가 많습니다. 반대로 한 가지로 드린다면 차 세트나 담요처럼 두 분이 함께 쓰시는 물건이 어울립니다.",
        "title": "두 분께 하나씩, 예산 나누는 법"
      },
      {
        "id": "sec-6",
        "content": "· \"올겨울 감기 조심하시고, 따뜻하게 지내세요. 메리 크리스마스.\"\n· \"한 해 동안 챙겨 주셔서 감사해요. 새해에도 건강하세요.\"\n· \"추울 때 신으시라고 보냈어요. 다음 주에 찾아뵐게요.\"\n선물이 도착하는 날 전화 한 통을 함께 드리면 선물의 의미가 훨씬 커집니다.",
        "title": "함께 전하면 좋은 한 줄 인사",
        "links": []
      }
    ],
    "faq": [
      {
        "q": "크리스마스에도 부모님 선물을 챙겨야 하나요?",
        "a": "꼭 그래야 하는 날은 아닙니다. 다만 연말 안부를 겸해 작은 선물을 보내면 부담 없이 마음을 전할 수 있어 챙기는 자녀가 많습니다."
      },
      {
        "q": "현금과 선물 중 무엇이 나을까요?",
        "a": "5만원대라면 현금보다 겨울에 쓰실 물건이 기억에 더 남는 편입니다. 큰 금액은 설 명절에 따로 준비하는 방법도 있습니다."
      },
      {
        "q": "건강식품을 드려도 괜찮을까요?",
        "a": "복용 중인 약이 있으시면 성분이 겹치거나 맞지 않을 수 있습니다. 미리 여쭤보거나 차 세트처럼 부담이 적은 쪽을 권합니다."
      }
    ],
    "products": []
  },
  {
    "id": "art-072",
    "slug": "year-end-client-gift-under-50k",
    "relatedSlugs": [
      "company-chuseok-gift-guide",
      "colleague-boss-chuseok-gift-50k",
      "office-secret-santa-gift-under-30k"
    ],
    "title": "연말 거래처 선물 5만원 이하, 청탁금지법 기준 확인하고 실속 있게 고르는 법",
    "subtitle": "받는 사람이 곤란하지 않은 선물이 가장 좋은 연말 인사입니다",
    "excerpt": "연말 거래처 선물을 5만원 이하로 준비할 때 청탁금지법 선물 가액 기준, 받는 곳의 내부 규정, 무난한 선물 유형과 인사 문구를 정리했습니다.",
    "coverImage": "https://present.tipspedia.kr/img/xmas2026/year-end-client-gift-under-50k.jpg",
    "publishedAt": "2026-12-14",
    "readTimeMinutes": 5,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 에디터",
      "role": "선물저널 시즌 큐레이터"
    },
    "categories": {
      "relationship": "직장동료",
      "ageGroup": "전체",
      "budget": "5만원대",
      "occasion": "크리스마스"
    },
    "tags": [
      "거래처연말선물",
      "연말선물5만원",
      "거래처선물추천",
      "청탁금지법선물",
      "회사연말선물"
    ],
    "seo": {
      "metaTitle": "연말 거래처 선물 5만원 이하, 청탁금지법 기준 정리 | 선물저널",
      "metaDescription": "연말 거래처 선물을 5만원 이하로 준비할 때 청탁금지법 선물 가액 기준, 받는 곳의 내부 규정, 무난한 선물 유형과 인사 문구를 정리했습니다.",
      "targetKeywords": [
        "거래처연말선물",
        "연말선물5만원",
        "거래처선물추천",
        "청탁금지법선물"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/year-end-client-gift-under-50k"
    },
    "bodySections": [
      {
        "id": "sec-0",
        "title": "한눈에 보기",
        "content": "연말 거래처 선물은 한 해 동안의 협조에 감사를 전하는 인사입니다. 그런데 받는 쪽이 공공기관이나 법 적용 대상이라면 금액 기준을 먼저 확인해야 하고, 민간 기업이라도 자체 윤리 규정으로 선물을 제한하는 곳이 있습니다. 이 글에서는 5만원 이하 예산으로 준비할 때 확인할 법 기준과 무난한 선물 유형, 함께 보낼 인사 문구를 정리했습니다. 법 기준은 공식 안내를 열어 확인한 내용만 적었습니다.",
        "tipBox": {
          "title": "바로 고르고 싶다면",
          "description": "고민할 시간이 없다면 디폴트밸류 드립백 박스 세트부터 살펴보세요. 아래에 고르는 기준과 피할 선물을 정리했습니다."
        },
        "links": [
          {
            "slug": "coupang-pick",
            "label": "디폴트밸류 드립백 박스 세트 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsDFLNTmnc"
          }
        ]
      },
      {
        "id": "sec-1",
        "content": "법제처 찾기쉬운 생활법령정보의 청탁금지법 안내(2026년 12월 11일 확인)에 따르면, 원활한 직무수행이나 사교·의례 목적으로 공직자 등에게 주는 선물은 아래 가액 범위 안일 때 예외로 허용됩니다.\n· 선물(일반): 가액 범위 5만원, 비고 물품·용역상품권 포함, 백화점상품권 같은 금액상품권은 선물 범위에서 제외\n· 농수산물·농수산가공품 선물: 가액 범위 15만원, 비고 설날·추석 전 24일부터 후 5일까지는 30만원\n· 음식물(함께하는 식사 등): 가액 범위 5만원, 비고 2024년 8월 시행령 개정으로 3만원에서 상향\n상품권 관련 내용은 국민권익위원회의 2023년 8월 29일 보도자료, 음식물 상향은 2024년 8월 19일 정책브리핑 안내를 함께 확인했습니다. 12월 연말은 설날·추석 특례 기간이 아니므로, 농수산물이라도 평상시 기준을 적용해 생각하는 것이 안전합니다.\n한 가지 더 중요한 점이 있습니다. 같은 안내에서는 제공자와 공직자 사이에 직무관련성이 인정되면 원칙적으로 수수가 허용되지 않고 예외 해당 여부를 따로 검토해야 한다고 설명합니다. 계약·심사·인허가처럼 직접 업무로 얽힌 담당자라면 금액이 작아도 보내지 않거나, 국민권익위원회(☎110, 1398)에 먼저 문의하세요. 선물이 가액을 넘으면 넘은 부분만이 아니라 선물 전체를 돌려줘야 한다는 점도 안내되어 있습니다.",
        "title": "먼저 확인할 것: 받는 곳이 청탁금지법 적용 대상인가",
        "image": {
          "src": "https://images.unsplash.com/photo-1703179868094-95ddf27986ce?auto=format&fit=crop&w=1200&q=75",
          "alt": "서울 실내에 불을 밝힌 대형 크리스마스트리",
          "credit": "Hoyoun Lee",
          "creditUrl": "https://unsplash.com/photos/3AAhZohCw0c"
        }
      },
      {
        "id": "sec-2",
        "content": "민간 기업끼리 주고받는 선물에는 청탁금지법 가액 기준이 그대로 적용되지 않는 경우가 많습니다. 다만 구매·협력사 관리 부서를 중심으로 \"협력사 선물 수수 금지\" 규정을 둔 회사가 적지 않습니다. 담당자에게 미리 \"연말 인사로 작은 선물을 보내도 괜찮을까요?\"라고 묻는 것이 결례가 아니라 배려입니다. 받지 못하는 곳이라면 정성 들인 연말 인사 메일이나 카드로 대신하세요.",
        "title": "민간 거래처라면 내부 규정을 보세요"
      },
      {
        "id": "sec-3",
        "content": "· 커피·차 선물세트(2~4만원대): 사무실에서 여럿이 나눌 수 있어 받는 쪽도 부담이 적습니다.\n· 개별 포장 간식·견과 세트(2~4만원대): 팀 단위로 보내기 좋고, 알레르기 표시를 꼭 확인하세요.\n· 탁상 달력·다이어리(1~3만원대): 연말에 잘 어울리고, 회사 로고를 크게 넣지 않는 편이 세련돼 보입니다.\n· 핸드크림·립밤 세트(2~3만원대): 개인 담당자에게 보낼 때 무난합니다. 향은 약한 것으로 고르세요.",
        "title": "5만원 이하로 무난한 선물 유형",
        "image": {
          "src": "https://images.unsplash.com/photo-1616423492443-5322d910aedb?auto=format&fit=crop&w=1200&q=75",
          "alt": "선물 상자 위에 놓인 머그잔",
          "credit": "Aleksey Oryshchenko",
          "creditUrl": "https://unsplash.com/photos/4rtJXLWNEjM"
        }
      },
      {
        "id": "sec-3b",
        "content": "드립백은 디카페인이 섞인 구성이 무난합니다. 디폴트밸류 드립백 박스 세트(블렌드·디카페인 7종)는 1만원대입니다.",
        "links": [
          {
            "slug": "coupang-3-1",
            "label": "디폴트밸류 드립백 박스 세트 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsDFLNTmnc"
          }
        ]
      },
      {
        "id": "sec-3c",
        "content": "개별 포장 견과는 사무실에서 나눠 먹기 좋습니다. 나인플레이트 30포 하루견과 선물세트는 3만원대이고, 알레르기 표시는 상품 페이지에서 확인하세요.",
        "links": [
          {
            "slug": "coupang-3-2",
            "label": "나인플레이트 하루견과 선물세트 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsETk4JdsW"
          }
        ]
      },
      {
        "id": "sec-3d",
        "content": "탁상달력은 단가가 낮아 여러 곳에 돌리기 좋습니다. 모닝글로리 2027 스탠딩 캘린더(대)는 5천원대입니다.",
        "links": [
          {
            "slug": "coupang-3-3",
            "label": "모닝글로리 2027 스탠딩 캘린더 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsEUoGcz5F"
          }
        ]
      },
      {
        "id": "sec-4",
        "content": "· 백화점상품권처럼 현금성이 강한 금액상품권\n· 개인 취향을 타는 향수·의류\n· 주류(회사 방침이나 개인 사정으로 받지 못하는 경우가 있음)\n· 받는 사람 집 주소로 보내는 개인 배송(받는 쪽이 부담을 느끼기 쉬움)",
        "title": "피하면 좋은 선물"
      },
      {
        "id": "sec-5",
        "content": "거래처가 여러 곳이라면 등급을 나누기보다 같은 선물을 같은 금액으로 보내는 편이 뒷말이 적습니다. 총예산을 거래처 수로 나눈 뒤 배송비와 포장비를 먼저 빼고 선물 금액을 정하세요. 공공기관이 섞여 있다면 가장 엄격한 기준(일반 선물 5만원)에 맞춰 통일하면 관리가 쉽습니다. 영수증과 발송 목록은 정리해 두면 나중에 확인 요청이 왔을 때 도움이 됩니다.",
        "title": "여러 곳에 보낼 때 예산 짜는 법",
        "image": {
          "src": "https://images.unsplash.com/photo-1480717846107-87837abec1e9?auto=format&fit=crop&w=1200&q=75",
          "alt": "빨간 리본을 묶은 선물 상자",
          "credit": "Ben White",
          "creditUrl": "https://unsplash.com/photos/1ujXUwqLfO8"
        }
      },
      {
        "id": "sec-6",
        "content": "· \"올 한 해 보내주신 협조에 감사드립니다. 새해에도 잘 부탁드립니다.\"\n· \"바쁜 연말, 팀원분들과 차 한 잔 나누시라고 작은 마음 보냅니다.\"\n· \"2027년에도 좋은 파트너로 함께하겠습니다. 따뜻한 연말 보내세요.\"",
        "title": "함께 보내는 인사 한 줄 예시",
        "links": []
      }
    ],
    "faq": [
      {
        "q": "공무원 거래처에 3만원짜리 선물은 괜찮나요?",
        "a": "금액은 일반 선물 기준 5만원 안이지만, 직무관련성이 있는 담당자라면 원칙적으로 허용되지 않을 수 있습니다. 애매하면 보내지 않거나 국민권익위원회(☎110, 1398)에 확인하세요."
      },
      {
        "q": "연말에 과일·한과 같은 농수산물은 15만원까지 되나요?",
        "a": "안내상 농수산물·농수산가공품은 평상시 15만원이지만, 직무관련성 판단은 별개입니다. 또 받는 기관의 자체 기준이 더 엄격할 수 있으니 확인 후 보내세요."
      },
      {
        "q": "기프티콘으로 보내도 되나요?",
        "a": "물품 교환권 형태는 선물 범위에 포함될 수 있지만, 금액이 적힌 상품권은 선물 예외에서 제외됩니다. 공직자에게는 실물 선물이 더 안전합니다."
      }
    ],
    "products": []
  },
  {
    "id": "art-073",
    "slug": "year-end-party-prize-gift-by-budget",
    "relatedSlugs": [
      "office-secret-santa-gift-under-30k",
      "coworker-birthday-gift-50k",
      "company-chuseok-gift-guide"
    ],
    "title": "송년회 경품 추천 예산별 정리, 1등부터 참가상까지 등수별로 나누는 기준",
    "subtitle": "총예산을 먼저 나누면 경품 고르기가 반으로 줄어듭니다",
    "excerpt": "회사·동호회 송년회 경품을 예산별로 나누는 방법과 1등·2등·참가상에 어울리는 선물 유형, 피할 경품과 진행 팁을 정리했습니다.",
    "coverImage": "https://present.tipspedia.kr/img/xmas2026/year-end-party-prize-gift-by-budget.jpg",
    "publishedAt": "2026-12-14",
    "readTimeMinutes": 5,
    "viewCount": 0,
    "isFeatured": false,
    "isEditorPick": false,
    "postType": "guide",
    "author": {
      "name": "선물저널 에디터",
      "role": "선물저널 시즌 큐레이터"
    },
    "categories": {
      "relationship": "직장동료",
      "ageGroup": "전체",
      "budget": "전체",
      "occasion": "크리스마스"
    },
    "tags": [
      "송년회경품",
      "송년회선물",
      "연말경품추천",
      "회사송년회",
      "경품선물"
    ],
    "seo": {
      "metaTitle": "송년회 경품 추천 예산별, 등수별 구성 기준 | 선물저널",
      "metaDescription": "회사·동호회 송년회 경품을 예산별로 나누는 방법과 1등·2등·참가상에 어울리는 선물 유형, 피할 경품과 진행 팁을 정리했습니다.",
      "targetKeywords": [
        "송년회경품",
        "송년회선물",
        "연말경품추천",
        "회사송년회"
      ],
      "canonicalUrl": "https://present.tipspedia.kr/article/year-end-party-prize-gift-by-budget"
    },
    "bodySections": [
      {
        "id": "sec-0",
        "title": "한눈에 보기",
        "content": "송년회 경품은 금액보다 \"누가 받아도 쓸 수 있는가\"가 분위기를 좌우합니다. 회사 송년회든 동호회 모임이든, 총예산을 등수별로 먼저 나눈 다음 각 구간에 맞는 유형을 고르면 준비가 훨씬 수월합니다. 이 글에서는 예산 배분 방법과 등수별 경품 유형, 피하면 좋은 경품, 당일 진행 팁까지 정리했습니다.",
        "tipBox": {
          "title": "바로 고르고 싶다면",
          "description": "고민할 시간이 없다면 스파알 목 베개 마사지기부터 살펴보세요. 아래에 고르는 기준과 피할 선물을 정리했습니다."
        },
        "links": [
          {
            "slug": "coupang-pick",
            "label": "스파알 목 베개 마사지기 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jnXaR777zo"
          }
        ]
      },
      {
        "id": "sec-1",
        "content": "경품 예산은 보통 \"큰 상 몇 개 + 작은 상 여러 개\"로 나눕니다. 참석자 전원이 무언가를 받아 가게 하려면 참가상 몫을 먼저 떼어 두는 것이 좋습니다.\n· 1등(1개): 예산 비중(예시) 25~30%, 가격대 10만원대, 어울리는 유형 마사지기, 소형 가전\n· 2~3등(2~3개): 예산 비중(예시) 25~30%, 가격대 5~8만원대, 어울리는 유형 찜질기, 블루투스 스피커, 전기포트\n· 4~10등: 예산 비중(예시) 20~25%, 가격대 2~3만원대, 어울리는 유형 보드게임, 커피 세트, 머그 세트\n· 참가상(전원): 예산 비중(예시) 20% 안팎, 가격대 5천~1만원대, 어울리는 유형 핫팩, 간식, 핸드크림\n비중은 예시입니다. 인원이 많으면 참가상 비중을 늘리고, 소규모 모임이면 상위 경품에 집중해도 됩니다.",
        "title": "1단계: 총예산을 등수별로 나누세요",
        "image": {
          "src": "https://images.unsplash.com/photo-1758520144658-c87be518b87e?auto=format&fit=crop&w=1200&q=75",
          "alt": "사무실에서 파티 모자를 쓰고 송년회를 즐기는 직장인들",
          "credit": "Vitaly Gariev",
          "creditUrl": "https://unsplash.com/photos/Mgja3hOHoL8"
        }
      },
      {
        "id": "sec-2",
        "content": "1등은 행사의 하이라이트라서 받는 순간 모두가 부러워할 만한 물건이 좋습니다. 나이와 성별을 크게 타지 않는 목·어깨 마사지기는 사무직이 많은 회사 송년회에서 무난한 선택입니다.",
        "title": "1등 경품: \"갖고 싶었지만 안 사던 것\""
      },
      {
        "id": "sec-2b",
        "content": "스파알 포터블 목 베개 마사지기 PRO V2는 10만원대입니다.",
        "links": [
          {
            "slug": "coupang-2-1",
            "label": "스파알 목 베개 마사지기 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jnXaR777zo"
          }
        ]
      },
      {
        "id": "sec-3",
        "content": "2~3등은 1등보다 부담이 적으면서도 실용적인 물건이 좋습니다. 추운 계절이라 찜질기나 보온 용품은 받는 즉시 쓸 수 있습니다.",
        "title": "2~3등 경품: 겨울에 바로 쓰는 실용템",
        "image": {
          "src": "https://images.unsplash.com/photo-1703510623706-1f6d5079aa38?auto=format&fit=crop&w=1200&q=75",
          "alt": "크리스마스트리 옆 산타 옷을 입은 곰 인형",
          "credit": "Hoyoun Lee",
          "creditUrl": "https://unsplash.com/photos/Tjg7xNJp5W8"
        }
      },
      {
        "id": "sec-3b",
        "content": "한일의료기 원적외선 어깨찜질기 네오플렌은 7만원대입니다.",
        "links": [
          {
            "slug": "coupang-3-1",
            "label": "한일의료기 원적외선 어깨찜질기 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jnXcb2dGY8"
          }
        ]
      },
      {
        "id": "sec-3c",
        "content": "스피커는 조명을 겸하는 제품이 반응이 좋습니다. 브리츠 LED 무드등 블루투스 스피커는 3만원대입니다.",
        "links": [
          {
            "slug": "coupang-3-2",
            "label": "브리츠 LED 무드등 블루투스 스피커 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jsDJk7T2l2"
          }
        ]
      },
      {
        "id": "sec-4",
        "content": "중간 등수에는 여럿이 함께 즐길 수 있는 보드게임이나 커피·차 세트가 잘 맞습니다. 가족이 있는 직원은 집에 가져가 아이와 함께 쓰기도 좋습니다.",
        "title": "중간 등수와 참가상: 가볍고 나누기 좋은 것"
      },
      {
        "id": "sec-4b",
        "content": "코리아보드게임즈 할리갈리는 1만원대입니다.",
        "links": [
          {
            "slug": "coupang-4-1",
            "label": "할리갈리 쿠팡에서 가격 보기",
            "href": "https://link.coupang.com/a/jnW6YPDjuC"
          }
        ]
      },
      {
        "id": "sec-4c",
        "content": "참가상은 대량 구매가 쉬운 개별 포장 간식, 핫팩, 핸드크림 미니 세트가 좋습니다. 같은 물건을 인원수만큼 준비하면 포장과 배부도 간단합니다."
      },
      {
        "id": "sec-5",
        "content": "회사 송년회처럼 연령대가 넓다면 건강·생활 실용템 위주로, 20~30대 동호회라면 보드게임이나 캠핑 소품처럼 함께 즐기는 물건 위주로 고르세요. 가족 동반 행사라면 아이가 받아도 좋은 미술 세트나 보드게임을 중간 등수에 몇 개 섞어 두면 반응이 좋습니다. 참석자 중 채식이나 알레르기가 있는 사람이 있다면 간식 경품은 성분 표시를 확인해 두세요.",
        "title": "모임 성격에 따라 이렇게 조절하세요",
        "image": {
          "src": "https://images.unsplash.com/photo-1480717846107-87837abec1e9?auto=format&fit=crop&w=1200&q=75",
          "alt": "빨간 리본을 묶은 선물 상자",
          "credit": "Ben White",
          "creditUrl": "https://unsplash.com/photos/1ujXUwqLfO8"
        }
      },
      {
        "id": "sec-6",
        "content": "· 주류: 운전하는 사람, 술을 마시지 않는 사람에게는 쓸모가 없습니다.\n· 사이즈·색상을 타는 의류: 교환이 어려워 서랍행이 되기 쉽습니다.\n· 농담성 경품: 분위기용으로 넣었다가 받는 사람이 난처해질 수 있습니다.\n· 부피가 큰 가전: 대중교통으로 귀가하는 사람에게는 들고 가기 부담스럽습니다. 큰 경품은 교환권이나 택배 발송으로 대신하세요.",
        "title": "피하면 좋은 경품"
      },
      {
        "id": "sec-7",
        "content": "추첨 방식(번호표, 앱 추첨, 게임 순위)을 미리 정하고, 경품마다 번호를 붙여 두면 진행이 빨라집니다. 상위 경품은 상자째 두기보다 실물이나 사진을 보여 주면 분위기가 살아납니다. 회사 비용으로 경품을 마련한다면 경비 처리 방법과 영수증 보관 기준을 재무 담당자에게 미리 확인하세요.",
        "title": "당일 진행이 매끄러워지는 팁",
        "links": []
      }
    ],
    "faq": [
      {
        "q": "송년회 경품 1인당 예산은 얼마가 적당한가요?",
        "a": "정해진 기준은 없습니다. 총예산을 참석 인원으로 나눈 뒤, 참가상 몫을 먼저 떼고 남는 금액을 상위 경품에 배분하는 방식이 무난합니다."
      },
      {
        "q": "상품권과 실물 중 무엇이 좋을까요?",
        "a": "상품권은 실패가 없지만 현장 분위기는 실물 경품이 더 삽니다. 1등은 실물, 중간 등수는 교환권처럼 섞는 방법도 있습니다."
      },
      {
        "q": "경품을 미리 공개해야 하나요?",
        "a": "1등 경품 정도는 미리 알리면 참석률과 집중도가 올라가는 편입니다. 나머지는 현장에서 공개해도 충분합니다."
      }
    ],
    "products": []
  }
];

export const INITIAL_ARTICLES: Article[] = ARTICLE_DRAFTS.map(article => ({ ...article, products: article.products.map(resolveProduct).filter((product): product is NonNullable<typeof product> => product !== null) }));
