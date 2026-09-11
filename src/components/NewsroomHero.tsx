import React from 'react';
import { Sparkles, TrendingUp, Clock, ArrowRight, Bookmark, Compass } from 'lucide-react';
import { Article } from '../types';

interface NewsroomHeroProps {
  featuredArticle: Article;
  sideArticles: Article[];
  onSelectArticle: (article: Article) => void;
  onOpenGenerator: () => void;
}

export const NewsroomHero: React.FC<NewsroomHeroProps> = ({
  featuredArticle,
  sideArticles,
  onSelectArticle,
  onOpenGenerator,
}) => {
  return (
    <section className="mb-10">
      {/* Editorial Ticker Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-900/10 bg-amber-50/60 px-4 py-2.5 text-xs text-amber-950">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 rounded bg-amber-900 px-2 py-0.5 font-bold text-amber-50 text-[11px]">
            <Sparkles className="h-3 w-3" />
            에디터 노트
          </span>
          <span className="font-medium">
            2026 선물 키워드: "스몰 럭셔리"와 실패 없는 "취향 존중형 큐레이션"의 시대
          </span>
        </div>
        <button
          onClick={onOpenGenerator}
          className="inline-flex items-center gap-1 font-bold text-amber-900 hover:text-amber-700 hover:underline transition-colors cursor-pointer"
        >
          <Compass className="h-3.5 w-3.5" />
          <span>맞춤 선물 파인더 바로가기</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* Main Magazine Split Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Big Lead Story (7 cols) */}
        <div 
          id="newsroom-lead-story"
          onClick={() => onSelectArticle(featuredArticle)}
          className="group lg:col-span-7 flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 md:p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.12)] transition-all cursor-pointer overflow-hidden"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 px-3 py-1 text-xs font-bold text-amber-900 border border-amber-200">
                <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                선물저널 커버 스토리
              </span>
              <span className="text-xs text-stone-600 font-medium">
                {featuredArticle.publishedAt} 발행
              </span>
            </div>

            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-5 bg-stone-100">
              <img
                src={featuredArticle.coverImage}
                alt={featuredArticle.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
              
              {/* Overlay Tags */}
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                <span className="bg-black/75 backdrop-blur-md text-white px-2.5 py-1 rounded text-xs font-bold">
                  {featuredArticle.categories.relationship} · {featuredArticle.categories.ageGroup} · {featuredArticle.categories.budget}
                </span>
                {featuredArticle.products.length > 0 && (
                  <span className="bg-amber-600 text-white px-2.5 py-1 rounded text-xs font-bold">
                    검증 아이템 {featuredArticle.products.length}선 수록
                  </span>
                )}
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 leading-tight group-hover:text-amber-900 transition-colors">
              {featuredArticle.title}
            </h2>

            <p className="mt-3 text-sm md:text-base text-stone-600 leading-relaxed line-clamp-3">
              {featuredArticle.excerpt}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={featuredArticle.author.avatar}
                alt={featuredArticle.author.name}
                className="h-8 w-8 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-xs font-bold text-stone-800">{featuredArticle.author.name}</p>
                <p className="text-[11px] text-stone-600">{featuredArticle.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-xs font-bold text-stone-900 group-hover:translate-x-1 transition-transform">
              <span>기사 전문 읽기</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* Right: Trend & Editorial Picks (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)]">
          <div>
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-rose-600" />
                <h3 className="text-base font-extrabold text-stone-900 tracking-tight">
                  지금 많이 찾는 키워드 아티클
                </h3>
              </div>
              <span className="text-xs font-bold text-stone-600">
                실시간 랭킹
              </span>
            </div>

            <div className="space-y-4 divide-y divide-stone-100">
              {sideArticles.map((art, idx) => (
                <div
                  key={art.id}
                  onClick={() => onSelectArticle(art)}
                  className="group flex gap-4 pt-3.5 first:pt-0 cursor-pointer"
                >
                  <span className="text-xl font-black text-amber-900/30 group-hover:text-amber-900 transition-colors w-6 shrink-0">
                    0{idx + 1}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 mb-1">
                      <span>{art.categories.relationship || '매거진'}</span>
                      {art.categories.budget && <span>· {art.categories.budget}</span>}
                      {art.categories.occasion && <span>· {art.categories.occasion}</span>}
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 group-hover:text-amber-900 transition-colors line-clamp-2 leading-snug">
                      {art.title}
                    </h4>
                    <p className="mt-1 text-xs text-stone-600 line-clamp-1">
                      {art.excerpt}
                    </p>
                    <div className="mt-2 flex items-center gap-3 text-[11px] text-stone-600">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {art.readTimeMinutes}분 읽기
                      </span>
                      <span>조회 {art.viewCount.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-stone-100">
                    <img
                      src={art.coverImage}
                      alt={art.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick CTA Box */}
          <div className="mt-6 rounded-xl bg-stone-900 p-4 text-white">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                  팁스피디아 서브도메인 프로젝트
                </p>
                <p className="mt-0.5 text-sm font-bold">
                  원하는 선물 조합 키워드를 직접 빌드해보세요
                </p>
              </div>
              <button
                onClick={onOpenGenerator}
                className="shrink-0 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-stone-950 hover:bg-amber-400 transition-colors shadow-sm"
              >
                조합기 열기
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
