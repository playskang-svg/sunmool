import React, { useState } from 'react';
import { 
  Sparkles, 
  Tv, 
  HeartPulse, 
  Layers, 
  ExternalLink, 
  ChevronRight, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Award, 
  ShieldCheck, 
  Gift, 
  Filter,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import { APPLIANCE_GIFT_ITEMS, HEALTH_GIFT_ITEMS, CrossFleetApplianceItem, CrossFleetHealthItem } from '../data/crossFleetData';
import { POPULAR_COMBINATIONS } from '../data/popularCombinations';
import { RELATIONSHIP_OPTIONS, AGE_GROUP_OPTIONS, BUDGET_OPTIONS, OCCASION_OPTIONS } from '../data/categories';
import { Article } from '../types';

interface CategoryRecommendationsViewProps {
  onSelectArticle: (article: Article) => void;
  articles: Article[];
  onSelectCombinationCategory?: (axis: 'relationship' | 'age' | 'budget' | 'occasion', value: string) => void;
}

type TabType = 'all' | 'appliance' | 'health';

export const CategoryRecommendationsView: React.FC<CategoryRecommendationsViewProps> = ({
  onSelectArticle,
  articles,
  onSelectCombinationCategory
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [selectedAppliance, setSelectedAppliance] = useState<CrossFleetApplianceItem | null>(null);
  const [selectedHealth, setSelectedHealth] = useState<CrossFleetHealthItem | null>(null);

  // 선물저널 추천 아티클 중 명절/부모님/생활 관련 글 필터
  const featuredArticles = articles.filter(a => a.isFeatured || a.isEditorPick).slice(0, 6);

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* 1. Category View Hero Header */}
      <section className="bg-stone-900 text-stone-100 py-10 md:py-16 px-4 md:px-8 border-b border-stone-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cross-Fleet Editorial Hub</span>
              </div>
              <h1 className="text-2.5xl sm:text-3xl md:text-4xl lg:text-5xl font-editorial font-black tracking-tight text-white">
                카테고리별 전문 추천
              </h1>
              <p className="text-sm md:text-base text-stone-400 max-w-2xl font-sans">
                선물저널 큐레이션과 자매 전문 미디어(가전비교연구소 · 뉴트리핏)의 검증된 데이터를 결합하여, 실패 없는 최적의 카테고리별 맞춤 선물을 제안합니다.
              </p>
            </div>

            {/* Sub-Brand Connection Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 border border-stone-700 text-xs font-medium text-stone-300">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                선물저널 본원
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 border border-stone-700 text-xs font-medium text-blue-300">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                gajun.kr 가전연구소
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 border border-stone-700 text-xs font-medium text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                nutrifit.kr 뉴트리핏
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sub-Header Tab Menu Bar */}
      <nav className="sticky top-[108px] md:top-[128px] z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center space-x-2 sm:space-x-4 py-2.5 overflow-x-auto no-scrollbar">
            {/* 공통 탭 */}
            <button
              onClick={() => setActiveTab('all')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200/70'
              }`}
            >
              <Layers className="w-4 h-4 text-amber-400" />
              <span>공통 큐레이션</span>
            </button>

            {/* 생활가전 탭 (gajun.kr) */}
            <button
              onClick={() => setActiveTab('appliance')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'appliance'
                  ? 'bg-blue-900 text-white shadow-sm'
                  : 'bg-blue-50 text-blue-900 hover:bg-blue-100 border border-blue-200/60'
              }`}
            >
              <Tv className="w-4 h-4 text-blue-400" />
              <span>생활가전 (gajun.kr)</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-blue-500/20 text-blue-700 font-mono">
                {APPLIANCE_GIFT_ITEMS.length}
              </span>
            </button>

            {/* 건강식품 탭 (nutrifit.kr) */}
            <button
              onClick={() => setActiveTab('health')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'health'
                  ? 'bg-emerald-900 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/60'
              }`}
            >
              <HeartPulse className="w-4 h-4 text-emerald-400" />
              <span>건강식품 (nutrifit.kr)</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-700 font-mono">
                {HEALTH_GIFT_ITEMS.length}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* 3. Main Content Area by Tab */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        {/* =========================================================================
            TAB 1: 공통 큐레이션 (선물저널 메인 카테고리 & 믹스)
           ========================================================================= */}
        {activeTab === 'all' && (
          <div className="space-y-12 animate-fadeIn">
            {/* 1. 카테고리 매트릭스 바로가기 */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/90 shadow-xs">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-100">
                <div>
                  <h2 className="text-xl sm:text-2.5xl font-editorial font-bold text-stone-950">
                    선물저널 4대 기준 카테고리
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-500 mt-1">
                    받는 분과의 관계, 연령대, 예산, 상황을 선택해 즉시 맞춤 글을 확인하세요.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* 관계별 */}
                <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/80">
                  <div className="flex items-center gap-2 mb-3 text-amber-900 font-bold text-sm">
                    <Gift className="w-4 h-4" />
                    <span>관계별 선물</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {RELATIONSHIP_OPTIONS.map(r => (
                      <button
                        key={r.id}
                        onClick={() => onSelectCombinationCategory?.('relationship', r.name)}
                        className="px-2.5 py-1 rounded-md bg-white hover:bg-amber-100 border border-stone-200 text-xs text-stone-700 hover:text-amber-950 font-medium transition-colors"
                      >
                        {r.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 나이대별 */}
                <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/80">
                  <div className="flex items-center gap-2 mb-3 text-amber-900 font-bold text-sm">
                    <Clock className="w-4 h-4" />
                    <span>나이대별 추천</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {AGE_GROUP_OPTIONS.map(a => (
                      <button
                        key={a.id}
                        onClick={() => onSelectCombinationCategory?.('age', a.name)}
                        className="px-2.5 py-1 rounded-md bg-white hover:bg-amber-100 border border-stone-200 text-xs text-stone-700 hover:text-amber-950 font-medium transition-colors"
                      >
                        {a.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 예산별 */}
                <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/80">
                  <div className="flex items-center gap-2 mb-3 text-amber-900 font-bold text-sm">
                    <Award className="w-4 h-4" />
                    <span>예산별 실속 가이드</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {BUDGET_OPTIONS.map(b => (
                      <button
                        key={b.id}
                        onClick={() => onSelectCombinationCategory?.('budget', b.name)}
                        className="px-2.5 py-1 rounded-md bg-white hover:bg-amber-100 border border-stone-200 text-xs text-stone-700 hover:text-amber-950 font-medium transition-colors"
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 상황별 */}
                <div className="bg-stone-50 rounded-xl p-4 border border-stone-200/80">
                  <div className="flex items-center gap-2 mb-3 text-amber-900 font-bold text-sm">
                    <Flame className="w-4 h-4" />
                    <span>상황별 추천</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {OCCASION_OPTIONS.map(o => (
                      <button
                        key={o.id}
                        onClick={() => onSelectCombinationCategory?.('occasion', o.name)}
                        className="px-2.5 py-1 rounded-md bg-white hover:bg-amber-100 border border-stone-200 text-xs text-stone-700 hover:text-amber-950 font-medium transition-colors"
                      >
                        {o.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 2. 크로스 미디어 하이라이트 배너 */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 생활가전 배너 */}
              <div 
                onClick={() => setActiveTab('appliance')}
                className="group relative bg-gradient-to-br from-blue-950 via-slate-900 to-stone-900 rounded-2xl p-6 sm:p-8 text-white cursor-pointer overflow-hidden border border-blue-800/40 shadow-sm hover:shadow-md transition-all"
              >
                <div className="relative z-10 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-300 text-xs font-bold">
                    <Tv className="w-3.5 h-3.5" />
                    <span>gajun.kr 가전비교연구소 연동</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-editorial font-bold text-white group-hover:text-blue-200 transition-colors">
                    신혼·집들이·부모님 효도 생활가전 큐레이션
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 line-clamp-2">
                    로봇청소기, 음식물처리기, 식기세척기 등 가사 노동을 줄여주는 만족도 1위 가전 선물 가이드
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-300 group-hover:translate-x-1 transition-transform">
                    <span>가전 추천 리스트 보기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* 건강식품 배너 */}
              <div 
                onClick={() => setActiveTab('health')}
                className="group relative bg-gradient-to-br from-emerald-950 via-teal-950 to-stone-900 rounded-2xl p-6 sm:p-8 text-white cursor-pointer overflow-hidden border border-emerald-800/40 shadow-sm hover:shadow-md transition-all"
              >
                <div className="relative z-10 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                    <HeartPulse className="w-3.5 h-3.5" />
                    <span>nutrifit.kr 뉴트리핏 임상 영양 연동</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-editorial font-bold text-white group-hover:text-emerald-200 transition-colors">
                    부모님 활력 & 직장인 피로회복 건강식품 큐레이션
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-300 line-clamp-2">
                    노년기 근감소증 예방 류신 단백질, 눈 피로 루테인·아스타잔틴, 흡수율 높은 rTG 오메가-3 가이드
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 group-hover:translate-x-1 transition-transform">
                    <span>건강 영양 추천 보기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </section>

            {/* 3. 에디터스 픽 최신 추천 아티클 그리드 */}
            <section className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <h2 className="text-xl sm:text-2xl font-editorial font-bold text-stone-900">
                  선물저널 에디터 추천 명절 & 라이프스타일 큐레이션
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredArticles.map(article => (
                  <div
                    key={article.id}
                    onClick={() => onSelectArticle(article)}
                    className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-16/10 overflow-hidden bg-stone-100">
                      <img 
                        src={article.coverImage} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-stone-900/80 backdrop-blur-xs text-white text-[11px] font-bold">
                          {article.categories.occasion || '추천'}
                        </span>
                        {article.isFeatured && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] font-black">
                            FEATURED
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-editorial text-base sm:text-lg font-bold text-stone-900 group-hover:text-amber-900 transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-stone-500 mt-2 line-clamp-2 font-sans">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
                        <span>{article.author.name}</span>
                        <span className="flex items-center gap-1 text-amber-900 font-bold group-hover:translate-x-0.5 transition-transform">
                          읽어보기 <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* =========================================================================
            TAB 2: 생활가전 (gajun.kr 연동 & 선물 관점 리폼)
           ========================================================================= */}
        {activeTab === 'appliance' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Header info */}
            <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                  <Tv className="w-4 h-4 text-blue-600" />
                  <span>가전비교연구소(gajun.kr) 공식 기술 제휴 큐레이션</span>
                </div>
                <p className="text-xs sm:text-sm text-blue-800/80">
                  신혼부부, 1인가구, 부모님 댁에 선물했을 때 실질적인 가사 부담을 덜어주는 실속형·프리미엄 가전 가이드입니다.
                </p>
              </div>
              <a
                href="https://gajun.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-900 text-white hover:bg-blue-800 text-xs font-bold transition-colors shrink-0 shadow-xs"
              >
                <span>gajun.kr 가전연구소 바로가기</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Appliance Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {APPLIANCE_GIFT_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-stone-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Thumbnail & Context Badge */}
                    <div className="relative aspect-16/9 overflow-hidden bg-stone-100">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 bg-stone-900/85 backdrop-blur-xs text-amber-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                        <Gift className="w-3 h-3 text-amber-400" />
                        <span>{item.giftContext}</span>
                      </div>
                      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs text-stone-900 text-[11px] font-bold px-2.5 py-1 rounded-md">
                        {item.priceRange}
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      {/* Title & Target */}
                      <div>
                        <div className="flex items-center gap-2 text-xs text-blue-700 font-semibold mb-1">
                          <span>추천 대상: {item.targetRecipient}</span>
                          <span>·</span>
                          <span>{item.readTime} 읽기</span>
                        </div>
                        <h3 className="font-editorial text-xl font-bold text-stone-950 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      {/* Key Features Points */}
                      <div className="bg-stone-50 rounded-xl p-4 space-y-2 border border-stone-100">
                        <span className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
                          핵심 선물 체크포인트
                        </span>
                        <ul className="space-y-1.5 text-xs text-stone-600">
                          {item.keyPoints.map((kp, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                              <span><strong className="text-stone-800">{kp.title}:</strong> {kp.desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Expert Tip Box */}
                      <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-xs text-amber-950 leading-relaxed">
                        <strong className="font-bold text-amber-900 block mb-0.5">💡 {item.expertTip.split(':')[0]}:</strong>
                        <span>{item.expertTip.split(':')[1]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xs text-stone-500 font-medium">
                      출처: {item.sourceName}
                    </span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-800 hover:text-blue-950 hover:underline"
                    >
                      <span>가전비교 상세 분석</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: 건강식품 (nutrifit.kr 연동 & 선물 관점 리폼)
           ========================================================================= */}
        {activeTab === 'health' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Header info */}
            <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                  <HeartPulse className="w-4 h-4 text-emerald-600" />
                  <span>뉴트리핏(nutrifit.kr) 임상 영양학 기반 건강 선물 큐레이션</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-800/80">
                  부모님의 근력 유지, 직장인의 눈 피로 개선, 혈관 건강 등 받는 분의 건강 상태에 맞춘 실패 없는 과학적 영양제 가이드입니다.
                </p>
              </div>
              <a
                href="https://nutrifit.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-900 text-white hover:bg-emerald-800 text-xs font-bold transition-colors shrink-0 shadow-xs"
              >
                <span>nutrifit.kr 뉴트리핏 바로가기</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Health Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HEALTH_GIFT_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-stone-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Thumbnail & Context Badge */}
                    <div className="relative aspect-16/9 overflow-hidden bg-stone-100">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 bg-stone-900/85 backdrop-blur-xs text-emerald-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                        <Gift className="w-3 h-3 text-emerald-400" />
                        <span>{item.giftContext}</span>
                      </div>
                      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs text-stone-900 text-[11px] font-bold px-2.5 py-1 rounded-md">
                        {item.author.split(' ')[0]} {item.author.split(' ')[1]} 감수
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      {/* Title & Target */}
                      <div>
                        <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold mb-1">
                          <span>타겟: {item.targetRecipient}</span>
                          <span>·</span>
                          <span>{item.readTime} 소요</span>
                        </div>
                        <h3 className="font-editorial text-xl font-bold text-stone-950 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      {/* Key Scientific Points */}
                      <div className="bg-stone-50 rounded-xl p-4 space-y-2 border border-stone-100">
                        <span className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
                          임상 핵심 체크포인트
                        </span>
                        <ul className="space-y-1.5 text-xs text-stone-600">
                          {item.keyTakeaways.map((takeaway, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{takeaway}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Intake Guide */}
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/70 text-xs text-emerald-950 leading-relaxed">
                        <strong className="font-bold text-emerald-900 block mb-0.5">💊 선물 시 전달할 섭취 가이드:</strong>
                        <span>{item.intakeGuide}</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xs text-stone-500 font-medium">
                      출처: {item.sourceName}
                    </span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 hover:underline"
                    >
                      <span>뉴트리핏 임상 칼럼 전문</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
