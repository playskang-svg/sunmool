import React, { useState } from 'react';
import { Filter, RotateCcw, Search, Sparkles, SlidersHorizontal, ChevronDown, Check } from 'lucide-react';
import { FilterState, RelationshipCategory, AgeGroupCategory, BudgetCategory, OccasionCategory, PostType } from '../types';
import { RELATIONSHIP_OPTIONS, AGE_GROUP_OPTIONS, BUDGET_OPTIONS, OCCASION_OPTIONS } from '../data/categories';

interface CategoryFilterBarProps {
  filter: FilterState;
  onFilterChange: (newFilter: FilterState) => void;
  onReset: () => void;
  totalCount: number;
  onOpenSeoInspector: () => void;
}

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  filter,
  onFilterChange,
  onReset,
  totalCount,
  onOpenSeoInspector,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'relationship' | 'age' | 'budget' | 'occasion' | 'insight'>('all');

  const hasActiveFilters = 
    filter.relationship !== '전체' ||
    filter.ageGroup !== '전체' ||
    filter.budget !== '전체' ||
    filter.occasion !== '전체' ||
    filter.postType !== 'all' ||
    filter.searchQuery.trim() !== '';

  const handleRelationship = (rel: RelationshipCategory) => {
    onFilterChange({
      ...filter,
      relationship: filter.relationship === rel ? '전체' : rel,
    });
  };

  const handleAge = (age: AgeGroupCategory) => {
    onFilterChange({
      ...filter,
      ageGroup: filter.ageGroup === age ? '전체' : age,
    });
  };

  const handleBudget = (b: BudgetCategory) => {
    onFilterChange({
      ...filter,
      budget: filter.budget === b ? '전체' : b,
    });
  };

  const handleOccasion = (occ: OccasionCategory) => {
    onFilterChange({
      ...filter,
      occasion: filter.occasion === occ ? '전체' : occ,
    });
  };

  const handlePostType = (pt: PostType) => {
    onFilterChange({
      ...filter,
      postType: pt,
    });
  };

  return (
    <div id="category-filter-bar" className="mb-8 scroll-mt-40 md:scroll-mt-52 rounded-2xl border border-stone-200/90 bg-white p-5 md:p-6 shadow-[0_2px_16px_-4px_rgba(0,0,0,0.04)]">
      {/* Top Bar: Section Title + Search + Reset */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-900 text-white">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base md:text-lg font-bold text-stone-900">
              상세 조건 탐색 필터
            </h3>
            <p className="text-xs text-stone-600">
              관계 · 나이대 · 예산 · 상황 태그를 교차 선택하여 원하는 맞춤 추천을 찾으세요
            </p>
          </div>
        </div>

        {/* Search input & reset */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={filter.searchQuery}
              onChange={(e) => onFilterChange({ ...filter, searchQuery: e.target.value })}
              placeholder="예: 30대 남친, 집들이, 티세트..."
              className="w-full rounded-lg border border-stone-200 bg-stone-50/70 pl-9 pr-3 py-1.5 text-xs md:text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-700 transition-all"
            />
          </div>

          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-100 transition-colors shrink-0"
              title="필터 초기화"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>초기화</span>
            </button>
          )}
        </div>
      </div>

      {/* Axis Filter Grid */}
      <div className="space-y-4">
        {/* 1. 관계별 */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-xs font-extrabold text-stone-600 w-20 shrink-0">
            관계별
          </span>
          <div className="flex flex-wrap items-center gap-1.5 flex-1">
            <button
              onClick={() => onFilterChange({ ...filter, relationship: '전체' })}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filter.relationship === '전체'
                  ? 'bg-stone-900 text-white font-bold'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              전체
            </button>
            {RELATIONSHIP_OPTIONS.map((item) => {
              const isSelected = filter.relationship === item.name;
              return (
                <button
                  key={item.id}
                  onClick={() => handleRelationship(item.name)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-amber-900 text-white font-bold shadow-sm ring-2 ring-amber-900/30'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. 나이대별 */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-xs font-extrabold text-stone-600 w-20 shrink-0">
            나이대별
          </span>
          <div className="flex flex-wrap items-center gap-1.5 flex-1">
            <button
              onClick={() => onFilterChange({ ...filter, ageGroup: '전체' })}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filter.ageGroup === '전체'
                  ? 'bg-stone-900 text-white font-bold'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              전체
            </button>
            {AGE_GROUP_OPTIONS.map((item) => {
              const isSelected = filter.ageGroup === item.name;
              return (
                <button
                  key={item.id}
                  onClick={() => handleAge(item.name)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-amber-900 text-white font-bold shadow-sm ring-2 ring-amber-900/30'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. 예산별 */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-xs font-extrabold text-stone-600 w-20 shrink-0">
            예산별
          </span>
          <div className="flex flex-wrap items-center gap-1.5 flex-1">
            <button
              onClick={() => onFilterChange({ ...filter, budget: '전체' })}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filter.budget === '전체'
                  ? 'bg-stone-900 text-white font-bold'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              전체
            </button>
            {BUDGET_OPTIONS.map((item) => {
              const isSelected = filter.budget === item.name;
              return (
                <button
                  key={item.id}
                  onClick={() => handleBudget(item.name)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-amber-900 text-white font-bold shadow-sm ring-2 ring-amber-900/30'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. 시즌·상황별 */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-xs font-extrabold text-stone-600 w-20 shrink-0">
            시즌·상황별
          </span>
          <div className="flex flex-wrap items-center gap-1.5 flex-1">
            <button
              onClick={() => onFilterChange({ ...filter, occasion: '전체' })}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filter.occasion === '전체'
                  ? 'bg-stone-900 text-white font-bold'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              전체
            </button>
            {OCCASION_OPTIONS.map((item) => {
              const isSelected = filter.occasion === item.name;
              return (
                <button
                  key={item.id}
                  onClick={() => handleOccasion(item.name)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-amber-900 text-white font-bold shadow-sm ring-2 ring-amber-900/30'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter Summary & Post Type Bar */}
      <div className="mt-5 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-stone-500">콘텐츠 구분:</span>
          <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg">
            <button
              onClick={() => handlePostType('all')}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                filter.postType === 'all' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              전체글
            </button>
            <button
              onClick={() => handlePostType('curation')}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                filter.postType === 'curation' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              아이템 큐레이션
            </button>
            <button
              onClick={() => handlePostType('trend')}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                filter.postType === 'trend' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              트렌드 리포트
            </button>
            <button
              onClick={() => handlePostType('guide')}
              className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all ${
                filter.postType === 'guide' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              에티켓·가이드
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-stone-500">검색 결과:</span>
          <span className="font-extrabold text-stone-900 bg-stone-100 px-2 py-0.5 rounded">
            {totalCount}개 아티클
          </span>
        </div>
      </div>
    </div>
  );
};
