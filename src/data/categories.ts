import { RelationshipCategory, AgeGroupCategory, BudgetCategory, OccasionCategory } from '../types';

export interface CategoryItem<T> {
  id: string;
  name: T;
  shortDesc: string;
  popularKeywords: string[];
}

export const RELATIONSHIP_OPTIONS: CategoryItem<RelationshipCategory>[] = [
  { id: 'rel-lover', name: '연인', shortDesc: '남자친구·여자친구를 위한 로맨틱 & 취향 저격 선물', popularKeywords: ['남친 생일선물', '여친 기념일선물', '100일 선물'] },
  { id: 'rel-spouse', name: '배우자', shortDesc: '남편·아내를 위한 감동과 실용성을 겸비한 선물', popularKeywords: ['결혼기념일 선물', '와이프 생일선물', '남편 승진선물'] },
  { id: 'rel-parents', name: '부모님', shortDesc: '어머니·아버지께 전하는 건강과 감사의 효도 선물', popularKeywords: ['어버이날 선물', '환갑 선물', '부모님 명절선물'] },
  { id: 'rel-children', name: '자녀', shortDesc: '아이들의 성장과 취향을 고려한 맞춤형 선물', popularKeywords: ['입학 선물', '생일 선물', '어린이날'] },
  { id: 'rel-friend', name: '친구', shortDesc: '부담 없이 위트와 트렌드를 담은 우정 선물', popularKeywords: ['친구 생일선물', '자취생 선물', '우정 아이템'] },
  { id: 'rel-colleague', name: '직장동료', shortDesc: '오피스 라이프를 밝혀주는 센스 있는 축하 선물', popularKeywords: ['입사 축하선물', '이직 선물', '승진 축하'] },
  { id: 'rel-teacher', name: '선생님', shortDesc: '청탁금지법 걱정 없는 정갈하고 품격 있는 감사 선물', popularKeywords: ['스승의날 선물', '교수님 감사선물', '답례품'] },
];

export const AGE_GROUP_OPTIONS: CategoryItem<AgeGroupCategory>[] = [
  { id: 'age-10s', name: '10대', shortDesc: 'Z세대의 감성과 유행을 반영한 트렌디한 아이템', popularKeywords: ['10대 생일선물', '고등학생 선물', '졸업 선물'] },
  { id: 'age-20s', name: '20대', shortDesc: '취향이 확실하고 실용성을 중시하는 세대별 픽', popularKeywords: ['20대 취업선물', '20대 여친선물', '대학생 선물'] },
  { id: 'age-30s', name: '30대', shortDesc: '품격과 라이프스타일 만족도가 높은 프리미엄 큐레이션', popularKeywords: ['30대 남친 생일선물', '30대 집들이선물', '스몰럭셔리'] },
  { id: 'age-40s', name: '40대', shortDesc: '일상의 격을 높여주는 고급스럽고 실용적인 선물', popularKeywords: ['40대 여성선물', '40대 남성선물', '건강식품'] },
  { id: 'age-50s', name: '50대', shortDesc: '휴식, 건강, 편안함을 전하는 진심 어린 효도 기프트', popularKeywords: ['50대 엄마선물', '50대 아빠선물', '명절선물세트'] },
  { id: 'age-60s', name: '60대 이상', shortDesc: '오랜 시간 사랑받는 명품 헤리티지와 건강 중심 추천', popularKeywords: ['칠순 선물', '건강가전', '프리미엄 한우/홍삼'] },
];

export const BUDGET_OPTIONS: CategoryItem<BudgetCategory>[] = [
  { id: 'budget-under30k', name: '3만원 이하', shortDesc: '주는 사람도 받는 사람도 부담 없는 가성비 센스템', popularKeywords: ['3만원대 선물', '부담없는 선물', '가성비 선물'] },
  { id: 'budget-50k', name: '5만원대', shortDesc: '가장 선호도가 높은 스탠다드 & 스몰 럭셔리 라인', popularKeywords: ['5만원대 선물 추천', '카카오선물하기 5만원', '핸드크림/디퓨저'] },
  { id: 'budget-100k', name: '10만원대', shortDesc: '특별한 날 소중한 이에게 건네는 품격 있는 선물', popularKeywords: ['10만원대 선물', '백화점 브랜드', '니치 향수'] },
  { id: 'budget-over100k', name: '10만원 이상', shortDesc: '잊지 못할 추억을 만드는 하이엔드 프리미엄 셀렉션', popularKeywords: ['명품 선물', '프리미엄 가전', '호텔 바우처'] },
];

export const OCCASION_OPTIONS: CategoryItem<OccasionCategory>[] = [
  { id: 'occ-bday', name: '생일', shortDesc: '한 해 중 가장 특별한 날을 축하하는 셀레브레이션', popularKeywords: ['생일선물 추천', '센스있는 생일선물'] },
  { id: 'occ-anniv', name: '기념일', shortDesc: '함께한 시간과 추억을 기념하는 로맨틱한 셀렉션', popularKeywords: ['1주년 선물', '결혼기념일', '발렌타인데이'] },
  { id: 'occ-holiday', name: '명절', shortDesc: '설날·추석 온 가족의 마음을 풍요롭게 채우는 선물', popularKeywords: ['명절선물세트', '추석선물', '설날선물'] },
  { id: 'occ-grad', name: '입학·졸업', shortDesc: '새로운 시작을 응원하는 설렘 가득한 축하 선물', popularKeywords: ['입학 축하선물', '졸업식 선물', '취업선물'] },
  { id: 'occ-career', name: '승진·이직', shortDesc: '더 높은 곳으로의 도약을 축하하는 비즈니스 기프트', popularKeywords: ['승진선물', '이직 축하선물', '만년필/명함지갑'] },
  { id: 'occ-house', name: '집들이', shortDesc: '새로운 보금자리의 감성을 채워주는 인테리어 & 리빙템', popularKeywords: ['집들이선물 베스트', '신혼부부 집들이', '디퓨저/식기'] },
  { id: 'occ-favor', name: '답례품', shortDesc: '결혼식·돌잔치·칠순·조문까지, 와 주신 분께 드리는 감사 선물', popularKeywords: ['웨딩답례품', '칠순답례품', '조의답례품'] },
  { id: 'occ-teacher', name: '스승의날', shortDesc: '스승과 멘토에게 전하는 정중한 감사의 인사', popularKeywords: ['스승의날 카네이션', '선생님 감사선물'] },
  { id: 'occ-xmas', name: '크리스마스', shortDesc: '연말연시 따뜻한 온기를 나누는 홀리데이 기프트', popularKeywords: ['크리스마스 선물', '연말 파티 선물'] },
];

// Helper to generate dynamic SEO title from combination
export function generateCombinationSeo(
  rel?: RelationshipCategory,
  age?: AgeGroupCategory,
  budget?: BudgetCategory,
  occ?: OccasionCategory
) {
  const parts: string[] = [];
  if (age && age !== '전체') parts.push(age);
  if (rel && rel !== '전체') parts.push(rel);
  if (occ && occ !== '전체') parts.push(`${occ}선물`);
  else parts.push('선물 추천');
  if (budget && budget !== '전체') parts.push(budget);

  const keywordPhrase = parts.join(' ');
  const metaTitle = `[2026 최신] ${keywordPhrase} 센스 있는 추천 BEST | 선물저널`;
  const metaDescription = `${keywordPhrase} 고민 끝! 선물저널 에디터가 직접 선정한 실패 없는 인기 아이템 리스트와 쇼핑 팁. 가격대별 비교와 실제 구매자 만족도 분석을 확인하세요.`;
  const canonicalUrl = `https://present.tipspedia.kr/explore?rel=${encodeURIComponent(rel || '')}&age=${encodeURIComponent(age || '')}&budget=${encodeURIComponent(budget || '')}&occ=${encodeURIComponent(occ || '')}`;

  return {
    keywordPhrase,
    metaTitle,
    metaDescription,
    canonicalUrl,
    keywords: [keywordPhrase, '선물 추천', '선물저널', '팁스피디아', rel, age, budget, occ].filter(Boolean) as string[],
  };
}
