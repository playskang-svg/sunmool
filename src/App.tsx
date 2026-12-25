import React, { useState, useMemo, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  Compass, 
  Layers, 
  TrendingUp, 
  Filter, 
  ArrowRight, 
  RotateCcw,
  BookOpen,
  ShoppingBag,
  HeartHandshake,
  CheckCircle2,
  Calendar,
  Eye,
  SlidersHorizontal,
  ChevronRight,
  Gift,
  Plane
} from 'lucide-react';
import { 
  Article, 
  FilterState, 
  RelationshipCategory, 
  AgeGroupCategory, 
  BudgetCategory, 
  OccasionCategory,
  PostType
} from './types';
import { INITIAL_ARTICLES } from './data/articles';
import { POPULAR_COMBINATIONS, PresetCombination } from './data/popularCombinations';
import { generateCombinationSeo } from './data/categories';
import { Header } from './components/Header';
import { NewsroomHero } from './components/NewsroomHero';
import { SmartGiftFinder } from './components/SmartGiftFinder';
import { CombinationLandingView } from './components/CombinationLandingView';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { DiscountDealsSection } from './components/DiscountDealsSection';
import { ArticleCard } from './components/ArticleCard';
import { ArticleDetailView } from './components/ArticleDetailView';
import { CombinationGeneratorModal } from './components/CombinationGeneratorModal';
import { SeoInspectorModal } from './components/SeoInspectorModal';
import { NewArticleEditorModal } from './components/NewArticleEditorModal';
import { Footer } from './components/Footer';
import { CoupangBanner } from './components/CoupangBanner';
import { HomeSearchPanel } from './components/HomeSearchPanel';
import { CategoryRecommendationsView } from './components/CategoryRecommendationsView';
import { scoreArticle } from './utils/articleSearch';
import { HOME_META, articleFromLocation, articlePath, setHeadMeta } from './utils/headMeta';

const INITIAL_FILTER: FilterState = {
  relationship: '전체',
  ageGroup: '전체',
  budget: '전체',
  occasion: '전체',
  postType: 'all',
  searchQuery: '',
};

interface ActiveCombination {
  relationship: RelationshipCategory;
  ageGroup: AgeGroupCategory;
  budget: BudgetCategory;
  occasion: OccasionCategory;
}

export default function App() {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [filter, setFilter] = useState<FilterState>(INITIAL_FILTER);
  // /article/<slug>로 바로 들어오면 첫 화면부터 그 글을 보여준다 (검색엔진이 이 주소로 들어온다).
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(() => articleFromLocation(INITIAL_ARTICLES));
  const [activeCombination, setActiveCombination] = useState<ActiveCombination | null>(null);
  const [isCategoryRecOpen, setIsCategoryRecOpen] = useState(false);

  // Modals
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);
  const [isSeoInspectorOpen, setIsSeoInspectorOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  // Pagination / Load more
  const [visibleCount, setVisibleCount] = useState(6);

  // Dynamic SEO head sync in DOM — 조합·필터 화면은 별도 주소가 없으므로 canonical은 홈으로 둔다.
  useEffect(() => {
    if (selectedArticle) {
      setHeadMeta({
        title: selectedArticle.seo.metaTitle,
        description: selectedArticle.seo.metaDescription,
        url: selectedArticle.seo.canonicalUrl,
        type: 'article',
      });
    } else if (activeCombination) {
      const seo = generateCombinationSeo(
        activeCombination.relationship,
        activeCombination.ageGroup,
        activeCombination.budget,
        activeCombination.occasion
      );
      setHeadMeta({ title: seo.metaTitle, description: seo.metaDescription, url: HOME_META.url, type: 'website' });
    } else if (
      filter.relationship !== '전체' ||
      filter.ageGroup !== '전체' ||
      filter.budget !== '전체' ||
      filter.occasion !== '전체'
    ) {
      const seo = generateCombinationSeo(
        filter.relationship,
        filter.ageGroup,
        filter.budget,
        filter.occasion
      );
      setHeadMeta({ title: seo.metaTitle, description: seo.metaDescription, url: HOME_META.url, type: 'website' });
    } else {
      setHeadMeta({ ...HOME_META, type: 'website' });
    }
  }, [selectedArticle, activeCombination, filter]);

  // 보고 있는 글을 주소창에 반영한다. 뒤로가기로 돌아온 경우엔 이미 같은 주소라 다시 쌓지 않는다.
  useEffect(() => {
    const target = selectedArticle ? articlePath(selectedArticle.slug) : '/';
    if (window.location.pathname !== target) {
      window.history.pushState(null, '', target);
    }
  }, [selectedArticle]);

  useEffect(() => {
    const onPopState = () => {
      setActiveCombination(null);
      setSelectedArticle(articleFromLocation(articles));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [articles]);

  // Lead and Side articles for Newsroom Hero
  const featuredArticle = useMemo(() => {
    return articles.find((a) => a.isFeatured) || articles[0];
  }, [articles]);

  const sideArticles = useMemo(() => {
    return articles
      .filter((a) => a.id !== featuredArticle.id)
      .slice(0, 3);
  }, [articles, featuredArticle]);

  // Filtered Articles calculation for generic feed
  const filteredArticles = useMemo(() => {
    const query = filter.searchQuery.trim();
    const matched = articles
      .map((art, index) => ({ art, index, score: query ? scoreArticle(art, query) : 0 }))
      .filter(({ art, score }) => {
        // 1. PostType
        if (filter.postType !== 'all' && art.postType !== filter.postType) {
          return false;
        }
        // 2. Relationship
        if (filter.relationship !== '전체' && art.categories.relationship !== filter.relationship) {
          return false;
        }
        // 3. Age
        if (filter.ageGroup !== '전체' && art.categories.ageGroup !== filter.ageGroup) {
          return false;
        }
        // 4. Budget
        if (filter.budget !== '전체' && art.categories.budget !== filter.budget) {
          return false;
        }
        // 5. Occasion
        if (filter.occasion !== '전체' && art.categories.occasion !== filter.occasion) {
          return false;
        }
        // 6. Search query — 상단 검색 미리보기와 같은 기준(본문 포함, 띄어쓰기 무시)
        if (query && score === 0) {
          return false;
        }
        return true;
      });
    if (query) matched.sort((a, b) => b.score - a.score || a.index - b.index);
    return matched.map(({ art }) => art);
  }, [articles, filter]);

  // Matching articles for the Active Dedicated Combination Landing View
  const combinationMatchedArticles = useMemo(() => {
    if (!activeCombination) return [];
    return articles.filter((art) => {
      const matchRel = activeCombination.relationship === '전체' || art.categories.relationship === activeCombination.relationship;
      const matchAge = activeCombination.ageGroup === '전체' || art.categories.ageGroup === activeCombination.ageGroup;
      const matchBudget = activeCombination.budget === '전체' || art.categories.budget === activeCombination.budget;
      const matchOcc = activeCombination.occasion === '전체' || art.categories.occasion === activeCombination.occasion;
      return matchRel && matchAge && matchBudget && matchOcc;
    });
  }, [articles, activeCombination]);

  // Navigation handlers
  const handleNavigateHome = () => {
    setSelectedArticle(null);
    setActiveCombination(null);
    setIsCategoryRecOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCategoryRecommendations = () => {
    setSelectedArticle(null);
    setActiveCombination(null);
    setIsCategoryRecOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 상세 페이지에서 넘어올 때는 홈 피드가 렌더된 뒤에야 필터바가 생기므로 한 틱 기다린다.
  const scrollToFeed = () => {
    setIsCategoryRecOpen(false);
    setTimeout(() => {
      document.getElementById('category-filter-bar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSearchSubmit = (query: string) => {
    setSelectedArticle(null);
    setActiveCombination(null);
    setIsCategoryRecOpen(false);
    setFilter({ ...INITIAL_FILTER, searchQuery: query });
    if (query) scrollToFeed();
  };

  const handleShowAll = () => {
    setFilter(INITIAL_FILTER);
    scrollToFeed();
  };

  const handleSelectCategory = (axis: 'relationship' | 'age' | 'budget' | 'occasion' | 'insight', value: string) => {
    setSelectedArticle(null);
    setActiveCombination(null);
    if (axis === 'insight') {
      setFilter({
        ...INITIAL_FILTER,
        postType: 'trend',
      });
    } else if (axis === 'relationship') {
      setFilter({
        ...INITIAL_FILTER,
        relationship: value as RelationshipCategory,
      });
    } else if (axis === 'age') {
      setFilter({
        ...INITIAL_FILTER,
        ageGroup: value as AgeGroupCategory,
      });
    } else if (axis === 'budget') {
      setFilter({
        ...INITIAL_FILTER,
        budget: value as BudgetCategory,
      });
    } else if (axis === 'occasion') {
      setFilter({
        ...INITIAL_FILTER,
        occasion: value as OccasionCategory,
      });
    }
    scrollToFeed();
  };

  // Launch Dedicated Combination Hub View
  const handleApplyCombination = (
    rel: RelationshipCategory,
    age: AgeGroupCategory,
    budget: BudgetCategory,
    occ: OccasionCategory
  ) => {
    setSelectedArticle(null);
    setActiveCombination({
      relationship: rel,
      ageGroup: age,
      budget: budget,
      occasion: occ,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyPreset = (preset: PresetCombination) => {
    if (preset.articleSlug) {
      const match = articles.find((a) => a.slug === preset.articleSlug);
      if (match) {
        setSelectedArticle(match);
        setActiveCombination(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    handleApplyCombination(
      preset.query.relationship,
      preset.query.ageGroup,
      preset.query.budget,
      preset.query.occasion
    );
  };

  const handleChangeCombinationBudget = (newBudget: BudgetCategory) => {
    if (activeCombination) {
      setActiveCombination({
        ...activeCombination,
        budget: newBudget,
      });
    }
  };

  const handleArticleClick = (art: Article) => {
    setIsCategoryRecOpen(false);
    setSelectedArticle(art);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddNewArticle = (newArt: Article) => {
    setArticles((prev) => [newArt, ...prev]);
    setSelectedArticle(newArt);
  };

  // Open travel gifts curation directly
  const handleOpenTravelGifts = () => {
    const travelArticle = articles.find(
      (a) => a.slug === 'travel-gift-recommendations-guide' || a.tags.includes('여행선물')
    );
    if (travelArticle) {
      setSelectedArticle(travelArticle);
      setActiveCombination(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setFilter({
        ...INITIAL_FILTER,
        searchQuery: '여행선물',
      });
      setSelectedArticle(null);
      setActiveCombination(null);
      scrollToFeed();
    }
  };

  // Open discount deals section smoothly
  const handleOpenDiscountDeals = () => {
    if (selectedArticle || activeCombination) {
      setSelectedArticle(null);
      setActiveCombination(null);
    }
    setTimeout(() => {
      const el = document.getElementById('discount-deals-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  // Handle click on deal article link
  const handleSelectDealArticleSlug = (slug: string) => {
    const target = articles.find((a) => a.slug === slug);
    if (target) {
      handleArticleClick(target);
    }
  };

  // Related articles for the detail page — 명시적 relatedSlugs 우선, 없으면 태그·카테고리 겹침으로 점수를 매겨 정렬한다.
  const relatedArticles = useMemo(() => {
    if (!selectedArticle) return [];
    const others = articles.filter((a) => a.id !== selectedArticle.id);

    if (selectedArticle.relatedSlugs?.length) {
      const bySlug = new Map(others.map((a) => [a.slug, a]));
      const explicit = selectedArticle.relatedSlugs
        .map((slug) => bySlug.get(slug))
        .filter((a): a is Article => Boolean(a));
      if (explicit.length >= 3) return explicit.slice(0, 3);
      const rest = others.filter((a) => !explicit.includes(a));
      return [...explicit, ...rest.slice(0, 3 - explicit.length)];
    }

    const tagSet = new Set(selectedArticle.tags);
    const scored = others.map((a) => {
      let score = a.tags.filter((t) => tagSet.has(t)).length * 2;
      if (a.categories.occasion && a.categories.occasion === selectedArticle.categories.occasion) score += 1;
      if (a.categories.relationship && a.categories.relationship === selectedArticle.categories.relationship) score += 1;
      return { article: a, score };
    });
    scored.sort((x, y) => y.score - x.score);
    return scored.slice(0, 3).map((s) => s.article);
  }, [articles, selectedArticle]);

  // Active filter combination label for inline feed
  const activeCombinationLabel = useMemo(() => {
    const parts: string[] = [];
    if (filter.ageGroup !== '전체') parts.push(filter.ageGroup);
    if (filter.relationship !== '전체') parts.push(filter.relationship);
    if (filter.budget !== '전체') parts.push(filter.budget);
    if (filter.occasion !== '전체') parts.push(filter.occasion);
    return parts.join(' · ');
  }, [filter]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      {/* Global Header */}
      <Header
        onNavigateHome={handleNavigateHome}
        onSelectCategory={handleSelectCategory}
        onOpenCategoryRecommendations={handleOpenCategoryRecommendations}
        onOpenGenerator={() => setIsGeneratorOpen(true)}
        onOpenTravelGifts={handleOpenTravelGifts}
        onOpenDiscountDeals={handleOpenDiscountDeals}
        onOpenSeoInspector={() => setIsSeoInspectorOpen(true)}
        onOpenEditor={() => setIsEditorOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 w-full">
        {/* 쿠팡 배너 상단 전역 (모든 페이지) */}
        <CoupangBanner position="top" />
        {selectedArticle ? (
          /* View 1: Single In-Depth Article View */
          <ArticleDetailView
            article={selectedArticle}
            onBack={handleNavigateHome}
            onSelectRelated={handleArticleClick}
            onSelectSlug={handleSelectDealArticleSlug}
            relatedArticles={relatedArticles}
            onOpenSeoInspector={() => setIsSeoInspectorOpen(true)}
          />
        ) : activeCombination ? (
          /* View 2: Dedicated Combination Landing Page (e.g. 30대 연인 생일선물 5만원대) */
          <CombinationLandingView
            relationship={activeCombination.relationship}
            ageGroup={activeCombination.ageGroup}
            budget={activeCombination.budget}
            occasion={activeCombination.occasion}
            matchedArticles={combinationMatchedArticles}
            onBack={handleNavigateHome}
            onSelectArticle={handleArticleClick}
            onChangeBudget={handleChangeCombinationBudget}
            onOpenFinder={() => setIsGeneratorOpen(true)}
          />
        ) : isCategoryRecOpen ? (
          /* View 3: Dedicated Cross-Fleet Category Recommendations (공통 · 생활가전 · 건강식품) */
          <CategoryRecommendationsView
            articles={articles}
            onSelectArticle={handleArticleClick}
            onSelectCombinationCategory={(axis, value) => {
              setIsCategoryRecOpen(false);
              handleSelectCategory(axis, value);
            }}
          />
        ) : (
          /* View 4: Newsroom Home & Discovery Magazine Feed */
          <div>
            {/* 검색·글 수·최신 글 — 필터가 걸려도 항상 맨 위에 둔다 (입력 중에 사라지면 안 되므로) */}
            <HomeSearchPanel
              articles={articles}
              committedQuery={filter.searchQuery}
              onSubmitSearch={handleSearchSubmit}
              onSelectArticle={handleArticleClick}
              onSelectCategory={handleSelectCategory}
              onShowAll={handleShowAll}
            />

            {/* Magazine Newsroom Hero Section (shown when default home feed) */}
            {filter.relationship === '전체' &&
              filter.ageGroup === '전체' &&
              filter.budget === '전체' &&
              filter.occasion === '전체' &&
              filter.postType === 'all' &&
              filter.searchQuery.trim() === '' && (
                <NewsroomHero
                  featuredArticle={featuredArticle}
                  sideArticles={sideArticles}
                  onSelectArticle={handleArticleClick}
                  onOpenGenerator={() => setIsGeneratorOpen(true)}
                />
              )}

            {/* Smart Gift Finder (Natural Interactive Sentence Picker) */}
            <SmartGiftFinder
              onSearch={handleApplyCombination}
              onSelectPreset={handleApplyPreset}
            />

            {/* Popular Curated Theme Badges Strip */}
            <section className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-amber-800" />
                  <h3 className="text-sm font-extrabold text-stone-900 tracking-tight">
                    지금 가장 인기 있는 선물 테마 BEST 6
                  </h3>
                </div>
                <button
                  onClick={() => setIsGeneratorOpen(true)}
                  className="text-xs font-bold text-amber-900 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>직접 조건 맞추기</span>
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {POPULAR_COMBINATIONS.map((combo) => (
                  <button
                    key={combo.id}
                    onClick={() => handleApplyPreset(combo)}
                    className="group text-left p-3 rounded-xl border border-stone-200/90 bg-white hover:border-amber-700/60 hover:shadow-xs transition-all flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-bold text-amber-900 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/50 mb-1.5">
                        {combo.badge}
                      </span>
                      <h4 className="text-xs font-bold text-stone-900 group-hover:text-amber-900 transition-colors line-clamp-2 leading-snug">
                        {combo.title}
                      </h4>
                    </div>
                    <span className="mt-2 text-[10px] text-stone-500 block">
                      {combo.searchVolumeHint}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Curated High Discount Gift Deals Corner (Interactive & Responsive) */}
            <DiscountDealsSection 
              onSelectArticleSlug={handleSelectDealArticleSlug}
              onOpenFinder={() => setIsGeneratorOpen(true)}
            />

            {/* Interactive Multi-Axis Filter Bar */}
            <CategoryFilterBar
              filter={filter}
              onFilterChange={setFilter}
              onReset={() => setFilter(INITIAL_FILTER)}
              totalCount={filteredArticles.length}
              onOpenSeoInspector={() => setIsSeoInspectorOpen(true)}
            />

            {/* Active Combination Notice Header (if filtered inline) */}
            {activeCombinationLabel && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 uppercase">
                    선택된 조건:
                  </span>
                  <span className="text-sm font-extrabold text-stone-900">
                    "{activeCombinationLabel}"
                  </span>
                  <span className="text-xs text-stone-600">
                    ({filteredArticles.length}건 검색됨)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleApplyCombination(filter.relationship, filter.ageGroup, filter.budget, filter.occasion)}
                    className="text-xs font-bold text-amber-900 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>이 조합 전용 가이드로 보기</span>
                  </button>
                  <button
                    onClick={() => setFilter(INITIAL_FILTER)}
                    className="text-xs text-stone-600 hover:text-stone-900 flex items-center gap-1 ml-2 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>필터 해제</span>
                  </button>
                </div>
              </div>
            )}

            {/* Articles Grid */}
            {filteredArticles.length > 0 ? (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredArticles.slice(0, visibleCount).map((article) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      onSelect={handleArticleClick}
                    />
                  ))}
                </div>

                {/* Load More Pagination */}
                {visibleCount < filteredArticles.length && (
                  <div className="mt-10 text-center">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + 6)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-stone-300 bg-white text-xs md:text-sm font-bold text-stone-800 hover:bg-stone-50 hover:border-stone-400 transition-all shadow-xs active:scale-95 cursor-pointer"
                    >
                      <span>더 많은 선물 아티클 불러오기</span>
                      <span className="text-stone-600 font-normal">
                        ({visibleCount} / {filteredArticles.length})
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Empty State with reset */
              <div className="my-16 text-center rounded-2xl border border-dashed border-stone-300 bg-white p-12">
                <div className="mx-auto w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mb-3">
                  <Search className="h-6 w-6" />
                </div>
                <h4 className="text-base font-bold text-stone-900">
                  선택하신 조건에 해당하는 아티클이 없습니다
                </h4>
                <p className="mt-1 text-xs text-stone-600 max-w-md mx-auto">
                  필터 조건을 변경하거나 맞춤 선물 파인더를 통해 추천 선물을 확인해보세요.
                </p>
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setFilter(INITIAL_FILTER)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>필터 초기화</span>
                  </button>
                  <button
                    onClick={() => setIsGeneratorOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-xs font-bold hover:bg-amber-100 transition-colors cursor-pointer"
                  >
                    <Gift className="h-3.5 w-3.5 text-amber-700" />
                    <span>선물 파인더 열기</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        {/* 쿠팡 배너 하단 전역 (모든 페이지, 푸터 위) */}
        <CoupangBanner position="bottom" />
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenSeoInspector={() => setIsSeoInspectorOpen(true)}
      />

      {/* Floating Action Buttons: Quick Gift Finder & Travel Gifts */}
      <div className="fixed bottom-6 right-4 sm:right-6 z-30 flex flex-col items-end gap-2.5">
        <button
          onClick={handleOpenTravelGifts}
          className="group flex items-center gap-2 rounded-full bg-amber-800 hover:bg-amber-900 px-4 py-2.5 text-xs md:text-sm font-bold text-white shadow-lg transition-all active:scale-95 cursor-pointer border border-amber-700 backdrop-blur-sm"
          title="여행선물 바로가기"
        >
          <Plane className="h-3.5 w-3.5 text-amber-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          <span>여행선물 바로가기</span>
        </button>

        <button
          onClick={() => setIsGeneratorOpen(true)}
          className="group flex items-center gap-2.5 rounded-full bg-stone-950 px-5 py-3 text-xs md:text-sm font-bold text-white shadow-xl hover:bg-amber-950 transition-all active:scale-95 cursor-pointer border border-stone-800"
          title="맞춤선물 찾기 파인더"
        >
          <Compass className="h-4 w-4 text-amber-400 group-hover:scale-110 transition-transform" />
          <span>맞춤선물 찾기</span>
        </button>
      </div>

      {/* Modals */}
      <CombinationGeneratorModal
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
        onApplyCombination={handleApplyCombination}
        onOpenArticle={handleArticleClick}
        allArticles={articles}
      />

      <SeoInspectorModal
        isOpen={isSeoInspectorOpen}
        onClose={() => setIsSeoInspectorOpen(false)}
        currentArticle={selectedArticle}
        currentFilter={filter}
      />

      <NewArticleEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onAddArticle={handleAddNewArticle}
      />
    </div>
  );
}
