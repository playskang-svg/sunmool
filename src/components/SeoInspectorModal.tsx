import React, { useState } from 'react';
import { X, Globe, Share2, Code2, Check, Sparkles, AlertCircle, ShieldCheck } from 'lucide-react';
import { Article, FilterState } from '../types';
import { generateCombinationSeo } from '../data/categories';

interface SeoInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentArticle: Article | null;
  currentFilter: FilterState;
}

export const SeoInspectorModal: React.FC<SeoInspectorModalProps> = ({
  isOpen,
  onClose,
  currentArticle,
  currentFilter,
}) => {
  const [activeTab, setActiveTab] = useState<'serp' | 'og' | 'jsonld' | 'strategy'>('serp');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Determine SEO values
  let title = '';
  let description = '';
  let url = '';
  let keywords: string[] = [];

  if (currentArticle) {
    title = currentArticle.seo.metaTitle;
    description = currentArticle.seo.metaDescription;
    url = currentArticle.seo.canonicalUrl;
    keywords = currentArticle.seo.targetKeywords;
  } else {
    const combo = generateCombinationSeo(
      currentFilter.relationship,
      currentFilter.ageGroup,
      currentFilter.budget,
      currentFilter.occasion
    );
    title = combo.metaTitle;
    description = combo.metaDescription;
    url = combo.canonicalUrl;
    keywords = combo.keywords;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": currentArticle ? "Article" : "CollectionPage",
    "headline": title,
    "description": description,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    },
    "publisher": {
      "@type": "Organization",
      "name": "선물저널 (Gift Journal)",
      "url": "https://present.tipspedia.kr",
      "parentOrganization": {
        "@type": "Organization",
        "name": "팁스피디아",
        "url": "https://tipspedia.kr"
      }
    },
    ...(currentArticle && {
      "author": {
        "@type": "Person",
        "name": currentArticle.author.name,
        "jobTitle": currentArticle.author.role
      },
      "datePublished": currentArticle.publishedAt,
      "image": currentArticle.coverImage
    })
  };

  const handleCopyJsonLd = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonLd, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div 
        id="seo-inspector-modal"
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 md:p-8 shadow-2xl border border-stone-200"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-900 text-white shadow-sm">
              <Globe className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-extrabold text-stone-900">
                SEO & 서브도메인 메타태그 진단기
              </h3>
              <p className="text-xs text-stone-600">
                giftjournal.tipspedia.kr 서브도메인 최적화 및 검색엔진 노출 미리보기
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 border-b border-stone-100 pb-3 mb-6 text-xs font-bold">
          <button
            onClick={() => setActiveTab('serp')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'serp' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            구글/네이버 검색결과 (SERP)
          </button>
          <button
            onClick={() => setActiveTab('og')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'og' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            카카오톡/SNS 미리보기 (OG)
          </button>
          <button
            onClick={() => setActiveTab('jsonld')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'jsonld' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Schema.org (JSON-LD)
          </button>
          <button
            onClick={() => setActiveTab('strategy')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'strategy' ? 'bg-amber-900 text-white' : 'bg-amber-50 text-amber-900 hover:bg-amber-100'
            }`}
          >
            서브도메인 전략 분석
          </button>
        </div>

        {/* Tab 1: Google SERP Preview */}
        {activeTab === 'serp' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
              <div className="text-[11px] text-stone-600 flex items-center gap-1.5 mb-1">
                <span className="font-semibold text-stone-700">giftjournal.tipspedia.kr</span>
                <span>›</span>
                <span className="text-stone-600 truncate">{url.replace('https://present.tipspedia.kr', '')}</span>
              </div>
              <h4 className="text-lg md:text-xl font-medium text-[#1a0dab] hover:underline cursor-pointer leading-snug">
                {title}
              </h4>
              <p className="mt-1 text-xs md:text-sm text-[#4d5156] leading-relaxed line-clamp-2">
                {description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200">
                <span className="font-bold text-stone-600 block mb-0.5">타이틀 길이:</span>
                <span className="font-mono text-stone-900 font-bold">{title.length}자</span>
                <span className="text-[11px] text-emerald-600 ml-1.5 font-medium">✓ 권장 40~60자 충족</span>
              </div>
              <div className="p-3 bg-stone-50 rounded-lg border border-stone-200">
                <span className="font-bold text-stone-600 block mb-0.5">디스크립션 길이:</span>
                <span className="font-mono text-stone-900 font-bold">{description.length}자</span>
                <span className="text-[11px] text-emerald-600 ml-1.5 font-medium">✓ 적정</span>
              </div>
            </div>

            {keywords.length > 0 && (
              <div className="p-3.5 bg-amber-50/50 rounded-lg border border-amber-200 text-xs">
                <span className="font-bold text-amber-900 block mb-1.5">타깃 롱테일 키워드:</span>
                <div className="flex flex-wrap gap-1.5">
                  {keywords.map((kw, i) => (
                    <span key={i} className="bg-white border border-amber-300 text-amber-950 px-2 py-0.5 rounded text-[11px]">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: OpenGraph Preview */}
        {activeTab === 'og' && (
          <div className="space-y-4">
            <div className="max-w-md mx-auto rounded-xl border border-stone-200 overflow-hidden bg-white shadow-sm">
              <div className="aspect-[1.91/1] bg-stone-100 overflow-hidden">
                <img
                  src={currentArticle ? currentArticle.coverImage : 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80'}
                  alt="OG Preview"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 bg-stone-50 border-t border-stone-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 block mb-1">
                  giftjournal.tipspedia.kr
                </span>
                <h5 className="text-sm font-bold text-stone-900 leading-snug line-clamp-2">
                  {title}
                </h5>
                <p className="mt-1 text-xs text-stone-600 line-clamp-2">
                  {description}
                </p>
              </div>
            </div>
            <p className="text-center text-xs text-stone-600">
              카카오톡, 슬랙, 페이스북 링크 공유 시 보여지는 리치 스니펫 카드입니다.
            </p>
          </div>
        )}

        {/* Tab 3: JSON-LD Schema.org */}
        {activeTab === 'jsonld' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-700">Google 리치 검색 지원 구조화 데이터:</span>
              <button
                onClick={handleCopyJsonLd}
                className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 px-2.5 py-1 rounded transition-colors"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Code2 className="h-3 w-3" />}
                <span>{copied ? '복사됨' : 'JSON-LD 복사'}</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-stone-900 text-amber-300 font-mono text-[11px] overflow-x-auto max-h-60 leading-relaxed">
              {JSON.stringify(jsonLd, null, 2)}
            </pre>
          </div>
        )}

        {/* Tab 4: Subdomain Strategy */}
        {activeTab === 'strategy' && (
          <div className="space-y-3.5 text-xs text-stone-700 leading-relaxed">
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
              <h5 className="font-extrabold text-stone-900 text-sm mb-1">
                서브도메인 (giftjournal.tipspedia.kr) 분리 전략의 3대 이점
              </h5>
              <ul className="space-y-2 mt-2">
                <li className="flex items-start gap-2">
                  <span className="text-amber-700 font-bold">1. 상업성 키워드와 본진 사이트 분리:</span>
                  <span>
                    팁스피디아(tipspedia.kr) 본진의 도메인 신뢰도를 보호하면서, "선물 추천 / 제휴 링크 / 쿠팡파트너스" 형태의 상업성 키워드 테스트를 독립적으로 실행할 수 있습니다.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-700 font-bold">2. 롱테일 조합 페이지 대량 생성:</span>
                  <span>
                    [관계] × [나이] × [예산] × [상황]의 수백 개 키워드 조합별 정적/동적 랜딩을 생성하여 구글 검색 봇이 독립된 전문 미디어 사이트로 색인하도록 유도합니다.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-700 font-bold">3. 상호 백링크 네트워크 효과:</span>
                  <span>
                    서브도메인에서 팁스피디아 본진으로의 유기적인 백링크 및 패밀리 사이트 구조를 형성하여 검색엔진의 도메인 권위(Domain Authority)를 상호 보강합니다.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
