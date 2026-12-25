import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Clock, 
  Eye, 
  Share2, 
  Bookmark, 
  Check, 
  ExternalLink, 
  Calendar, 
  Tag, 
  Sparkles, 
  Info,
  ChevronRight,
  Printer,
  ShieldCheck,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { Article } from '../types';
import { ProductAffiliateCard } from './ProductAffiliateCard';
import { CoupangBanner } from './CoupangBanner';
import { AFFILIATE_DISCLOSURE } from '../data/affiliate/catalog';

interface ArticleDetailViewProps {
  article: Article;
  onBack: () => void;
  onSelectRelated: (article: Article) => void;
  onSelectSlug: (slug: string) => void;
  relatedArticles: Article[];
  onOpenSeoInspector: () => void;
}

// 새 탭 열기(⌘/Ctrl·가운데 클릭)는 브라우저에 맡기고, 일반 클릭만 앱 안에서 넘긴다.
const isPlainClick = (e: React.MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

const cardLabel = (a: Article) =>
  [a.categories.occasion, a.categories.relationship, a.categories.budget]
    .filter((v) => v && v !== '전체')
    .slice(0, 2)
    .join(' · ');

export const ArticleDetailView: React.FC<ArticleDetailViewProps> = ({
  article,
  onBack,
  onSelectRelated,
  onSelectSlug,
  relatedArticles,
  onOpenSeoInspector,
}) => {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(`https://present.tipspedia.kr/article/${article.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id={`article-view-${article.slug}`} className="max-w-4xl mx-auto pb-16">
      {/* Top Bar: Back & Utility */}
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-stone-200/60 pb-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-stone-600 hover:text-stone-950 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>선물저널 홈으로 돌아가기</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setBookmarked(!bookmarked)}
            className={`p-1.5 rounded border transition-colors cursor-pointer ${
              bookmarked ? 'bg-amber-100 border-amber-300 text-amber-900' : 'border-stone-200 text-stone-600 hover:bg-stone-50'
            }`}
            title="기사 북마크"
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-amber-800' : ''}`} />
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold text-stone-700 bg-white border border-stone-200 rounded hover:bg-stone-50 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">URL 복사됨!</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>공유하기</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Top Affiliate Disclosure Notice (공정거래위원회 및 제휴 마케팅 수수료 발생 명시) */}
      {(article.products.length > 0 || article.bodySections.some(s => s.links?.some(l => l.href?.includes('link.coupang.com')))) && (
        <div className="mb-6 flex items-start sm:items-center gap-2.5 rounded-xl border border-amber-200/90 bg-amber-50/80 px-4 py-3 text-xs text-amber-950 shadow-xs">
          <span className="shrink-0 rounded-md bg-amber-900 px-2 py-0.5 text-[11px] font-bold text-amber-50">
            제휴 고지
          </span>
          <p className="leading-relaxed">
            {(article.products.some(product => product.affiliateLinks.some(link => link.platform === '쿠팡')) || article.bodySections.some(s => s.links?.some(l => l.href?.includes('link.coupang.com')))) ? AFFILIATE_DISCLOSURE : '제휴 링크를 통해 구매하면 일정액의 수수료를 받을 수 있습니다.'}
          </p>
        </div>
      )}

      {/* Breadcrumb Keyword Trail */}
      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-stone-600">
        <span className="text-stone-600 font-semibold">선물저널</span>
        <ChevronRight className="h-3 w-3 text-stone-400" />
        <span className="text-amber-900 font-semibold">
          {article.postType === 'curation' ? '아이템 큐레이션' : '매거진 인사이트'}
        </span>
        {article.categories.relationship && article.categories.relationship !== '전체' && (
          <>
            <ChevronRight className="h-3 w-3 text-stone-400" />
            <span className="bg-stone-100 px-1.5 py-0.5 rounded text-stone-700">
              {article.categories.relationship}
            </span>
          </>
        )}
        {article.categories.ageGroup && article.categories.ageGroup !== '전체' && (
          <>
            <ChevronRight className="h-3 w-3 text-stone-400" />
            <span className="bg-stone-100 px-1.5 py-0.5 rounded text-stone-700">
              {article.categories.ageGroup}
            </span>
          </>
        )}
        {article.categories.budget && article.categories.budget !== '전체' && (
          <>
            <ChevronRight className="h-3 w-3 text-stone-400" />
            <span className="bg-amber-50 px-1.5 py-0.5 rounded text-amber-900 font-medium">
              {article.categories.budget}
            </span>
          </>
        )}
        {article.categories.occasion && article.categories.occasion !== '전체' && (
          <>
            <ChevronRight className="h-3 w-3 text-stone-400" />
            <span className="bg-stone-100 px-1.5 py-0.5 rounded text-stone-700">
              {article.categories.occasion}
            </span>
          </>
        )}
      </nav>

      {/* Article Header */}
      <header className="mb-8">
        <h1 className="text-2xl md:text-4xl font-extrabold text-stone-950 leading-tight tracking-tight font-serif">
          {article.title}
        </h1>

        <p className="mt-3 text-base md:text-lg text-stone-600 leading-relaxed font-normal">
          {article.subtitle}
        </p>

        {/* Metadata Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-stone-200/80 py-3.5 text-xs text-stone-600">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center h-10 w-10 rounded-full bg-amber-100 text-amber-800 border border-stone-200">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-stone-900 text-sm">{article.author.name}</span>
                <span className="text-[11px] text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded font-medium">
                  {article.author.role}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5 text-stone-600">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {article.publishedAt} 발행
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {article.readTimeMinutes}분 분량
                </span>
              </div>
            </div>
          </div>

          {article.viewCount > 0 && (
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-stone-600 font-medium">
                <Eye className="h-3.5 w-3.5" />
                조회 {article.viewCount.toLocaleString()}회
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Main Cover Image with Caption */}
      <div className="mb-8 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-sm">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-auto max-h-[480px] object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="bg-stone-50 px-4 py-2 text-[11px] text-stone-600 italic border-t border-stone-100 flex items-center justify-between">
          <span>사진 출처: 선물저널 큐레이션 에디토리얼 셀렉션</span>
          <span>Tipspedia Gift Journal Curation</span>
        </div>
      </div>

      {/* Editorial Lead Paragraph */}
      <div className="mb-8 rounded-xl bg-amber-50/50 border-l-4 border-amber-800 p-5 md:p-6 text-stone-800 text-base md:text-lg leading-relaxed">
        {article.excerpt}
      </div>

      {/* Main Article Content Body */}
      <div className="space-y-8 text-stone-800 text-base leading-relaxed">
        {article.bodySections.map((sec, secIdx) => (
          <React.Fragment key={sec.id}>
          <div className="space-y-4">
            {sec.title && (
              <h2 className="text-xl md:text-2xl font-bold text-stone-900 tracking-tight pt-4 border-t border-stone-100">
                {sec.title}
              </h2>
            )}

            {sec.image && (
              <figure className="my-4">
                <img src={sec.image.src} alt={sec.image.alt} loading="lazy" decoding="async" width={1200} height={800} className="w-full rounded-xl object-cover aspect-[3/2]" />
                {sec.image.credit && (
                  <figcaption className="mt-1.5 text-[11px] text-stone-500">
                    사진: {sec.image.creditUrl ? <a href={sec.image.creditUrl} target="_blank" rel="noopener noreferrer" className="underline">{sec.image.credit}</a> : sec.image.credit} / Unsplash
                  </figcaption>
                )}
              </figure>
            )}

            <p className="whitespace-pre-line text-stone-700 leading-relaxed">
              {sec.content}
            </p>

            {sec.quote && (
              <blockquote className="my-6 border-l-2 border-stone-300 pl-4 italic text-stone-700 font-serif text-lg">
                {sec.quote}
              </blockquote>
            )}

            {sec.tipBox && (
              <div className="my-6 rounded-xl border border-amber-200 bg-amber-50/70 p-5 text-sm">
                <div className="flex items-center gap-2 font-bold text-amber-950 mb-1.5">
                  <Sparkles className="h-4 w-4 text-amber-700" />
                  <span>{sec.tipBox.title}</span>
                </div>
                <p className="whitespace-pre-line text-amber-900 leading-relaxed">
                  {sec.tipBox.description}
                </p>
              </div>
            )}

            {sec.links && sec.links.length > 0 && (
              <ul className="space-y-2">
                {sec.links.map((link) => (
                  <li key={link.slug}>
                    <a
                      href={link.href ?? `/article/${link.slug}`}
                      {...(link.href ? { target: '_blank', rel: link.href.includes('link.coupang.com') ? 'noopener noreferrer sponsored nofollow' : 'noopener' } : {})}
                      onClick={(e) => {
                        if (link.href || !isPlainClick(e)) return;
                        e.preventDefault();
                        onSelectSlug(link.slug);
                      }}
                      className={link.href?.includes('link.coupang.com')
                        ? 'inline-flex items-center gap-1.5 rounded-lg bg-amber-900 px-4 py-2.5 text-sm font-bold text-amber-50 shadow-sm hover:bg-amber-800'
                        : 'inline-flex items-center gap-1.5 text-sm font-bold text-amber-900 underline decoration-amber-300 underline-offset-4 hover:decoration-amber-700'}
                    >
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* 쿠팡 배너 중단 전역 (본문 중간 섹션 뒤) */}
          {secIdx === Math.floor((article.bodySections.length - 1) / 2) && (
            <CoupangBanner position="mid" />
          )}
          </React.Fragment>
        ))}
      </div>

      {/* Product Affiliate Cards Section (If curation) */}
      {article.products && article.products.length > 0 && (
        <section className="mt-12 pt-8 border-t-2 border-stone-900">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-amber-800" />
                <h3 className="text-xl md:text-2xl font-black text-stone-900">
                  추천 상품과 판매처 링크
                </h3>
              </div>
              <p className="text-xs md:text-sm text-stone-600 mt-1">
                상품명과 옵션을 확인해 연결한 판매처입니다. 가격과 구성은 구매 전에 다시 확인하세요.
              </p>
            </div>
            <span className="hidden sm:inline text-xs font-bold text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
              총 {article.products.length}종 수록
            </span>
          </div>

          <div className="space-y-6">
            {article.products.map((product, idx) => (
              <ProductAffiliateCard
                key={product.id}
                product={product}
                rankIndex={idx}
              />
            ))}
          </div>
        </section>
      )}

      {/* Gift Buying Checklist / Editor's Verdict */}
      <div className="my-10 rounded-2xl bg-stone-900 text-stone-100 p-6 md:p-8">
        <h4 className="text-lg font-bold text-amber-300 flex items-center gap-2 mb-3">
          <ShieldCheck className="h-5 w-5" />
          선물저널 에디터의 최종 체크포인트
        </h4>
        <ul className="space-y-2.5 text-xs md:text-sm text-stone-300">
          <li className="flex items-start gap-2">
            <span className="text-amber-400 font-bold">1.</span>
            <span>선물 전달 3일 전 배송 일정을 꼭 확인하세요 (주말·명절 택배 마감 유의).</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 font-bold">2.</span>
            <span>단순 제품 전달보다 "짧은 모바일 카드"나 "손글씨 메모"를 동봉하면 감동이 배가됩니다.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 font-bold">3.</span>
            <span>영수증 및 교환권은 받는 이의 취향이나 사이즈 교환을 위해 따로 보관하거나 모바일 교환권을 첨부하세요.</span>
          </li>
        </ul>
      </div>

      {/* Article Tags */}
      <div className="mb-10 flex flex-wrap items-center gap-2 pt-4 border-t border-stone-200">
        <span className="text-xs font-bold text-stone-600 flex items-center gap-1 mr-1">
          <Tag className="h-3 w-3" />
          관련 태그:
        </span>
        {article.tags.map((tag, i) => (
          <span
            key={i}
            className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-200 transition-colors"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* FAQ */}
      {article.faq && article.faq.length > 0 && (
        <section className="mb-10">
          <h3 className="text-lg md:text-xl font-bold text-stone-900 mb-4">
            자주 묻는 질문
          </h3>
          <div className="space-y-3">
            {article.faq.map((item, i) => (
              <div key={i} className="rounded-xl border border-stone-200 bg-white p-4">
                <p className="text-sm font-bold text-stone-900 mb-1.5">Q. {item.q}</p>
                <p className="text-sm text-stone-700 leading-relaxed">A. {item.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Articles Carousel / Grid */}
      {relatedArticles.length > 0 && (
        <section className="mt-12 pt-8 border-t border-stone-200">
          <h3 className="text-lg md:text-xl font-bold text-stone-900 mb-6 flex items-center justify-between">
            <span>함께 많이 본 추천 조합 아티클</span>
            <span className="text-xs text-stone-600 font-normal">선물저널 추천</span>
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {relatedArticles.slice(0, 3).map((rel) => (
              <a
                key={rel.id}
                href={`/article/${rel.slug}`}
                onClick={(e) => {
                  if (!isPlainClick(e)) return;
                  e.preventDefault();
                  onSelectRelated(rel);
                }}
                className="group flex gap-4 p-4 rounded-xl border border-stone-200 bg-white hover:border-amber-700/40 transition-all cursor-pointer shadow-xs hover:shadow-sm"
              >
                <div className="w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-stone-100">
                  <img
                    src={rel.coverImage}
                    alt={rel.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  {cardLabel(rel) && (
                    <div className="text-[11px] font-bold text-amber-800 mb-1">
                      {cardLabel(rel)}
                    </div>
                  )}
                  <h4 className="text-xs md:text-sm font-bold text-stone-900 line-clamp-2 leading-snug group-hover:text-amber-900 transition-colors">
                    {rel.title}
                  </h4>
                  {rel.viewCount > 0 && (
                    <span className="mt-2 inline-block text-[11px] text-stone-600">
                      조회수 {rel.viewCount.toLocaleString()}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
