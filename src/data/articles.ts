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
    title: '60대 이상 부모님 추석 선물 10만원대 용돈 대신 드리는 건강 효도 선물',
    subtitle: '해마다 반복되는 명절 용돈 고민, 이번엔 건강까지 챙기는 선물로',
    excerpt: '60대 이상 부모님께는 봉투에 담는 용돈보다 매일 꺼내 드시는 건강식품 하나가 더 오래 기억에 남습니다. 추석 전 마지막 주문 타이밍까지 고려해 10만원대 효도 선물을 고르는 기준을 정리했습니다.',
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
    tags: ['추석선물', '부모님추석선물', '60대부모님선물', '명절용돈대신선물', '홍삼선물세트'],
    seo: {
      metaTitle: '60대 이상 부모님 추석 선물 10만원대 효도 선물 모음 | 선물저널',
      metaDescription: '추석이 코앞! 60대 이상 부모님께 용돈 대신 드리는 10만원대 건강 선물 추천. 매일 챙겨 드실 수 있는 효도 선물 고르는 법.',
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
    title: '수능 끝난 고3 자녀 선물 대학 합격 축하 체력보충 아이템 리스트',
    subtitle: '오랜 긴장이 풀리는 순간, 몸부터 챙겨주는 부모의 마음',
    excerpt: '2026년 11월 19일 수능이 끝나면 그동안 쌓인 긴장과 피로가 한꺼번에 몰려옵니다. 축하 인사와 함께 무너진 컨디션을 회복시켜 줄 수 있는 선물을 골라봤습니다.',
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
    tags: ['수능선물', '고3자녀선물', '수능끝난후선물', '대학합격축하선물', '수험생체력보충'],
    seo: {
      metaTitle: '수능 끝난 고3 자녀 선물 추천 대학 합격 축하템 | 선물저널',
      metaDescription: '2026년 11월 19일 수능이 끝난 직후, 지친 몸을 회복시켜줄 자녀 선물 추천. 체력 보충에 도움이 되는 축하 선물 고르는 기준을 정리했습니다.',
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
    products: []
  },
  {
    id: 'art-014',
    slug: 'office-secret-santa-gift-under-30k',
    relatedSlugs: ['20s-couple-christmas-gift-over-100k', 'niece-nephew-christmas-gift-guide'],
    title: '회사 시크릿산타 마니또 선물 3만원 이하 센스 있는 추천',
    subtitle: '누가 걸릴지 모르는 긴장감, 선물만큼은 실패 없이',
    excerpt: '연말 회사 시크릿산타나 마니또는 누구에게 걸려도 반응이 좋은 아이템을 고르는 것이 관건입니다. 3만원 이하로 준비할 수 있는 안전한 선택지를 모았습니다.',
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
    tags: ['시크릿산타선물', '회사마니또선물', '크리스마스선물3만원', '오피스크리스마스', '연말선물'],
    seo: {
      metaTitle: '회사 시크릿산타 마니또 선물 3만원 이하 추천 | 선물저널',
      metaDescription: '누가 걸려도 무난한 회사 시크릿산타·마니또 선물 3만원 이하 추천. 부담 없이 센스 있게 고르는 오피스 크리스마스 선물 기준.',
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
    products: []
  },
  {
    id: 'art-015',
    slug: '20s-couple-christmas-gift-over-100k',
    relatedSlugs: ['50s-couple-christmas-gift-over-100k', 'office-secret-santa-gift-under-30k'],
    title: '20대 커플 크리스마스 선물 10만원 이상 서로 만족하는 특별한 선택',
    subtitle: '1년에 한 번, 예산을 조금 더 써도 되는 날',
    excerpt: '크리스마스는 20대 커플에게 예산을 조금 더 써도 아깝지 않은 몇 안 되는 날입니다. 실용성과 감동을 동시에 잡을 수 있는 10만원 이상 선물을 소개합니다.',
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
    tags: ['크리스마스커플선물', '20대연인크리스마스', '크리스마스선물10만원대', '커플기념일선물', '블루투스스피커선물'],
    seo: {
      metaTitle: '20대 커플 크리스마스 선물 10만원 이상 추천 | 선물저널',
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
      }
    ],
    products: []
  },
  {
    id: 'art-017',
    slug: 'niece-nephew-christmas-gift-guide',
    relatedSlugs: ['office-secret-santa-gift-under-30k', 'elementary-kid-birthday-gift-guide'],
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
      }
    ],
    products: []
  },
  {
    id: 'art-022',
    slug: 'high-school-graduation-friend-gift-50k',
    relatedSlugs: ['post-suneung-child-gift', 'friend-promotion-independence-gift-50k'],
    title: '고등학교 졸업선물 5만원대 친구끼리 준비하기 좋은 센스 있는 선물',
    subtitle: '뿔뿔이 흩어지기 전, 마지막으로 남기는 선물',
    excerpt: '고등학교 졸업은 친구들과 매일 보던 일상이 끝나는 순간이기도 합니다. 각자의 새로운 시작을 응원하는 5만원대 졸업선물을 모았습니다.',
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
    tags: ['고등학교졸업선물', '친구졸업선물', '5만원대선물', '졸업축하선물', '기숙사인테리어선물'],
    seo: {
      metaTitle: '고등학교 졸업선물 5만원대 추천 | 선물저널',
      metaDescription: '고등학교 졸업을 함께 축하하는 친구 선물 5만원대 추천. 새로운 시작을 응원하는 인테리어·리빙 아이템 고르는 기준.',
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
    products: []
  },
  {
    id: 'art-023',
    slug: 'friend-promotion-independence-gift-50k',
    relatedSlugs: ['high-school-graduation-friend-gift-50k', 'coworker-birthday-gift-50k'],
    title: '친구 승진·독립 축하선물 5만원대 부담 없이 진심 전하는 아이템',
    subtitle: '가족만큼 가까운 친구의 새로운 시작을 응원할 때',
    excerpt: '친구의 승진이나 독립 소식은 진심으로 축하하고 싶지만, 얼마나 써야 할지 애매합니다. 부담 없이 진심을 전할 수 있는 5만원대 축하 선물을 정리했습니다.',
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
    tags: ['친구승진축하선물', '독립축하선물', '5만원대선물', '이직축하선물', '룸스프레이선물'],
    seo: {
      metaTitle: '친구 승진·독립 축하선물 5만원대 추천 | 선물저널',
      metaDescription: '친구의 승진, 독립을 진심으로 축하하는 5만원대 선물 추천. 부담 없이 센스 있게 마음을 전하는 선물 고르는 기준.',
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
    title: '칠순잔치 답례품, 부모님 세대가 좋아하는 스타일은 따로 있습니다',
    subtitle: '20~30대 취향이 아닌, 참석하신 어르신들 기준으로 고르는 법',
    excerpt: '칠순잔치 답례품은 주최자가 아니라 참석하는 어르신들의 취향을 기준으로 골라야 만족도가 높습니다.',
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
    tags: ['칠순잔치답례품', '고희답례품', '답례품추천'],
    seo: {
      metaTitle: '칠순잔치 답례품, 부모님 세대가 좋아하는 스타일은 따로 있습니다 | 선물저널',
      metaDescription: '칠순잔치 답례품 고르는 기준, 어르신 세대가 실제로 선호하는 품목과 피해야 할 것을 정리했습니다.',
      targetKeywords: ['칠순잔치답례품', '고희답례품'],
      canonicalUrl: 'https://present.tipspedia.kr/article/70th-birthday-favor-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '참석자 연령대를 기준으로 고른다',
        content: '칠순잔치 답례품은 주인공보다 오히려 함께 참석하는 어르신 하객들의 연령대를 기준으로 고르는 것이 자연스럽습니다. 지나치게 트렌디하거나 젊은 취향의 포장보다는 정갈하고 무난한 스타일이 두루 만족도가 높습니다.',
      },
      {
        id: 'sec-2',
        title: '실용성이 높은 품목이 꾸준히 선호된다',
        content: '전통차, 견과류, 홍삼류 등 건강을 챙기는 품목이나 생활에 바로 쓰이는 실용적인 답례품이 오랫동안 무난하게 선호되어 왔습니다. 화려한 디자인보다 내용물의 품질과 실용성을 우선하는 것이 좋습니다.',
      },
      {
        id: 'sec-3',
        title: '포장 크기와 무게도 고려하세요',
        content: '어르신 하객들은 답례품을 들고 이동해야 하는 경우가 많습니다. 지나치게 크거나 무거운 포장보다는 손으로 편하게 들 수 있는 크기와 무게로 준비하는 것이 배려가 됩니다.',
      },
    ],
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
    title: '어린이집 명절선물, 선생님께 얼마나 언제 보내야 할까요',
    subtitle: '금액 기준과 원 규정 확인부터, 적절한 전달 시점까지 정리했습니다',
    excerpt: '어린이집 명절선물은 금액과 시점을 잘못 정하면 오히려 부담을 드릴 수 있습니다. 확인해야 할 것들을 순서대로 정리했습니다.',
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
    tags: ['어린이집명절선물', '추석어린이집선물', '어린이집추석선물세트'],
    seo: {
      metaTitle: '어린이집 명절선물, 선생님께 얼마나 언제 보내야 할까요 | 선물저널',
      metaDescription: '어린이집 명절선물 금액 기준, 원 규정 확인 방법, 적절한 전달 시점을 정리했습니다.',
      targetKeywords: ['어린이집명절선물', '추석어린이집선물', '어린이집추석선물세트'],
      canonicalUrl: 'https://present.tipspedia.kr/article/daycare-chuseok-gift-guide',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '원에 먼저 확인해야 할 것 — 선물을 받아도 되는지',
        content: '국공립 어린이집은 청탁금지법 적용 대상이라 선생님이 학부모에게 선물을 받는 것 자체가 제한될 수 있습니다. 사립 어린이집도 원 자체 규정으로 선물을 사양하는 경우가 있으니, 준비하기 전에 원 안내문이나 가정통신문을 먼저 확인하는 것이 순서입니다.',
        tipBox: {
          title: '규정을 모르겠다면 직접 확인하는 것이 안전합니다',
          description: '애매하다면 원에 직접 문의하거나, 선물 대신 아이 편으로 짧은 감사 카드만 전달하는 방법도 있습니다. 선생님을 곤란하게 만들지 않는 것이 가장 중요합니다.',
        },
      },
      {
        id: 'sec-2',
        title: '선물이 가능하다면, 금액과 종류',
        content: '금액에 부담을 느끼지 않으실 정도의 실용적인 선물(핸드크림, 티세트, 간단한 다과 등)이 무난하게 받아들여지는 편입니다. 너무 고가의 선물은 오히려 선생님을 부담스럽게 만들 수 있어요.',
      },
      {
        id: 'sec-3',
        title: '전달 시점은 명절 며칠 전이 좋습니다',
        content: '명절 당일이나 직전은 원도 바쁘고 선생님도 정신이 없을 수 있어요. 명절 연휴가 시작되기 며칠 전, 여유 있는 날에 전달하는 것이 서로에게 편합니다.',
      },
    ],
    faq: [
      {
        q: '국공립 어린이집 선생님께는 아예 선물을 드리면 안 되나요?',
        a: '청탁금지법상 담임 선생님은 원칙적으로 금품 등을 받을 수 없습니다. 다만 원활한 교육활동을 위한 통상적인 범위의 선물은 예외로 인정되는 경우가 있으니, 정확한 기준은 원에 직접 확인하는 것이 가장 안전합니다.',
      },
    ],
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
  }
];

export const INITIAL_ARTICLES: Article[] = ARTICLE_DRAFTS.map(article => ({ ...article, products: article.products.map(resolveProduct).filter((product): product is NonNullable<typeof product> => product !== null) }));
