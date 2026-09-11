import React, { useState } from 'react';
import { ExternalLink, Star, CheckCircle, Tag, ShoppingBag, ShieldCheck } from 'lucide-react';
import { ProductItem } from '../types';
import { priceIsFresh } from '../data/affiliate/catalog';

interface ProductAffiliateCardProps {
  product: ProductItem;
  rankIndex?: number;
}

export const ProductAffiliateCard: React.FC<ProductAffiliateCardProps> = ({ product, rankIndex }) => {
  const [copied, setCopied] = useState(false);

  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleLinkClick = (url: string, platform: string) => {
    // In production or preview, we open affiliate link
    // Here we show toast or open link safely
    console.log(`[Affiliate Click] ${platform}: ${url}`);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      id={`product-${product.id}`}
      className="my-8 rounded-xl border border-stone-200/80 bg-white p-5 md:p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] transition-all hover:border-amber-700/30"
    >
      {/* Top Bar: Rank & Highlight Tag */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
        <div className="flex items-center gap-2">
          {rankIndex !== undefined && (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white">
              {rankIndex + 1}
            </span>
          )}
          <span className="text-xs font-semibold tracking-wider text-stone-500 uppercase">
            {product.brand}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 border border-amber-200/60">
            <Tag className="h-3 w-3" />
            {product.highlightTag}
          </span>
          {product.rating > 0 && product.reviewCount > 0 && <div className="flex items-center text-xs font-bold text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 mr-0.5" />
            <span>{product.rating}</span>
            <span className="text-stone-400 font-normal ml-1">({product.reviewCount.toLocaleString()}개 리뷰)</span>
          </div>}
        </div>
      </div>

      {/* Main Grid: Image + Details */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Product Image */}
        <div className="md:col-span-4 relative group aspect-square rounded-lg overflow-hidden bg-stone-100 border border-stone-100">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          {discountPercent > 0 && (
            <span className="absolute top-2 left-2 rounded bg-rose-600 px-2 py-0.5 text-xs font-bold text-white shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="md:col-span-8 flex flex-col justify-between h-full">
          <div>
            <h4 className="text-lg md:text-xl font-bold text-stone-900 leading-snug">
              {product.name}
            </h4>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">
              {product.summary}
            </p>

            {/* Key Features List */}
            <div className="mt-3.5 space-y-1.5">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-xs md:text-sm text-stone-700">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & CTA Section */}
          <div className="mt-5 pt-4 border-t border-stone-100">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <div>
                <span className="text-xs text-stone-400 block">판매처 조회 가격</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-stone-900 tracking-tight">
                    {priceIsFresh(product.checkedAt) ? product.price.toLocaleString() : '판매처에서 확인'}
                    {priceIsFresh(product.checkedAt) && <span className="text-base font-medium ml-0.5">원</span>}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-stone-400 line-through">
                      {product.originalPrice.toLocaleString()}원
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-stone-500 bg-stone-50 px-2.5 py-1 rounded">
                <ShieldCheck className="h-3.5 w-3.5 text-stone-600" />
                <span>구성·배송 조건 확인</span>
              </div>
            </div>

            <p className="mb-3 text-xs text-stone-500">{product.checkedAt && `확인: ${new Date(product.checkedAt).toLocaleString('ko-KR')}. `}가격과 재고는 변경될 수 있으며 최종 가격·옵션은 판매처에서 확인하세요.</p>
            {/* Affiliate Buttons (Coupang, Naver, Kakao) */}
            <div className="flex flex-wrap gap-2">
              {product.affiliateLinks.map((link, idx) => {
                const isCoupang = link.platform === '쿠팡';
                const isKakao = link.platform === '카카오선물하기';
                const isNaver = link.platform === '네이버' || link.platform === '브랜드커넥트';

                let btnStyle = "bg-stone-900 text-white hover:bg-stone-800";
                if (isCoupang) {
                  btnStyle = "bg-[#EE1D23] hover:bg-[#D4181E] text-white shadow-sm";
                } else if (isKakao) {
                  btnStyle = "bg-[#FEE500] hover:bg-[#FADA0A] text-[#191919] font-semibold";
                } else if (isNaver) {
                  btnStyle = "bg-[#03C75A] hover:bg-[#02B150] text-white";
                }

                return (
                  <a
                    key={idx}
                    id={`affiliate-btn-${product.id}-${link.platform}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    onClick={() => handleLinkClick(link.url, link.platform)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs md:text-sm font-bold transition-transform active:scale-95 ${btnStyle} ${link.isPrimary ? 'flex-1 min-w-[140px]' : ''}`}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>{link.platform}에서 가격 보기</span>
                    <ExternalLink className="h-3 w-3 opacity-75" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
