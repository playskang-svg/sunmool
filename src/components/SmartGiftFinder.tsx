import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  ArrowRight, 
  Gift, 
  SlidersHorizontal, 
  Check,
  ChevronDown
} from 'lucide-react';
import { RelationshipCategory, AgeGroupCategory, BudgetCategory, OccasionCategory } from '../types';
import { RELATIONSHIP_OPTIONS, AGE_GROUP_OPTIONS, BUDGET_OPTIONS, OCCASION_OPTIONS } from '../data/categories';
import { POPULAR_COMBINATIONS, PresetCombination } from '../data/popularCombinations';

interface SmartGiftFinderProps {
  onSearch: (rel: RelationshipCategory, age: AgeGroupCategory, budget: BudgetCategory, occ: OccasionCategory) => void;
  onSelectPreset: (preset: PresetCombination) => void;
}

export const SmartGiftFinder: React.FC<SmartGiftFinderProps> = ({
  onSearch,
  onSelectPreset,
}) => {
  const [age, setAge] = useState<AgeGroupCategory>('30대');
  const [rel, setRel] = useState<RelationshipCategory>('연인');
  const [budget, setBudget] = useState<BudgetCategory>('5만원대');
  const [occ, setOcc] = useState<OccasionCategory>('생일');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(rel, age, budget, occ);
  };

  return (
    <div 
      id="smart-gift-finder"
      className="mb-10 rounded-2xl border border-amber-900/20 bg-gradient-to-br from-[#FFFDF8] via-[#FAF7EE] to-[#F5EFE1] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
    >
      {/* Title & Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-900 text-amber-200">
            <Gift className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base md:text-lg font-black text-stone-900 tracking-tight">
                스마트 선물 파인더
              </h3>
              <span className="rounded-full bg-amber-900/10 px-2 py-0.5 text-[11px] font-bold text-amber-900 border border-amber-900/20">
                맞춤 큐레이션
              </span>
            </div>
            <p className="text-xs text-stone-600 mt-0.5">
              조건을 선택하시면 에디터가 검증한 실속 & 감성 선물 리스트를 찾아드립니다
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-stone-500 font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
          <span>선물저널 큐레이션 4,800+ 리뷰 분석 데이터 기반</span>
        </div>
      </div>

      {/* Interactive Mad-Libs / Natural Sentence Picker */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl border border-stone-200/80 bg-white/95 p-5 md:p-6 shadow-xs">
          <p className="text-sm md:text-base text-stone-700 leading-loose md:leading-loose">
            나는{' '}
            {/* Age Dropdown */}
            <span className="inline-block relative my-1">
              <select
                value={age}
                onChange={(e) => setAge(e.target.value as AgeGroupCategory)}
                className="appearance-none font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg px-3 py-1.5 pr-7 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-900 cursor-pointer transition-colors"
              >
                {AGE_GROUP_OPTIONS.map((item) => (
                  <option key={item.id} value={item.name}>{item.name}</option>
                ))}
              </select>
              <ChevronDown className="h-3.5 w-3.5 text-amber-800 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </span>
            {' '}나이대의{' '}
            {/* Relationship Dropdown */}
            <span className="inline-block relative my-1">
              <select
                value={rel}
                onChange={(e) => setRel(e.target.value as RelationshipCategory)}
                className="appearance-none font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg px-3 py-1.5 pr-7 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-900 cursor-pointer transition-colors"
              >
                {RELATIONSHIP_OPTIONS.map((item) => (
                  <option key={item.id} value={item.name}>{item.name}</option>
                ))}
              </select>
              <ChevronDown className="h-3.5 w-3.5 text-amber-800 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </span>
            {' '}에게 줄{' '}
            {/* Budget Dropdown */}
            <span className="inline-block relative my-1">
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value as BudgetCategory)}
                className="appearance-none font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg px-3 py-1.5 pr-7 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-900 cursor-pointer transition-colors"
              >
                {BUDGET_OPTIONS.map((item) => (
                  <option key={item.id} value={item.name}>{item.name}</option>
                ))}
              </select>
              <ChevronDown className="h-3.5 w-3.5 text-amber-800 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </span>
            {' '}예산의{' '}
            {/* Occasion Dropdown */}
            <span className="inline-block relative my-1">
              <select
                value={occ}
                onChange={(e) => setOcc(e.target.value as OccasionCategory)}
                className="appearance-none font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg px-3 py-1.5 pr-7 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-amber-900 cursor-pointer transition-colors"
              >
                {OCCASION_OPTIONS.map((item) => (
                  <option key={item.id} value={item.name}>{item.name} 선물</option>
                ))}
              </select>
              <ChevronDown className="h-3.5 w-3.5 text-amber-800 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </span>
            {' '}을(를) 찾고 있어요.
          </p>
        </div>

        {/* Submit & Popular Quick Chips */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          {/* Quick preset links */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-stone-500 font-bold flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-amber-700" />
              추천 테마:
            </span>
            {POPULAR_COMBINATIONS.slice(0, 3).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPreset(p)}
                className="rounded-full bg-white px-2.5 py-1 text-stone-700 border border-stone-200 hover:border-amber-700/60 hover:text-amber-950 transition-colors text-xs font-medium cursor-pointer"
              >
                {p.title}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-stone-950 px-6 py-3 text-xs md:text-sm font-bold text-white hover:bg-amber-900 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <span>맞춤 선물 컬렉션 보기</span>
            <ArrowRight className="h-4 w-4 text-amber-300" />
          </button>
        </div>
      </form>
    </div>
  );
};
