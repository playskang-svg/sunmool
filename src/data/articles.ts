import { Article } from '../types';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-001',
    slug: '30s-boyfriend-birthday-gift-50k',
    title: '30대 남자 애인 생일선물 5만원대 호불호 없는 실속템 BEST 4',
    subtitle: '과하지 않으면서 센스 넘치는 브랜드 아이템과 구매 가이드',
    excerpt: '30대 남성에게 5만원대 예산으로 선물할 때 가장 중요한 것은 "내 돈 주고 사긴 애매하지만 남이 사주면 매일 쓰는 프리미엄 일상템"입니다. 실제 남성 만족도 98%를 기록한 엄선작을 소개합니다.',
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
      budget: '5만원대',
      occasion: '생일',
    },
    tags: ['30대남자선물', '남친생일선물', '5만원대선물', '직장인남성', '스몰럭셔리'],
    seo: {
      metaTitle: '[2026 최신] 30대 남자 애인 생일선물 5만원대 실속 추천 BEST 4 | 선물저널',
      metaDescription: '30대 남자친구 생일선물 5만원대 고민 종결! 록시땅 쉐이빙 밤, 이솝 룸스프레이 등 실용성과 브랜드 가치를 모두 갖춘 인기 큐레이션.',
      targetKeywords: ['30대 남자 애인 생일선물 5만원대', '남친 생일선물 5만원', '30대 남자친구 선물'],
      canonicalUrl: 'https://present.tipspedia.kr/article/30s-boyfriend-birthday-gift-50k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '30대 남성이 진짜로 원하는 5만원대 선물의 조건',
        content: '30대는 이미 본인에게 필요한 취향의 옷이나 전자기기를 직접 구매하는 경제력이 갖춰진 시기입니다. 따라서 어설픈 잡화보다는 매일 출근하거나 샤워할 때 "선물해준 사람의 센스"를 떠올릴 수 있는 뷰티/그루밍, 데스크테리어 제품이 가장 높은 만족도를 보입니다.',
        quote: '"내 돈으로 5만원짜리 핸드워시나 쉐이빙 제품을 사기엔 망설여지지만, 선물로 받으면 매일 아침 기분 좋게 씁니다."',
        tipBox: {
          title: '에디터의 실패 없는 구매 팁',
          description: '의류나 신발은 사이즈와 취향 편차가 크므로 5만원대 선물로는 피하는 것이 좋습니다. 대신 고급스러운 향이나 피부 진정 효과가 검증된 브랜드 제품을 선택하세요.'
        }
      },
      {
        id: 'sec-2',
        title: '선물저널 추천 큐레이션 라인업',
        content: '아래 추천 상품들은 실구매 평점 4.8 이상, 재구매율이 높은 검증된 아이템들로만 구성되었습니다.',
      }
    ],
    products: [
      {
        id: 'prod-001',
        name: '록시땅 꺄데(Cade) 남성 쉐이빙 & 애프터쉐이브 밤 세트',
        brand: 'L\'OCCITANE (록시땅)',
        price: 54000,
        originalPrice: 62000,
        rating: 4.9,
        reviewCount: 2310,
        imageUrl: 'https://images.unsplash.com/photo-1608248597359-00539328a6f7?auto=format&fit=crop&w=600&q=80',
        summary: '면도 후 자극받은 피부를 진정시키는 우디한 향의 프리미엄 애프터쉐이브.',
        highlightTag: '만족도 1위',
        features: ['유기농 꺄데 우드 오일 함유', '끈적임 없는 빠른 흡수', '고급스러운 선물용 틴케이스 패키지'],
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-cade-shave', isPrimary: true },
          { platform: '네이버', url: 'https://shopping.naver.com/example-loccitane' },
          { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-loccitane' }
        ]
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-aesop-spray', isPrimary: true },
          { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-aesop' }
        ]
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-orbitkey', isPrimary: true },
          { platform: '네이버', url: 'https://shopping.naver.com/example-orbitkey' }
        ]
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-junggwanjang', isPrimary: true },
          { platform: '네이버', url: 'https://shopping.naver.com/example-redginseng' }
        ]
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-pulio-v3', isPrimary: true },
          { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-pulio' }
        ]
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
      metaDescription: '20대 동료, 입사 동기를 위한 3만원 이하 부담 없는 축하 선물 추천. 논픽션 핸드워시, 킨토 보온 텀블러 등 실용적인 오피스 아이템.',
      targetKeywords: ['20대 직장동료 입사선물 3만원 이하', '이직 축하선물', '직장동료 선물 추천'],
      canonicalUrl: 'https://present.tipspedia.kr/article/20s-colleague-career-gift-under-30k',
    },
    bodySections: [
      {
        id: 'sec-1',
        title: '동료 선물은 "오피스 데일리 퀄리티"를 높여주는 것이 핵심',
        content: '하루 8시간 이상 머무는 사무실 자리에서 매일 손이 가는 핸드크림이나 보온 머그는 마주칠 때마다 고마운 마음을 되새기게 해줍니다.',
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-nonfiction', isPrimary: true },
          { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-nonfiction' }
        ]
      },
      {
        id: 'prod-007',
        name: '킨토(KINTO) 투고 텀블러 360ml (화이트/카키)',
        brand: 'KINTO (킨토)',
        price: 29800,
        originalPrice: 34000,
        rating: 4.9,
        reviewCount: 4210,
        imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
        summary: '사무실 커피 머신 높이에 딱 맞는 감성 미니멀 텀블러. 뚜껑 세척이 가장 편리한 디자인.',
        highlightTag: '직장인 애정템',
        features: ['이중 진공 단열 보온/보냉 6시간', '부드러운 텍스처 파우더 코팅', '입술에 닿는 감촉이 뛰어난 마개'],
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-kinto', isPrimary: true },
          { platform: '네이버', url: 'https://shopping.naver.com/example-kinto' }
        ]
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-lexon-mina', isPrimary: true },
          { platform: '카카오선물하기', url: 'https://gift.kakao.com/example-lexon' }
        ]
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-osulloc', isPrimary: true },
          { platform: '네이버', url: 'https://shopping.naver.com/example-osulloc' }
        ]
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-medicube', isPrimary: true },
          { platform: '네이버', url: 'https://shopping.naver.com/example-medicube' }
        ]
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
        content: '실제 여행자와 선물 수령자 만족도 조사에서 상위를 차지한 검증된 여행 추천 아이템입니다.',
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
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-aesop-travel', isPrimary: true },
          { platform: '네이버', url: 'https://shopping.naver.com/example-aesop-travel' }
        ]
      },
      {
        id: 'prod-012',
        name: '트래블러스 초이스 프리미엄 모듈형 압축 여행 파우치 6종 세트',
        brand: 'Traveler\'s Choice',
        price: 38000,
        originalPrice: 48000,
        rating: 4.8,
        reviewCount: 4320,
        imageUrl: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=600&q=80',
        summary: '캐리어 내부를 2배 넓게 정리해주는 방수 립스탑 초경량 여행 필수 오거나이저.',
        highlightTag: '여행자 필수템',
        features: ['최대 60% 볼륨 압축 지퍼', '생활 방수 및 통기성 메쉬창', '용도별 6가지 사이즈 구성'],
        affiliateLinks: [
          { platform: '쿠팡', url: 'https://link.coupang.com/example-packing-cube', isPrimary: true }
        ]
      }
    ]
  }
];
