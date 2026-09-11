import React, { useMemo } from 'react';
import { 
  ArrowLeft, 
  Sparkles, 
  ShoppingBag, 
  ShieldCheck, 
  HeartHandshake, 
  Compass, 
  CheckCircle2, 
  Share2, 
  ChevronRight,
  TrendingUp,
  Tag
} from 'lucide-react';
import { Article, ProductItem, RelationshipCategory, AgeGroupCategory, BudgetCategory, OccasionCategory } from '../types';
import { ProductAffiliateCard } from './ProductAffiliateCard';
import { ArticleCard } from './ArticleCard';
import { BUDGET_OPTIONS, generateCombinationSeo } from '../data/categories';

interface CombinationLandingViewProps {
  relationship: RelationshipCategory;
  ageGroup: AgeGroupCategory;
  budget: BudgetCategory;
  occasion: OccasionCategory;
  matchedArticles: Article[];
  onBack: () => void;
  onSelectArticle: (article: Article) => void;
  onChangeBudget: (newBudget: BudgetCategory) => void;
  onOpenFinder: () => void;
}

export const CombinationLandingView: React.FC<CombinationLandingViewProps> = ({
  relationship,
  ageGroup,
  budget,
  occasion,
  matchedArticles,
  onBack,
  onSelectArticle,
  onChangeBudget,
  onOpenFinder,
}) => {
  // SEO title and meta preview
  const seo = generateCombinationSeo(relationship, ageGroup, budget, occasion);

  // Collect all unique products from matched articles
  const allCuratedProducts = useMemo(() => {
    const prods: ProductItem[] = [];
    const seenIds = new Set<string>();
    matchedArticles.forEach((art) => {
      art.products.forEach((p) => {
        if (!seenIds.has(p.id)) {
          seenIds.add(p.id);
          prods.push(p);
        }
      });
    });
    return prods;
  }, [matchedArticles]);

  const targetPhrase = `${ageGroup !== '전체' ? ageGroup + ' ' : ''}${relationship !== '전체' ? relationship + ' ' : ''}${occasion !== '전체' ? occasion + '선물 ' : '선물 '}${budget !== '전체' ? budget : ''}`.trim();

  return (
    <div id="combination-landing-view" className="max-w-5xl mx-auto pb-16">
      {/* Top Navigation Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/60 pb-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-stone-600 hover:text-stone-950 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>전체 피드로 돌아가기</span>
        </button>

        <button
          onClick={onOpenFinder}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 text-xs font-bold hover:bg-amber-100 transition-colors cursor-pointer"
        >
          <Compass className="h-3.5 w-3.5 text-amber-700" />
          <span>다른 조건으로 다시 찾기</span>
        </button>
      </div>

      {/* Top Affiliate Disclosure Notice (공정위 권고 기준 상단 고지) */}
      <div className="mb-6 flex items-start sm:items-center gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/80 px-4 py-3 text-xs text-amber-950 shadow-xs">
        <span className="shrink-0 rounded-md bg-amber-900 px-2 py-0.5 text-[11px] font-bold text-amber-50">
          제휴 고지
        </span>
        <p className="leading-relaxed">
          본 페이지에 수록된 상품 링크를 통해 구매가 이루어질 경우, 제휴마케팅 활동의 일환으로 일정액의 수수료가 발생할 수 있습니다. (구매자에게 추가 비용은 전혀 발생하지 않습니다.)
        </p>
      </div>

      {/* Breadcrumb Trail */}
      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
        <button onClick={onBack} className="hover:underline">선물저널</button>
        <ChevronRight className="h-3 w-3 text-stone-400" />
        <span>맞춤 선물 큐레이션</span>
        <ChevronRight className="h-3 w-3 text-stone-400" />
        <span className="font-bold text-stone-900">{targetPhrase}</span>
      </nav>

      {/* Editorial Combination Hero Header */}
      <div className="mb-10 rounded-2xl border border-stone-200 bg-white p-6 md:p-10 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)]">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
            <Sparkles className="h-3.5 w-3.5 text-amber-700" />
            선물저널 큐레이션 가이드
          </span>
          <span className="text-xs text-stone-600">
            tipspedia.kr 파트너스 검증
          </span>
        </div>

        <h1 className="text-2xl md:text-4xl font-extrabold text-stone-950 leading-tight tracking-tight font-serif">
          {targetPhrase} 베스트 큐레이션
        </h1>

        <p className="mt-3 text-sm md:text-base text-stone-600 leading-relaxed max-w-3xl">
          선물저널 에디터팀이 실제 선물 만족도, 브랜드 평판, 가성비 및 품격을 종합 분석하여 엄선한 
          추천 상품과 최적의 구매 팁을 소개합니다.
        </p>

        {/* Quick Alternative Budget Switching Pills */}
        <div className="mt-6 pt-5 border-t border-stone-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-extrabold text-stone-600 mr-1">다른 예산대 비교:</span>
          {BUDGET_OPTIONS.map((b) => {
            const isSelected = budget === b.name;
            return (
              <button
                key={b.id}
                onClick={() => onChangeBudget(b.name)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-900 text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {b.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Buying Checkpoints Card */}
      <div className="mb-10 rounded-xl bg-stone-900 text-white p-6 md:p-8">
        <h3 className="text-base font-bold text-amber-300 flex items-center gap-2 mb-3">
          <ShieldCheck className="h-5 w-5" />
          에디터가 제안하는 이 조합의 핵심 공략법
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm text-stone-300">
          <div className="p-3.5 rounded-lg bg-stone-800/80 border border-stone-700">
            <span className="text-amber-400 font-bold block mb-1">01. 부담 없는 스몰 럭셔리</span>
            <p className="text-stone-300 text-xs leading-relaxed">
              너무 비싸지 않으면서도 받는 순간 기분 좋은 브랜드 가치를 전달하는 소모품이 안전합니다.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-stone-800/80 border border-stone-700">
            <span className="text-amber-400 font-bold block mb-1">02. 매일 쓰는 데일리 실용성</span>
            <p className="text-stone-300 text-xs leading-relaxed">
              사물함에 방치되는 선물 대신 오피스나 집에서 매일 마주치는 아이템이 만족도를 극대화합니다.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-stone-800/80 border border-stone-700">
            <span className="text-amber-400 font-bold block mb-1">03. 실패 없는 패키징</span>
            <p className="text-stone-300 text-xs leading-relaxed">
              상자를 여는 순간의 시각적 즐거움과 브랜드 쇼핑백 유무를 미리 체크하세요.
            </p>
          </div>
        </div>
      </div>

      {/* Direct Curated Product Affiliate Cards */}
      {allCuratedProducts.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-amber-900" />
              <h2 className="text-xl md:text-2xl font-black text-stone-900">
                실시간 추천 아이템 큐레이션 ({allCuratedProducts.length}선)
              </h2>
            </div>
            <span className="text-xs text-stone-500 hidden sm:inline">
              최저가 실시간 비교 가능
            </span>
          </div>

          <div className="space-y-6">
            {allCuratedProducts.map((prod, idx) => (
              <ProductAffiliateCard
                key={prod.id}
                product={prod}
                rankIndex={idx}
              />
            ))}
          </div>
        </section>
      )}

      {/* Relevant Deep-Dive Magazine Articles */}
      {matchedArticles.length > 0 && (
        <section className="mt-12 pt-8 border-t border-stone-200">
          <h2 className="text-xl md:text-2xl font-black text-stone-900 mb-2">
            관련 심층 아티클 & 매거진 칼럼
          </h2>
          <p className="text-xs md:text-sm text-stone-600 mb-6">
            선택하신 조건과 관련된 선물저널 에디터들의 분석 기사입니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedArticles.map((art) => (
              <ArticleCard
                key={art.id}
                article={art}
                onSelect={onSelectArticle}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
