import React, { useEffect, useId, useMemo, useState } from 'react';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import type { Article } from '../types';
import { AGE_GROUP_OPTIONS, BUDGET_OPTIONS, OCCASION_OPTIONS, RELATIONSHIP_OPTIONS } from '../data/categories';
import { searchArticles } from '../utils/articleSearch';

type AxisKey = 'occasion' | 'relationship' | 'age' | 'budget';

const AXES: { key: AxisKey; label: string; field: keyof Article['categories']; options: { name: string }[] }[] = [
  { key: 'occasion', label: '상황별', field: 'occasion', options: OCCASION_OPTIONS },
  { key: 'relationship', label: '관계별', field: 'relationship', options: RELATIONSHIP_OPTIONS },
  { key: 'age', label: '나이대별', field: 'ageGroup', options: AGE_GROUP_OPTIONS },
  { key: 'budget', label: '예산별', field: 'budget', options: BUDGET_OPTIONS },
];

const POST_TYPE_LABEL: Record<Article['postType'], string> = {
  curation: '큐레이션',
  insight: '인사이트',
  trend: '트렌드',
  guide: '가이드',
};

const SUGGESTION_LIMIT = 6;
const LATEST_LIMIT = 5;

function formatDate(iso: string) {
  const [, month, day] = iso.split('-').map(Number);
  return `${month}월 ${day}일`;
}

function primaryLabel(article: Article) {
  const { occasion, relationship } = article.categories;
  if (occasion && occasion !== '전체') return occasion;
  if (relationship && relationship !== '전체') return relationship;
  return POST_TYPE_LABEL[article.postType];
}

interface HomeSearchPanelProps {
  articles: Article[];
  committedQuery: string;
  onSubmitSearch: (query: string) => void;
  onSelectArticle: (article: Article) => void;
  onSelectCategory: (axis: AxisKey, value: string) => void;
  onShowAll: () => void;
}

export const HomeSearchPanel: React.FC<HomeSearchPanelProps> = ({
  articles,
  committedQuery,
  onSubmitSearch,
  onSelectArticle,
  onSelectCategory,
  onShowAll,
}) => {
  const inputId = useId();
  const listboxId = useId();
  const [query, setQuery] = useState(committedQuery);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [activeAxis, setActiveAxis] = useState<AxisKey>('occasion');

  // 카테고리 클릭·필터 초기화처럼 바깥에서 검색어가 바뀌면 입력창도 따라간다.
  useEffect(() => {
    setQuery(committedQuery);
  }, [committedQuery]);

  const trimmed = query.trim();
  const results = useMemo(() => (trimmed ? searchArticles(articles, trimmed) : []), [articles, trimmed]);
  const suggestions = results.slice(0, SUGGESTION_LIMIT);
  const showDropdown = open && trimmed.length > 0;

  const latest = useMemo(
    () =>
      articles
        .map((article, index) => ({ article, index }))
        .sort((a, b) => b.article.publishedAt.localeCompare(a.article.publishedAt) || a.index - b.index)
        .slice(0, LATEST_LIMIT)
        .map(({ article }) => article),
    [articles],
  );

  const axisChips = useMemo(
    () =>
      AXES.map((axis) => {
        const counts = new Map<string, number>();
        for (const article of articles) {
          const value = article.categories[axis.field];
          if (value && value !== '전체') counts.set(value, (counts.get(value) ?? 0) + 1);
        }
        const chips = axis.options
          .map((option, order) => ({ name: option.name, count: counts.get(option.name) ?? 0, order }))
          .filter((chip) => chip.count > 0)
          .sort((a, b) => b.count - a.count || a.order - b.order);
        return { ...axis, chips };
      }),
    [articles],
  );
  const currentAxis = axisChips.find((axis) => axis.key === activeAxis) ?? axisChips[0];

  const closeDropdown = () => {
    setOpen(false);
    setActiveIndex(-1);
  };

  const commit = () => {
    if (!trimmed) return;
    closeDropdown();
    onSubmitSearch(trimmed);
  };

  const openArticle = (article: Article) => {
    closeDropdown();
    onSelectArticle(article);
  };

  const clear = () => {
    setQuery('');
    closeDropdown();
    if (committedQuery) onSubmitSearch('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const highlighted = showDropdown && activeIndex >= 0 ? suggestions[activeIndex] : undefined;
    if (highlighted) openArticle(highlighted);
    else commit();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === 'Escape') {
      closeDropdown();
    }
  };

  return (
    <section
      aria-label="글 검색과 카테고리별 글 수"
      className="mb-8 rounded-2xl border border-stone-200/90 bg-white p-5 md:p-6 shadow-[0_2px_16px_-4px_rgba(0,0,0,0.04)]"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="min-w-0 md:col-span-7">
          <form role="search" onSubmit={handleSubmit} className="relative">
            <label htmlFor={inputId} className="sr-only">
              선물저널 글 검색
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
              <input
                id={inputId}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpen(true);
                  setActiveIndex(-1);
                }}
                onFocus={() => setOpen(true)}
                onBlur={closeDropdown}
                onKeyDown={handleKeyDown}
                placeholder="예: 칠순 답례품, 남친 생일"
                autoComplete="off"
                enterKeyHint="search"
                role="combobox"
                aria-expanded={showDropdown}
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={showDropdown && activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined}
                className={`h-12 w-full rounded-xl border border-stone-300 bg-stone-50/60 pl-12 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-amber-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 md:h-14 md:text-base ${
                  query ? 'pr-[6.5rem] md:pr-28' : 'pr-[4.75rem] md:pr-20'
                }`}
              />
              {query && (
                <button
                  type="button"
                  onClick={clear}
                  aria-label="검색어 지우기"
                  className="absolute right-[4.5rem] top-1/2 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 md:right-20"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                className="absolute bottom-1.5 right-1.5 top-1.5 w-16 rounded-lg bg-stone-900 text-sm font-bold text-white transition-colors hover:bg-amber-900 active:scale-95 md:w-[4.5rem]"
              >
                검색
              </button>
            </div>

            {showDropdown && (
              <div
                onMouseDown={(e) => e.preventDefault()}
                className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-stone-200 bg-white shadow-lg"
              >
                {suggestions.length > 0 ? (
                  <>
                    <ul id={listboxId} role="listbox" aria-label="검색 결과 미리보기" className="max-h-80 overflow-y-auto py-1">
                      {suggestions.map((article, i) => (
                        <li
                          key={article.id}
                          id={`${listboxId}-${i}`}
                          role="option"
                          aria-selected={i === activeIndex}
                          onClick={() => openArticle(article)}
                          onMouseEnter={() => setActiveIndex(i)}
                          className={`cursor-pointer px-4 py-2.5 ${i === activeIndex ? 'bg-amber-50' : ''}`}
                        >
                          <p className="line-clamp-1 text-sm font-semibold text-stone-900">{article.title}</p>
                          <p className="mt-0.5 text-[11px] text-stone-500">
                            {primaryLabel(article)} · {formatDate(article.publishedAt)}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={commit}
                      className="flex w-full items-center justify-between border-t border-stone-100 bg-stone-50 px-4 py-2.5 text-xs font-bold text-amber-900 hover:bg-amber-50"
                    >
                      <span>
                        '{trimmed}' 검색 결과 {results.length}편 모두 보기
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <p className="px-4 py-4 text-sm text-stone-600">
                    '{trimmed}'에 맞는 글이 아직 없어요. 다른 단어로 찾아보세요.
                  </p>
                )}
              </div>
            )}
          </form>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-stone-600">
            <button type="button" onClick={onShowAll} className="group inline-flex items-baseline gap-1.5">
              <span>전체 글</span>
              <span className="font-editorial text-xl font-black tabular-nums text-stone-950 group-hover:text-amber-900">
                {articles.length}
              </span>
              <span className="font-semibold text-stone-800">편</span>
            </button>
            {latest[0] && (
              <span className="text-xs text-stone-500">최근 업데이트 {formatDate(latest[0].publishedAt)}</span>
            )}
          </div>

          <div className="mt-4">
            <div role="tablist" aria-label="카테고리 기준" className="flex gap-1 border-b border-stone-100">
              {axisChips.map((axis) => (
                <button
                  key={axis.key}
                  type="button"
                  role="tab"
                  aria-selected={axis.key === activeAxis}
                  onClick={() => setActiveAxis(axis.key)}
                  className={`-mb-px border-b-2 px-2.5 py-1.5 text-xs font-bold transition-colors ${
                    axis.key === activeAxis
                      ? 'border-amber-900 text-stone-950'
                      : 'border-transparent text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {axis.label}
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pt-3 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {currentAxis.chips.map((chip) => (
                <button
                  key={chip.name}
                  type="button"
                  onClick={() => onSelectCategory(currentAxis.key, chip.name)}
                  title={`${chip.name} 글 ${chip.count}편 보기`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition-colors hover:border-amber-700/60 hover:bg-amber-50 hover:text-amber-950"
                >
                  <span>{chip.name}</span>
                  <span className="font-bold tabular-nums text-amber-900">{chip.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-stone-100 pt-5 md:col-span-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
          <div className="mb-2 flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-amber-800" />
            <h2 className="text-sm font-extrabold text-stone-900">최신 글</h2>
          </div>
          <ol>
            {latest.map((article, i) => (
              <li key={article.id} className={i >= 3 ? 'hidden md:block' : undefined}>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="group flex w-full items-start gap-3 rounded-lg px-1 py-2 text-left transition-colors hover:bg-stone-50"
                >
                  <span className="font-masthead w-5 shrink-0 pt-0.5 text-xs font-bold tabular-nums text-amber-900/70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-2 block text-sm font-semibold leading-snug text-stone-900 group-hover:text-amber-900">
                      {article.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-stone-500">
                      {formatDate(article.publishedAt)} · {primaryLabel(article)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
