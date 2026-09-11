import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Compass, 
  ArrowRight, 
  Copy, 
  Check, 
  Gift, 
  Tag, 
  SlidersHorizontal,
  ChevronDown,
  ShoppingBag
} from 'lucide-react';
import { RelationshipCategory, AgeGroupCategory, BudgetCategory, OccasionCategory, Article } from '../types';
import { RELATIONSHIP_OPTIONS, AGE_GROUP_OPTIONS, BUDGET_OPTIONS, OCCASION_OPTIONS, generateCombinationSeo } from '../data/categories';
import { POPULAR_COMBINATIONS, PresetCombination } from '../data/popularCombinations';

interface CombinationGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyCombination: (rel: RelationshipCategory, age: AgeGroupCategory, budget: BudgetCategory, occ: OccasionCategory) => void;
  onOpenArticle: (article: Article) => void;
  allArticles: Article[];
}

export const CombinationGeneratorModal: React.FC<CombinationGeneratorModalProps> = ({
  isOpen,
  onClose,
  onApplyCombination,
  onOpenArticle,
  allArticles,
}) => {
  const [selectedRel, setSelectedRel] = useState<RelationshipCategory>('연인');
  const [selectedAge, setSelectedAge] = useState<AgeGroupCategory>('30대');
  const [selectedBudget, setSelectedBudget] = useState<BudgetCategory>('5만원대');
  const [selectedOcc, setSelectedOcc] = useState<OccasionCategory>('생일');
  const [showSeoDetails, setShowSeoDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const seo = generateCombinationSeo(selectedRel, selectedAge, selectedBudget, selectedOcc);

  // Find matching articles
  const matchedArticles = allArticles.filter(
    (a) =>
      (a.categories.relationship === selectedRel || selectedRel === '전체') &&
      (a.categories.ageGroup === selectedAge || selectedAge === '전체') &&
      (a.categories.budget === selectedBudget || selectedBudget === '전체') &&
      (a.categories.occasion === selectedOcc || selectedOcc === '전체')
  );

  const handleApplyPreset = (preset: PresetCombination) => {
    setSelectedRel(preset.query.relationship);
    setSelectedAge(preset.query.ageGroup);
    setSelectedBudget(preset.query.budget);
    setSelectedOcc(preset.query.occasion);
  };

  const handleCopySeoTitle = () => {
    navigator.clipboard.writeText(`${seo.metaTitle}\n${seo.metaDescription}\n${seo.canonicalUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExploreNow = () => {
    onApplyCombination(selectedRel, selectedAge, selectedBudget, selectedOcc);
    onClose();
  };

  const currentSummaryPhrase = `${selectedAge} ${selectedRel}을(를) 위한 ${selectedOcc}선물 (${selectedBudget})`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div 
        id="gift-finder-modal"
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-6 md:p-8 shadow-2xl border border-stone-200"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-900 text-amber-200 shadow-sm">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-extrabold text-stone-900">
                선물저널 맞춤 선물 파인더
              </h3>
              <p className="text-xs md:text-sm text-stone-600">
                누구에게 전하는 선물인지 선택하시면 최적의 추천 컬렉션을 찾아드립니다.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Popular Preset Quick Picks */}
        <div className="mb-6">
          <p className="text-xs font-bold text-stone-600 mb-2 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-700" />
            독자들이 가장 많이 찾는 추천 테마
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {POPULAR_COMBINATIONS.slice(0, 4).map((p) => (
              <button
                key={p.id}
                onClick={() => handleApplyPreset(p)}
                className="text-left p-2.5 rounded-xl border border-stone-200 hover:border-amber-700/60 hover:bg-amber-50/50 transition-all text-xs flex items-center justify-between gap-2 cursor-pointer bg-white"
              >
                <div>
                  <div className="font-bold text-stone-900">{p.title}</div>
                  <div className="text-[11px] text-stone-500">{p.searchVolumeHint}</div>
                </div>
                <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-md shrink-0">
                  {p.badge}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 4 Step Selector Cards */}
        <div className="space-y-4 mb-6 p-4 md:p-5 rounded-2xl bg-stone-50 border border-stone-200/90">
          {/* 1. 관계 */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">
              1. 누구에게 선물하시나요?
            </label>
            <div className="flex flex-wrap gap-1.5">
              {RELATIONSHIP_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedRel(opt.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedRel === opt.name
                      ? 'bg-amber-900 text-white shadow-xs'
                      : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          </div>

          {/* 2. 나이대 */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">
              2. 받는 분의 연령대는 어떻게 되나요?
            </label>
            <div className="flex flex-wrap gap-1.5">
              {AGE_GROUP_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedAge(opt.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedAge === opt.name
                      ? 'bg-amber-900 text-white shadow-xs'
                      : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          </div>

          {/* 3. 예산 */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">
              3. 생각 중인 예산대는 얼마인가요?
            </label>
            <div className="flex flex-wrap gap-1.5">
              {BUDGET_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedBudget(opt.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedBudget === opt.name
                      ? 'bg-amber-900 text-white shadow-xs'
                      : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          </div>

          {/* 4. 상황/시즌 */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1.5">
              4. 어떤 기념일이나 상황인가요?
            </label>
            <div className="flex flex-wrap gap-1.5">
              {OCCASION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedOcc(opt.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedOcc === opt.name
                      ? 'bg-amber-900 text-white shadow-xs'
                      : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Curation Outcome Card */}
        <div className="mb-6 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/80 to-stone-50 p-5 shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-700" />
              맞춤 큐레이션 결과
            </span>
            <span className="text-[11px] text-stone-500 font-medium">
              추천 아티클 {matchedArticles.length}건 준비됨
            </span>
          </div>

          <h4 className="text-base md:text-lg font-black text-stone-950 font-serif">
            {currentSummaryPhrase}
          </h4>

          <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
            {selectedRel}에게 전하는 {selectedOcc} 선물로는 부담스럽지 않으면서도 
            정성과 취향이 돋보이는 {selectedBudget} 스몰 럭셔리 & 데일리 실용 아이템이 가장 이상적입니다.
          </p>

          <div className="mt-4 pt-4 border-t border-amber-200/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              onClick={() => setShowSeoDetails(!showSeoDetails)}
              className="text-[11px] font-bold text-stone-500 hover:text-stone-800 flex items-center gap-1 text-left"
            >
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showSeoDetails ? 'rotate-180' : ''}`} />
              <span>{showSeoDetails ? 'SEO 정보 접기' : '마케터용 SEO 정보 확인'}</span>
            </button>

            <button
              onClick={handleExploreNow}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-stone-950 px-5 py-2.5 text-xs md:text-sm font-bold text-white hover:bg-amber-900 transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <span>맞춤 큐레이션 컬렉션 보기</span>
              <ArrowRight className="h-4 w-4 text-amber-300" />
            </button>
          </div>

          {/* Collapsible SEO Inspector inside modal */}
          {showSeoDetails && (
            <div className="mt-4 pt-3 border-t border-stone-200 text-xs space-y-2 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-700">검색엔진 노출 메타 정보:</span>
                <button
                  onClick={handleCopySeoTitle}
                  className="text-[11px] text-amber-900 bg-white border border-amber-300 px-2 py-0.5 rounded font-medium flex items-center gap-1 hover:bg-amber-50"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? '복사됨' : '메타태그 복사'}</span>
                </button>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-stone-200 text-[11px] space-y-1">
                <div><span className="font-bold text-stone-500">Title:</span> <span className="text-stone-900">{seo.metaTitle}</span></div>
                <div><span className="font-bold text-stone-500">Desc:</span> <span className="text-stone-600">{seo.metaDescription}</span></div>
                <div><span className="font-bold text-stone-500">Canonical:</span> <span className="font-mono text-amber-900">{seo.canonicalUrl}</span></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
