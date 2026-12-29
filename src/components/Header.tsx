import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Bookmark, 
  Share2, 
  Compass, 
  Layers, 
  FileText, 
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Code,
  Plane,
  Flame
} from 'lucide-react';
import { RelationshipCategory, AgeGroupCategory, BudgetCategory, OccasionCategory } from '../types';
import { RELATIONSHIP_OPTIONS, AGE_GROUP_OPTIONS, BUDGET_OPTIONS, OCCASION_OPTIONS } from '../data/categories';

interface HeaderProps {
  onNavigateHome: () => void;
  onSelectCategory: (axis: 'relationship' | 'age' | 'budget' | 'occasion' | 'insight', value: string) => void;
  onOpenCategoryRecommendations?: () => void;
  onOpenGenerator: () => void;
  onOpenTravelGifts?: () => void;
  onOpenDiscountDeals?: () => void;
  onOpenSeoInspector: () => void;
  onOpenEditor: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigateHome,
  onSelectCategory,
  onOpenCategoryRecommendations,
  onOpenGenerator,
  onOpenTravelGifts,
  onOpenDiscountDeals,
  onOpenSeoInspector,
  onOpenEditor,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Format today's date in Korean
  const todayStr = new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'2-digit',day:'2-digit',weekday:'short'}).format(new Date());

  const handleDropdownClick = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <header className="border-b border-stone-200/80 bg-white sticky top-0 z-40">
      {/* Top Network Bar (tipspedia connection) */}
      <div className="bg-stone-900 text-stone-300 text-[11px] py-1.5 px-4 md:px-8 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-white">tipspedia.kr</span>
            <span className="text-stone-500">|</span>
            <span className="text-stone-300">선물 전문 큐레이션 매거진</span>
          </div>

          <div className="flex items-center gap-4 text-stone-400">
            <span className="hidden sm:inline font-mono">{todayStr}</span>
            <span className="hidden md:inline">VOL. 02 · ISSUE 2026</span>
          </div>
        </div>
      </div>

      {/* Editorial Masthead */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 border-b border-stone-100">
        <div className="flex items-center justify-between w-full md:w-auto">
          <div 
            onClick={onNavigateHome}
            className="cursor-pointer group flex items-baseline gap-2.5 sm:gap-3.5"
          >
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2 sm:gap-2.5">
                <span className="font-editorial text-2.5xl sm:text-3xl md:text-5xl font-black tracking-tight text-stone-950 group-hover:text-amber-900 transition-colors">
                  선물저널
                </span>
                <span className="font-masthead text-[11px] sm:text-xs md:text-sm font-bold tracking-widest text-amber-900/80 uppercase">
                  GIFT JOURNAL
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 sm:mt-1">
                <span className="text-[11px] sm:text-xs md:text-sm font-medium text-stone-600">
                  센스와 안목을 담은 선물 큐레이션
                </span>
              </div>
            </div>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50"
            aria-label="메뉴 열기"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Header Action Buttons (Mobile: side-by-side next to each other, Desktop: flex row) */}
        <div className="flex items-center gap-2 sm:gap-2.5 w-full md:w-auto">
          {/* 맞춤선물 찾기 버튼 */}
          <button
            onClick={onOpenGenerator}
            className="flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg bg-stone-900 px-3 sm:px-4 py-2 sm:py-2.5 text-xs md:text-sm font-bold text-white hover:bg-stone-800 transition-all shadow-sm active:scale-95 cursor-pointer whitespace-nowrap"
            title="스마트 맞춤 선물 파인더"
          >
            <Compass className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-400 shrink-0" />
            <span>맞춤선물 찾기</span>
          </button>
          
          {/* 여행선물 바로가기 버튼 */}
          <a
            href="https://travelpromotion.tipspedia.kr/"
            className="flex-1 md:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300/90 px-3 sm:px-4 py-2 sm:py-2.5 text-xs md:text-sm font-bold text-amber-950 transition-all shadow-xs active:scale-95 cursor-pointer whitespace-nowrap"
            title="여행 프로모션 사이트 바로가기"
          >
            <Plane className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-800 shrink-0" />
            <span>여행선물 바로가기</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-4 md:px-8 hidden lg:flex items-center justify-between overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-1 text-sm font-bold text-stone-700">
          <button
            onClick={onNavigateHome}
            className="px-3.5 py-3 text-stone-900 hover:text-amber-900 hover:bg-stone-50 transition-colors cursor-pointer border-b-2 border-transparent hover:border-amber-900"
          >
            홈
          </button>

          {/* 카테고리별 추천 (크로스 함대 믹스) */}
          <button
            onClick={onOpenCategoryRecommendations}
            className="flex items-center gap-1.5 px-3.5 py-3 text-stone-900 hover:text-amber-900 hover:bg-stone-50 transition-colors cursor-pointer font-bold border-b-2 border-transparent hover:border-amber-900"
          >
            <Layers className="h-4 w-4 text-amber-700" />
            <span>카테고리별 추천</span>
            <span className="rounded-full bg-amber-500/15 text-amber-900 border border-amber-500/30 px-1.5 py-0.2 text-[10px] font-black">
              NEW
            </span>
          </button>

          {/* 관계별 */}
          <div className="relative group">
            <button
              onClick={() => onSelectCategory('relationship', '전체')}
              className="flex items-center gap-1 px-3.5 py-3 hover:text-amber-900 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              <span>관계별</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-50 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-stone-200 rounded-lg shadow-lg py-2 z-50">
              {RELATIONSHIP_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectCategory('relationship', item.name)}
                  className="w-full text-left px-4 py-1.5 text-xs text-stone-700 hover:bg-amber-50 hover:text-amber-950 font-medium transition-colors"
                >
                  {item.name} 선물
                </button>
              ))}
            </div>
          </div>

          {/* 나이대별 */}
          <div className="relative group">
            <button
              onClick={() => onSelectCategory('age', '전체')}
              className="flex items-center gap-1 px-3.5 py-3 hover:text-amber-900 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              <span>나이대별</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-50 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block w-44 bg-white border border-stone-200 rounded-lg shadow-lg py-2 z-50">
              {AGE_GROUP_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectCategory('age', item.name)}
                  className="w-full text-left px-4 py-1.5 text-xs text-stone-700 hover:bg-amber-50 hover:text-amber-950 font-medium transition-colors"
                >
                  {item.name} 선물 추천
                </button>
              ))}
            </div>
          </div>

          {/* 예산별 */}
          <div className="relative group">
            <button
              onClick={() => onSelectCategory('budget', '전체')}
              className="flex items-center gap-1 px-3.5 py-3 hover:text-amber-900 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              <span>예산별</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-50 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block w-44 bg-white border border-stone-200 rounded-lg shadow-lg py-2 z-50">
              {BUDGET_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectCategory('budget', item.name)}
                  className="w-full text-left px-4 py-1.5 text-xs text-stone-700 hover:bg-amber-50 hover:text-amber-950 font-medium transition-colors"
                >
                  {item.name} 추천
                </button>
              ))}
            </div>
          </div>

          {/* 시즌·상황별 */}
          <div className="relative group">
            <button
              onClick={() => onSelectCategory('occasion', '전체')}
              className="flex items-center gap-1 px-3.5 py-3 hover:text-amber-900 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              <span>시즌·상황별</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-50 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block w-48 bg-white border border-stone-200 rounded-lg shadow-lg py-2 z-50">
              {OCCASION_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectCategory('occasion', item.name)}
                  className="w-full text-left px-4 py-1.5 text-xs text-stone-700 hover:bg-amber-50 hover:text-amber-950 font-medium transition-colors"
                >
                  {item.name} 선물
                </button>
              ))}
            </div>
          </div>

          {/* 여행선물 바로가기 */}
          <button
            onClick={onOpenTravelGifts}
            className="flex items-center gap-1.5 px-3.5 py-3 text-amber-950 hover:bg-amber-100/70 transition-colors cursor-pointer font-bold"
          >
            <Plane className="h-3.5 w-3.5 text-amber-800" />
            <span>여행선물</span>
            <span className="rounded-full bg-amber-900/10 px-1.5 py-0.2 text-[10px] text-amber-900 border border-amber-900/20">
              BEST
            </span>
          </button>

          {/* 특가·할인선물 코너 바로가기 */}
          <button
            onClick={onOpenDiscountDeals}
            className="flex items-center gap-1.5 px-3.5 py-3 text-rose-700 hover:text-rose-900 hover:bg-rose-50/80 transition-colors cursor-pointer font-bold"
          >
            <Flame className="h-3.5 w-3.5 text-rose-600" />
            <span>할인 특가</span>
            <span className="rounded-full bg-rose-600 text-white px-1.5 py-0.2 text-[10px] font-black shadow-xs">
              상품 보기
            </span>
          </button>

          {/* 매거진 인사이트 */}
          <button
            onClick={() => onSelectCategory('insight', 'all')}
            className="flex items-center gap-1 px-3.5 py-3 text-stone-700 hover:text-amber-900 hover:bg-stone-50 transition-colors cursor-pointer font-semibold"
          >
            <span>인사이트 & 트렌드</span>
            <span className="rounded bg-stone-100 px-1.5 py-0.2 text-[10px] text-stone-600">
              매거진
            </span>
          </button>
        </div>

        <div className="hidden xl:flex text-xs text-stone-600 font-medium items-center gap-1 whitespace-nowrap">
          <span>인기 키워드:</span>
          <button
            onClick={() => onSelectCategory('relationship', '연인')}
            className="text-stone-700 hover:text-amber-900 underline"
          >
            #30대남친생일
          </button>
          <span className="text-stone-300">·</span>
          <button
            onClick={() => onSelectCategory('relationship', '부모님')}
            className="text-stone-700 hover:text-amber-900 underline"
          >
            #부모님환갑
          </button>
          <span className="text-stone-300">·</span>
          <button
            onClick={() => onSelectCategory('occasion', '집들이')}
            className="text-stone-700 hover:text-amber-900 underline"
          >
            #신혼집들이
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
              카테고리 탐색
            </p>
            <button
              onClick={() => { onNavigateHome(); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm font-bold text-stone-900"
            >
              홈 (전체 피드)
            </button>
            <button
              onClick={() => { onOpenCategoryRecommendations?.(); setMobileMenuOpen(false); }}
              className="flex items-center justify-between w-full text-left py-2 text-sm font-bold text-amber-950 bg-amber-50/60 px-2 rounded-lg"
            >
              <div className="flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-amber-700" />
                <span>카테고리별 추천 (가전·건강식품 믹스)</span>
              </div>
              <span className="rounded bg-amber-500 text-stone-950 text-[10px] px-1.5 py-0.2 font-black">
                NEW
              </span>
            </button>
            <button
              onClick={() => { onSelectCategory('relationship', '전체'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm text-stone-700"
            >
              관계별 선물 (연인·부모님·동료...)
            </button>
            <button
              onClick={() => { onSelectCategory('age', '전체'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm text-stone-700"
            >
              나이대별 선물 (20대·30대·50대...)
            </button>
            <button
              onClick={() => { onSelectCategory('budget', '전체'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm text-stone-700"
            >
              예산별 선물 (3만·5만·10만...)
            </button>
            <button
              onClick={() => { onSelectCategory('occasion', '전체'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm text-stone-700"
            >
              시즌·상황별 (생일·집들이·명절...)
            </button>
            <button
              onClick={() => { onSelectCategory('insight', 'all'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm font-bold text-amber-900"
            >
              인사이트 매거진 (트렌드 & 에티켓)
            </button>
            <button
              onClick={() => { onOpenDiscountDeals?.(); setMobileMenuOpen(false); }}
              className="flex items-center justify-between w-full text-left py-2 text-sm font-bold text-rose-700 bg-rose-50/50 px-2 rounded-lg"
            >
              <div className="flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-rose-600" />
                <span>🔥 실시간 할인 특가 선물 코너</span>
              </div>
              <span className="rounded bg-rose-600 text-white text-[10px] px-1.5 py-0.5 font-bold">
                상품 보기
              </span>
            </button>
          </div>

          <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { onOpenGenerator(); setMobileMenuOpen(false); }}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-stone-900 text-white py-2.5 text-xs font-bold shadow-sm"
              >
                <Compass className="h-3.5 w-3.5 text-amber-400" />
                <span>맞춤선물 찾기</span>
              </button>
              <button
                onClick={() => { onOpenTravelGifts?.(); setMobileMenuOpen(false); }}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-950 py-2.5 text-xs font-bold shadow-xs"
              >
                <Plane className="h-3.5 w-3.5 text-amber-800" />
                <span>여행선물 바로가기</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
