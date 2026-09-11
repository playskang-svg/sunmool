import { RelationshipCategory, AgeGroupCategory, BudgetCategory, OccasionCategory } from '../types';

export interface PresetCombination {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  searchPhrase: string;
  query: {
    relationship: RelationshipCategory;
    ageGroup: AgeGroupCategory;
    budget: BudgetCategory;
    occasion: OccasionCategory;
  };
  articleSlug?: string;
  searchVolumeHint: string;
  clickCount: number;
}

export const POPULAR_COMBINATIONS: PresetCombination[] = [
  {
    id: 'combo-1',
    badge: '검색량 1위',
    title: '30대 남자 애인 생일선물 5만원대',
    subtitle: '호불호 없는 그루밍 & 데스크테리어 실속 큐레이션',
    searchPhrase: '30대 남자 애인 생일선물 5만원대',
    query: {
      relationship: '연인',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '생일',
    },
    articleSlug: '30s-boyfriend-birthday-gift-50k',
    searchVolumeHint: '월간 검색 48,000+',
    clickCount: 14280,
  },
  {
    id: 'combo-2',
    badge: '효도 베스트',
    title: '50대 부모님 명절선물 10만원 이상',
    subtitle: '건강과 자부심을 동시에 챙기는 프리미엄 명절 셀렉션',
    searchPhrase: '50대 부모님 명절선물 10만원 이상',
    query: {
      relationship: '부모님',
      ageGroup: '50대',
      budget: '10만원 이상',
      occasion: '명절',
    },
    articleSlug: '50s-parents-holiday-gift-over-100k',
    searchVolumeHint: '명절 시즌 급상승',
    clickCount: 22890,
  },
  {
    id: 'combo-3',
    badge: '오피스 꿀팁',
    title: '20대 직장동료 입사·이직 축하선물 3만원 이하',
    subtitle: '부담 없이 센스 돋보이는 웰컴 오피스 아이템',
    searchPhrase: '20대 직장동료 입사선물 3만원 이하',
    query: {
      relationship: '직장동료',
      ageGroup: '20대',
      budget: '3만원 이하',
      occasion: '승진·이직',
    },
    articleSlug: '20s-colleague-career-gift-under-30k',
    searchVolumeHint: '월간 검색 21,000+',
    clickCount: 9850,
  },
  {
    id: 'combo-4',
    badge: '감성 리빙',
    title: '신혼부부 집들이 선물 5만원대',
    subtitle: '인테리어 무드를 완성하는 감성 조명 & 테이블웨어',
    searchPhrase: '신혼부부 집들이선물 5만원대',
    query: {
      relationship: '친구',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '집들이',
    },
    articleSlug: 'newlywed-housewarming-gifts-50k-100k',
    searchVolumeHint: '월간 검색 32,000+',
    clickCount: 16700,
  },
  {
    id: 'combo-5',
    badge: '감사 에티켓',
    title: '선생님 스승의 날 감사선물 3만원 이하',
    subtitle: '김영란법 안심 프리미엄 블렌디드 티 세트 & 핸드케어',
    searchPhrase: '선생님 스승의날 선물 3만원 이하',
    query: {
      relationship: '선생님',
      ageGroup: '40대',
      budget: '3만원 이하',
      occasion: '스승의날',
    },
    articleSlug: 'teachers-day-gratitude-tea-set-under-30k',
    searchVolumeHint: '시즌 인기 1위',
    clickCount: 11200,
  },
  {
    id: 'combo-6',
    badge: '로맨스',
    title: '40대 배우자 결혼기념일 선물 10만원대',
    subtitle: '피로를 덜어주고 삶의 질을 높이는 힐링 셀프케어 기프트',
    searchPhrase: '40대 부부 결혼기념일 선물 10만원대',
    query: {
      relationship: '배우자',
      ageGroup: '40대',
      budget: '10만원대',
      occasion: '기념일',
    },
    articleSlug: '40s-spouse-wedding-anniversary-gift-100k',
    searchVolumeHint: '월간 검색 19,000+',
    clickCount: 15300,
  },
  {
    id: 'combo-7',
    badge: '여행·면세점',
    title: '센스 있는 국내·해외 여행선물 & 면세점 베스트',
    subtitle: '부피 부담 없이 감동을 전하는 여행 선물 & 귀국 답례품 리스트',
    searchPhrase: '센스 있는 여행선물 추천 면세점',
    query: {
      relationship: '친구',
      ageGroup: '30대',
      budget: '5만원대',
      occasion: '기념일',
    },
    articleSlug: 'travel-gift-recommendations-guide',
    searchVolumeHint: '월간 검색 26,000+',
    clickCount: 16840,
  }
];
