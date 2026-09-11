import React from 'react';
import { Clock, Eye, ShoppingBag, Sparkles, ArrowUpRight } from 'lucide-react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onSelect: (article: Article) => void;
  variant?: 'standard' | 'compact' | 'featured-side';
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onSelect, variant = 'standard' }) => {
  const isCuration = article.postType === 'curation';
  const hasProducts = article.products && article.products.length > 0;

  if (variant === 'featured-side') {
    return (
      <article
        id={`article-card-${article.id}`}
        onClick={() => onSelect(article)}
        className="group flex gap-4 cursor-pointer py-3.5 border-b border-stone-200/70 last:border-0 hover:bg-stone-50/50 p-2 rounded-lg transition-colors"
      >
        <div className="relative w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-stone-100">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col justify-between flex-1 min-w-0">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 mb-1">
              <span>{article.categories.relationship || '큐레이션'}</span>
              <span>·</span>
              <span>{article.categories.budget || '인사이트'}</span>
            </div>
            <h4 className="text-sm font-bold text-stone-900 line-clamp-2 leading-snug group-hover:text-amber-900">
              {article.title}
            </h4>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-stone-400 mt-1">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readTimeMinutes}분
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {article.viewCount.toLocaleString()}
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      id={`article-card-${article.id}`}
      onClick={() => onSelect(article)}
      className="group flex flex-col bg-white rounded-xl border border-stone-200/80 overflow-hidden shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1 cursor-pointer"
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        
        {/* Category Overlay Pills */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {article.isEditorPick && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-900/90 text-amber-100 backdrop-blur-sm shadow-sm">
              <Sparkles className="w-3 h-3" />
              에디터 픽
            </span>
          )}
          {article.postType === 'trend' && (
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-stone-900/90 text-white backdrop-blur-sm">
              트렌드 리포트
            </span>
          )}
          {article.postType === 'guide' && (
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-900/90 text-emerald-100 backdrop-blur-sm">
              에티켓 가이드
            </span>
          )}
        </div>

        {hasProducts && (
          <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-bold text-stone-800 shadow-sm flex items-center gap-1">
            <ShoppingBag className="w-3 h-3 text-amber-700" />
            아이템 {article.products.length}선
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          {/* Combinations tag trail */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-amber-800 font-medium mb-2.5">
            {article.categories.ageGroup && article.categories.ageGroup !== '전체' && (
              <span className="bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/50">
                {article.categories.ageGroup}
              </span>
            )}
            {article.categories.relationship && article.categories.relationship !== '전체' && (
              <span className="bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/50">
                {article.categories.relationship}
              </span>
            )}
            {article.categories.budget && article.categories.budget !== '전체' && (
              <span className="bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/50">
                {article.categories.budget}
              </span>
            )}
            {article.categories.occasion && article.categories.occasion !== '전체' && (
              <span className="bg-amber-50/80 px-2 py-0.5 rounded border border-amber-200/50">
                {article.categories.occasion}
              </span>
            )}
          </div>

          <h3 className="text-base md:text-lg font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug line-clamp-2">
            {article.title}
          </h3>

          <p className="mt-2 text-xs md:text-sm text-stone-600 line-clamp-2 leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        {/* Footer Meta */}
        <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
          <div className="flex items-center gap-2">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-5 h-5 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="font-medium text-stone-700">{article.author.name.split(' ')[0]}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTimeMinutes}분 읽기
            </span>
            <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-stone-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </article>
  );
};
