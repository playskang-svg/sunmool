import React, { useState, useMemo, useRef } from 'react';
import { 
  Percent, 
  Flame, 
  Sparkles, 
  ArrowRight, 
  TrendingDown, 
  Check, 
  Clock, 
  ExternalLink, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Tag, 
  BookOpen, 
  Zap 
} from 'lucide-react';
import { DISCOUNT_DEALS, DiscountDealItem } from '../data/discountDeals';

interface DiscountDealsSectionProps {
  onSelectArticleSlug?: (slug: string) => void;
  onOpenFinder?: () => void;
}

type CategoryFilter = 'all' | '뷰티·향수' | '테크·리빙' | '건강·식품' | '패션·여행';
type DiscountFilter = 'all' | 'super35' | 'under50k';
type SortOrder = 'discount' | 'priceAsc' | 'rating';

export const DiscountDealsSection: React.FC<DiscountDealsSectionProps> = ({
  onSelectArticleSlug,
  onOpenFinder,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [discountFilter, setDiscountFilter] = useState<DiscountFilter>('all');
  const [sortBy, setSortBy] = useState<SortOrder>('discount');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Filter & Sort Logic
  const filteredDeals = useMemo(() => {
    return DISCOUNT_DEALS.filter((deal) => {
      // Category filter
      if (selectedCategory !== 'all' && deal.category !== selectedCategory) {
        return false;
      }
      // Discount depth filter
      if (discountFilter === 'super35' && deal.discountRate < 35) {
        return false;
      }
      if (discountFilter === 'under50k' && deal.discountPrice > 50000) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'discount') {
        return b.discountRate - a.discountRate;
      }
      if (sortBy === 'priceAsc') {
        return a.discountPrice - b.discountPrice;
      }
      if (sortBy === 'rating') {
        return (b.rating * b.reviewCount) - (a.rating * a.reviewCount);
      }
      return 0;
    });
  }, [selectedCategory, discountFilter, sortBy]);

  // Handle scroll arrows for horizontal view
  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleCopyLink = (deal: DiscountDealItem) => {
    const primaryUrl = deal.affiliateLinks[0]?.url || window.location.href;
    navigator.clipboard.writeText(primaryUrl).then(() => {
      setCopiedId(deal.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <section 
      id="discount-deals-section" 
      className="mb-12 rounded-2xl bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 p-5 md:p-8 text-white shadow-xl border border-stone-800"
    >
      {/* Header with Editorial Badge & Live Time Indicator */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 border border-rose-500/40 px-2.5 py-1 text-xs font-bold text-rose-300">
              <Flame className="h-3.5 w-3.5 text-rose-400 animate-pulse" />
              <span>실시간 특가 큐레이션</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-[11px] font-medium text-amber-300">
              <Clock className="h-3 w-3" />
              <span>최대 44% 할인 중</span>
            </span>
            <span className="text-xs text-stone-400 font-mono hidden sm:inline">
              파트너사 가격 실시간 추적
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight font-editorial">
            지금 할인율이 높은 선물 BEST
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-stone-300 max-w-2xl leading-relaxed">
            에디터가 매일 아침 쿠팡·네이버·면세점 가격 변동을 확인하여, <span className="text-amber-300 font-semibold">25%~44% 이상 큰 폭으로 할인 중인 검증된 선물 아이템</span>만 모았습니다.
          </p>

          {/* Top Affiliate Disclosure Notice */}
          <div className="mt-3.5 flex items-start sm:items-center gap-2.5 rounded-xl bg-stone-800/90 border border-stone-700/80 px-3.5 py-2.5 text-xs text-stone-300">
            <span className="shrink-0 rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
              제휴 고지
            </span>
            <p className="leading-relaxed text-[11px] sm:text-xs text-stone-300">
              본 코너의 상품 링크를 통해 구매 시 제휴마케팅 수수료가 발생할 수 있으며, 이는 서비스 운영에 활용됩니다. (구매자 부담 금액은 동일합니다.)
            </p>
          </div>
        </div>

        {/* Quick scroll arrows for desktop */}
        <div className="hidden lg:flex items-center gap-2 self-end">
          <button
            onClick={() => handleScroll('left')}
            className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer border border-stone-700/80 active:scale-95"
            aria-label="이전 특가 상품 보기"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer border border-stone-700/80 active:scale-95"
            aria-label="다음 특가 상품 보기"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Interactive Filter & Controls Bar */}
      <div className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-stone-800/80">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {(['all', '뷰티·향수', '테크·리빙', '건강·식품', '패션·여행'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-stone-800/90 text-stone-300 hover:bg-stone-700 hover:text-white'
              }`}
            >
              {cat === 'all' ? '전체 보기' : cat}
            </button>
          ))}
        </div>

        {/* Secondary Filters: Discount Level & Sort Option */}
        <div className="flex items-center gap-2 overflow-x-auto">
          {/* Discount Depth Filter */}
          <div className="flex items-center bg-stone-800/80 p-0.5 rounded-lg border border-stone-700/60 shrink-0">
            <button
              onClick={() => setDiscountFilter('all')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                discountFilter === 'all'
                  ? 'bg-stone-700 text-white'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              전체 할인
            </button>
            <button
              onClick={() => setDiscountFilter('super35')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                discountFilter === 'super35'
                  ? 'bg-rose-600/90 text-white'
                  : 'text-rose-300 hover:text-rose-200'
              }`}
            >
              <Zap className="h-3 w-3" />
              <span>35%+ 초특가</span>
            </button>
            <button
              onClick={() => setDiscountFilter('under50k')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                discountFilter === 'under50k'
                  ? 'bg-amber-600 text-white'
                  : 'text-amber-300 hover:text-amber-200'
              }`}
            >
              5만원 이하
            </button>
          </div>

          {/* Sort Selector */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOrder)}
            className="bg-stone-800 text-stone-200 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-stone-700/70 focus:outline-hidden focus:border-amber-400 cursor-pointer shrink-0"
          >
            <option value="discount">⚡ 할인율 높은순</option>
            <option value="priceAsc">💰 가격 낮은순</option>
            <option value="rating">⭐ 리뷰 만족도순</option>
          </select>
        </div>
      </div>

      {/* Product Cards Container (Responsive Grid with Horizontal Scrolling on Mobile) */}
      <div 
        ref={scrollContainerRef}
        className="mt-6 flex lg:grid lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-x-auto pb-4 lg:pb-0 scroll-smooth snap-x snap-mandatory"
      >
        {filteredDeals.length === 0 ? (
          <div className="w-full text-center py-12 text-stone-400 col-span-full">
            선택하신 조건에 해당하는 할인 특가 상품이 없습니다. 다른 필터를 선택해보세요.
          </div>
        ) : (
          filteredDeals.map((deal) => {
            return (
              <div
                key={deal.id}
                className="w-[280px] sm:w-[310px] lg:w-auto shrink-0 snap-start rounded-xl bg-stone-800/80 border border-stone-700/70 overflow-hidden flex flex-col justify-between hover:border-amber-500/60 hover:shadow-lg transition-all group"
              >
                {/* Top Image & Floating Badges */}
                <div className="relative aspect-4/3 overflow-hidden bg-stone-900">
                  <img
                    src={deal.imageUrl}
                    alt={deal.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* High Visibility Discount Rate Pill */}
                  <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
                    <span className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2.5 py-1 text-xs sm:text-sm font-black text-white shadow-md">
                      <TrendingDown className="h-3.5 w-3.5" />
                      <span>{deal.discountRate}% OFF</span>
                    </span>
                    <span className="inline-block rounded-md bg-black/75 backdrop-blur-xs px-2 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-400/30">
                      {deal.dealBadge}
                    </span>
                  </div>

                  {/* Delivery / Shipping Tag */}
                  <span className="absolute bottom-2 right-2 rounded-md bg-stone-900/85 backdrop-blur-xs px-2 py-0.5 text-[10px] font-medium text-stone-300 border border-stone-700">
                    {deal.deliveryBadge}
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Brand & Category */}
                    <div className="flex items-center justify-between gap-2 text-[11px] text-stone-400 font-medium">
                      <span>{deal.brand}</span>
                      <span className="text-amber-400/80 font-semibold">{deal.category}</span>
                    </div>

                    {/* Product Name */}
                    <h3 className="mt-1 text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                      {deal.name}
                    </h3>

                    {/* Target recommendation note */}
                    <p className="mt-1.5 text-[11px] text-stone-300 flex items-center gap-1 line-clamp-1">
                      <span className="text-amber-400">💡</span>
                      <span>추천: {deal.recommendFor}</span>
                    </p>

                    {/* Rating & Review Count */}
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-stone-300">
                      <div className="flex items-center text-amber-400">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="ml-1 font-bold">{deal.rating}</span>
                      </div>
                      <span className="text-stone-500">·</span>
                      <span className="text-[11px] text-stone-400">
                        리뷰 {deal.reviewCount.toLocaleString()}개
                      </span>
                    </div>
                  </div>

                  {/* Price Section with High Contrast Legibility */}
                  <div className="mt-4 pt-3 border-t border-stone-700/70">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-stone-400 line-through">
                        {deal.originalPrice.toLocaleString()}원
                      </span>
                      <span className="text-[11px] font-bold text-rose-400">
                        -{deal.savedAmount.toLocaleString()}원 할인
                      </span>
                    </div>

                    <div className="mt-0.5 flex items-baseline justify-between">
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                          {deal.discountPrice.toLocaleString()}
                        </span>
                        <span className="text-xs font-semibold text-stone-300">원</span>
                      </div>
                      <span className="text-[10px] text-stone-400">실시간 최저가</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-3 flex items-center gap-1.5">
                      {/* Primary Buy / Affiliate Link */}
                      <a
                        href={deal.affiliateLinks[0]?.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 py-2 px-3 text-xs font-bold text-white transition-all shadow-sm active:scale-95 cursor-pointer"
                      >
                        <span>최저가 확인</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>

                      {/* Read Related Editorial Article */}
                      {deal.articleSlug && onSelectArticleSlug && (
                        <button
                          onClick={() => onSelectArticleSlug(deal.articleSlug!)}
                          title="이 상품이 포함된 선물저널 추천 가이드 읽기"
                          className="p-2 rounded-lg bg-stone-700 hover:bg-stone-600 text-stone-200 hover:text-white transition-colors cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5 text-amber-300" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Banner Inside the Section: Smart Finder Jump */}
      <div className="mt-6 pt-4 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-300">
        <div className="flex items-center gap-2">
          <span className="text-amber-400 font-bold">안내</span>
          <p className="text-[11px] sm:text-xs text-stone-400">
            상품 가격 및 재고는 이커머스 사정에 따라 실시간으로 변동될 수 있습니다.
          </p>
        </div>

        {onOpenFinder && (
          <button
            onClick={onOpenFinder}
            className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-bold transition-colors cursor-pointer shrink-0"
          >
            <span>원하는 예산과 대상 맞춤 선물 찾기</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </section>
  );
};
