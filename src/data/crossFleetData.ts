export interface CrossFleetApplianceItem {
  id: string;
  title: string;
  subtitle: string;
  giftContext: string; // 예: "신혼부부 집들이 선물 No.1", "부모님 효도 가전"
  targetRecipient: string; // "신혼부부 / 1인가구 / 부모님"
  priceRange: string;
  thumbnail: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  keyPoints: { title: string; desc: string }[];
  expertTip: string;
  sourceUrl: string;
  sourceName: string; // "가전비교연구소 (gajun.kr)"
  tags: string[];
}

export interface CrossFleetHealthItem {
  id: string;
  title: string;
  subtitle: string;
  giftContext: string; // 예: "부모님 명절 건강선물", "직장인 피로회복 선물"
  targetRecipient: string;
  targetDemographics: string[];
  thumbnail: string;
  readTime: string;
  publishedDate: string;
  author: string;
  summary: string;
  keyTakeaways: string[];
  intakeGuide: string;
  sourceUrl: string;
  sourceName: string; // "뉴트리핏 (nutrifit.kr)"
  tags: string[];
}

// 1. 생활가전 큐레이션 (gajun.kr 연동 & 선물 관점 리폼)
export const APPLIANCE_GIFT_ITEMS: CrossFleetApplianceItem[] = [
  {
    id: 'gajun-robot-vacuum',
    title: '로봇청소기 완벽 선택 가이드: 온수세척과 센서 비교',
    subtitle: '가사 노동을 획기적으로 줄여주는 신혼부부·부모님 최고의 가전 선물',
    giftContext: '신혼부부 집들이 선물 1위 / 부모님 안심 효도 가전',
    targetRecipient: '신혼부부 · 부모님 · 맞벌이 가구',
    priceRange: '50만원대 ~ 150만원대',
    thumbnail: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=800&auto=format&fit=crop&q=80',
    readTime: '4분',
    publishedAt: '2026.08.11',
    summary: '단순 먼지 흡입을 넘어 물걸레 온수 세척, 열풍 건조, 직배수까지 진화한 로봇청소기 시장에서 선물용으로 가장 만족도가 높은 핵심 체크포인트를 정리했습니다.',
    keyPoints: [
      { title: '물걸레 자동 열풍 건조', desc: '걸레 쉰내와 곰팡이 번식을 완벽히 방지하는 45℃ 이상 열풍 건조 필수 탑재' },
      { title: '장애물 회피 센서', desc: 'dToF/LDS 센서와 3D 구조광 카메라로 양말, 전선까지 정밀하게 회피' },
      { title: '엉킴 방지 롤러', desc: '머리카락이나 반려동물 털이 엉키지 않는 듀얼 실리콘 브러시 확인' }
    ],
    expertTip: '가전연구소 팁: 연세가 있으신 부모님 댁에는 물통 교체가 필요 없는 직배수 키트 설치 지원 모델이나 조작이 간편한 원터치 모델을 추천합니다.',
    sourceUrl: 'https://gajun.kr',
    sourceName: '가전비교연구소 (gajun.kr)',
    tags: ['로봇청소기', '집들이선물', '신혼가전', '효도가전', 'gajun.kr']
  },
  {
    id: 'gajun-food-disposer',
    title: '음식물처리기 방식 비교: 건조분쇄 vs 미생물 발효',
    subtitle: '여름철 날파리와 악취 스트레스 해방, 주부 만족도 98% 선물',
    giftContext: '결혼 선물 / 부모님 가사부담 경감 선물',
    targetRecipient: '신혼부부 · 4050 부모님 · 아파트 거주자',
    priceRange: '40만원대 ~ 80만원대',
    thumbnail: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80',
    readTime: '3분',
    publishedAt: '2026.06.18',
    summary: '싱크대 하부 설치형(불법 논란) 대신 합법적이고 냄새 없는 스탠드형 건조분쇄와 미생물 처리기의 장단점을 비교하여 선물하기 좋은 제품을 안내합니다.',
    keyPoints: [
      { title: '고온 건조분쇄 방식', desc: '고온으로 바짝 말려 가루로 분쇄하여 부피 90% 이상 감소 및 냄새 원천 차단' },
      { title: '저소음 설계', desc: '밤에도 안심하고 돌릴 수 있는 25dB 이하 저소음 여부 확인' },
      { title: '필터 유지비', desc: '활성탄 탈취 필터 수명과 교체 비용(연 4~6만원) 고려' }
    ],
    expertTip: '가전연구소 팁: 맵고 짠 한국 음식물 특성상 관리가 까다로운 미생물형보다는 바삭하게 분쇄되는 고온 건조분쇄형(미닉스, 스마트카라 등)이 선물용으로 실패가 없습니다.',
    sourceUrl: 'https://gajun.kr',
    sourceName: '가전비교연구소 (gajun.kr)',
    tags: ['음식물처리기', '주방가전', '신혼부부선물', '결혼선물', 'gajun.kr']
  },
  {
    id: 'gajun-dish-washer',
    title: '식기세척기 6인용 vs 12인용 용량별 선택 기준',
    subtitle: '삶의 질을 높여주는 3대 이모님 가전, 가족 규모별 맞춤 추천',
    giftContext: '이사 선물 / 신혼가전 / 부모님 기념일 선물',
    targetRecipient: '2인 신혼부부 · 4인 가구 · 부모님',
    priceRange: '40만원대 ~ 120만원대',
    thumbnail: 'https://images.unsplash.com/photo-1585837575652-267c041d77d4?w=800&auto=format&fit=crop&q=80',
    readTime: '4분',
    publishedAt: '2026.07.25',
    summary: '손설거지보다 물과 에너지를 덜 쓰는 고온 살균 식기세척기. 주방 타공 여부와 가구 구성원 수에 맞춘 최적의 선물 모델을 소개합니다.',
    keyPoints: [
      { title: '카운터탑 6인용', desc: '싱크대 위에 올려두는 무타공/간이설치형으로 1~2인 가구 및 전세집 추천' },
      { title: '빌트인/프리스탠딩 12~14인용', desc: '냄비와 프라이팬까지 한 번에 세척하는 3~4인 이상 표준 패밀리형' },
      { title: '자동 문열림 건조', desc: '세척 후 자동으로 문이 열려 내부 물때와 냄새를 방지하는 필수 기능' }
    ],
    expertTip: '가전연구소 팁: 설치 환경(전세 여부, 싱크대 공간)을 먼저 체크하세요. 제약이 있다면 무설치 6인용 카운터탑 모델이 안전한 선물입니다.',
    sourceUrl: 'https://gajun.kr',
    sourceName: '가전비교연구소 (gajun.kr)',
    tags: ['식기세척기', '주방가전', '이사선물', '신혼가전', 'gajun.kr']
  },
  {
    id: 'gajun-cordless-vacuum',
    title: '무선청소기 흡입력(AW)과 배터리 수명 체크포인트',
    subtitle: '가볍고 강력한 손목 편한 데일리 청소기 선물 큐레이션',
    giftContext: '1인가구 독립선물 / 부모님 가벼운 서브청소기',
    targetRecipient: '독립 자취생 · 어르신 부모님',
    priceRange: '15만원대 ~ 60만원대',
    thumbnail: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&auto=format&fit=crop&q=80',
    readTime: '3분',
    publishedAt: '2026.05.10',
    summary: '2kg 미만 초경량 본체 무게와 200AW 이상 강력한 흡입력을 갖춰 손목 부담 없이 매일 쓸 수 있는 실속형 무선청소기 가이드입니다.',
    keyPoints: [
      { title: '본체 무게 1.5kg 이하', desc: '어르신이나 1인가구가 한 손으로 들어도 손목에 무리가 없는 인체공학 무게' },
      { title: '교체형 리튬이온 배터리', desc: '배터리 탈착식으로 수명 연장 및 여분 배터리 활용 가능' },
      { title: 'LED 헤드 라이트', desc: '침대 밑, 가구 틈새 먼지까지 환하게 비추는 그린 LED 탑재 모델' }
    ],
    expertTip: '가전연구소 팁: 자취생 선물로는 10~20만원대 가성비 샤오미/드리미/디베아를, 부모님 선물로는 가볍고 AS가 확실한 대기업/다이슨 초경량 라인을 권장합니다.',
    sourceUrl: 'https://gajun.kr',
    sourceName: '가전비교연구소 (gajun.kr)',
    tags: ['무선청소기', '자취선물', '독립선물', '효도가전', 'gajun.kr']
  }
];

// 2. 건강식품 큐레이션 (nutrifit.kr 연동 & 선물 관점 리폼)
export const HEALTH_GIFT_ITEMS: CrossFleetHealthItem[] = [
  {
    id: 'nutrifit-elderly-sarcopenia',
    title: '노년기 근감소증 예방과 류신 임계치(Leucine) 과학',
    subtitle: '60대 이상 부모님의 걷는 힘과 활력을 채워주는 프리미엄 영양 선물',
    giftContext: '추석·설 명절 부모님 선물 / 60대 생신 효도선물',
    targetRecipient: '5060 부모님 · 노년기 어르신',
    targetDemographics: ['60대+ 노년기', '50대 중년'],
    thumbnail: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&auto=format&fit=crop&q=80',
    readTime: '6분',
    publishedDate: '2025-02-14',
    author: 'Dr. Eric Madrid, MD (가정의학과 전문의)',
    summary: '60세 이후 매년 감소하는 근육량을 지키기 위한 과학적 단백질 보충 가이드. 소화 부담 없는 순수 L-류신 및 WPI 분리유청단백질 선택법.',
    keyTakeaways: [
      '노화로 인한 동화작용 저항성을 극복하려면 식사당 3g 이상의 류신 농도 도달 필수',
      '소화력이 약한 어르신을 위해 유당을 제거한 락토프리 WPI 또는 식물성 단백질 복합 구성 추천',
      '가벼운 산책 후 비타민 D3와 함께 섭취 시 근력 개선 시너지 효과'
    ],
    intakeGuide: '아침 식사 후 또는 산책 직후 미온수에 타서 매일 1회 섭취',
    sourceUrl: 'https://nutrifit.kr',
    sourceName: '뉴트리핏 (nutrifit.kr)',
    tags: ['근감소증', '단백질보충제', '류신', '부모님건강선물', 'nutrifit.kr']
  },
  {
    id: 'nutrifit-eye-bluelight',
    title: '스마트폰 블루라이트와 눈 피로: 루테인·지아잔틴 & 아스타잔틴',
    subtitle: '하루 종일 모니터와 폰을 보는 직장인·수험생을 위한 눈 피로 솔루션',
    giftContext: '직장동료 응원선물 / 수험생·자녀 합격선물',
    targetRecipient: '2030 직장인 · 10대 수험생 · 전자기기 다사용자',
    targetDemographics: ['2030 청년', '4050 직장인', '수험생/학생'],
    thumbnail: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80',
    readTime: '5분',
    publishedDate: '2025-01-20',
    author: 'Dr. Patricia Higgins, MD',
    summary: '황반 중심부를 보호하는 루테인·지아잔틴 5:1 비율과 눈 모양체 근육 피로를 풀어주는 비타민C 6000배의 아스타잔틴 복합 성분 가이드입니다.',
    keyTakeaways: [
      '루테인(망막 주변)과 지아잔틴(황반 중심)의 5:1 인체 체내 황금 비율 충족 여부 확인',
      '눈 뻑뻑함과 피로 완화를 위한 헤마토코쿠스 추출 아스타잔틴 복합 포뮬러 필수',
      '지용성 영양소이므로 기름기 있는 식사 직후 복용 시 흡수율 3배 증가'
    ],
    intakeGuide: '점심 또는 저녁 식사 직후 1캡슐 복용 (지용성)',
    sourceUrl: 'https://nutrifit.kr',
    sourceName: '뉴트리핏 (nutrifit.kr)',
    tags: ['루테인', '지아잔틴', '아스타잔틴', '눈건강선물', '직장인선물', 'nutrifit.kr']
  },
  {
    id: 'nutrifit-rtg-omega3',
    title: '흡수율 높은 rTG 오메가-3와 혈행·기억력 개선 가이드',
    subtitle: '혈관 건강과 두뇌 회전을 동시에 챙기는 온 가족 필수 기초 영양 선물',
    giftContext: '부모님 생신선물 / 명절 효도선물 / 직장인 건강선물',
    targetRecipient: '전 연령 · 4050 중장년 · 혈관 건강 필요자',
    targetDemographics: ['4050 중년', '60대+ 노년기', '직장인'],
    thumbnail: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?w=800&auto=format&fit=crop&q=80',
    readTime: '5분',
    publishedDate: '2025-03-02',
    author: 'Dr. Sarah Hallberg, MD',
    summary: '체내 흡수율이 가장 높은 3세대 rTG 형태의 EPA+DHA 순도 80% 이상 오메가3 고르는 법과 중금속 걱정 없는 소형 어종 추출 기준을 정리했습니다.',
    keyTakeaways: [
      '자연계 지방산 구조와 유사한 rTG형으로 생체 이용률 및 흡수 속도 극대화',
      '멸치·정어리 등 먹이사슬 최하단 소형 어종 원료로 미세플라스틱 및 중금속 안전성 확보',
      '개별 PTP 포장으로 공기 노출에 의한 산패 방지'
    ],
    intakeGuide: '식사 중 또는 식사 직후 충분한 물과 함께 1일 1회 복용',
    sourceUrl: 'https://nutrifit.kr',
    sourceName: '뉴트리핏 (nutrifit.kr)',
    tags: ['rTG오메가3', '혈행건강', '부모님영양제', '명절선물', 'nutrifit.kr']
  },
  {
    id: 'nutrifit-probiotics-gut',
    title: '장 건강과 면역력을 위한 4세대 프리미엄 프로바이오틱스 유산균',
    subtitle: '소화 불량과 더부룩함을 달고 사는 현대인을 위한 장 케어 선물',
    giftContext: '친구 생일선물 / 가족 명절선물 / 자취생 영양선물',
    targetRecipient: '2030 자취생 · 직장인 · 온 가족',
    targetDemographics: ['전 연령', '2030 청년', '장 건강 민감층'],
    thumbnail: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=800&auto=format&fit=crop&q=80',
    readTime: '4분',
    publishedDate: '2025-02-28',
    author: 'Dr. Michael Greger, MD',
    summary: '위산과 담즙산을 통과해 장까지 살아서 도달하는 장용성 코팅 기술과 보장균수 100억 CFU 기준의 안심 유산균 선택 가이드입니다.',
    keyTakeaways: [
      '유익균의 먹이가 되는 프리바이오틱스가 함께 배합된 신바이오틱스(Synbiotics) 구성',
      '위산에 녹지 않고 장에서 녹는 특수 장용성 식물성 캡슐 적용 확인',
      '상온 보관 가능한 특허 안정화 공법 여부 체크'
    ],
    intakeGuide: '아침 기상 직후 미온수 한 컵과 함께 공복에 섭취',
    sourceUrl: 'https://nutrifit.kr',
    sourceName: '뉴트리핏 (nutrifit.kr)',
    tags: ['유산균', '프로바이오틱스', '면역력', '장건강', 'nutrifit.kr']
  }
];
