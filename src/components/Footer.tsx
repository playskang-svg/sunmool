import React from 'react';
import { ExternalLink, ShieldCheck, Heart, Sparkles, Mail } from 'lucide-react';
import { RELATIONSHIP_OPTIONS, BUDGET_OPTIONS, OCCASION_OPTIONS } from '../data/categories';

interface FooterProps {
  onSelectCategory: (axis: 'relationship' | 'age' | 'budget' | 'occasion' | 'insight', value: string) => void;
  onOpenSeoInspector: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenSeoInspector }) => {
  return (
    <footer className="mt-20 border-t border-stone-200 bg-white pb-28 text-stone-600 text-xs">
      {/* Upper Footer Links */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Info (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="font-editorial text-2xl font-black text-stone-900 tracking-tight">
                  선물저널
                </span>
                <span className="font-masthead text-xs font-bold tracking-wider text-amber-900 uppercase">
                  GIFT JOURNAL
                </span>
              </div>
              <span className="text-[11px] text-stone-500 font-medium mt-0.5">
                팁스피디아(tipspedia.kr) 선물 큐레이션 매거진
              </span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              선물저널은 팁스피디아(tipspedia.kr)의 선물 추천 큐레이션 미디어입니다. 
              광고성 홍수 속에서 받는 사람의 마음에 가 닿는 센스 있는 선물과 인사이트를 엄선하여 전합니다.
            </p>
          </div>

          {/* Quick Categories: 관계별 (3 cols) */}
          <div className="md:col-span-3 space-y-2.5">
            <h5 className="font-extrabold text-stone-900 uppercase tracking-wider text-xs">
              관계별 선물 큐레이션
            </h5>
            <ul className="space-y-1.5">
              {RELATIONSHIP_OPTIONS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onSelectCategory('relationship', item.name)}
                    className="hover:text-amber-900 transition-colors cursor-pointer"
                  >
                    {item.name} 선물 추천
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Categories: 예산별 & 시즌별 (3 cols) */}
          <div className="md:col-span-3 space-y-2.5">
            <h5 className="font-extrabold text-stone-900 uppercase tracking-wider text-xs">
              예산 및 시즌별
            </h5>
            <ul className="space-y-1.5">
              {BUDGET_OPTIONS.map((b) => (
                <li key={b.id}>
                  <button
                    onClick={() => onSelectCategory('budget', b.name)}
                    className="hover:text-amber-900 transition-colors cursor-pointer"
                  >
                    {b.name} 추천
                  </button>
                </li>
              ))}
              <li className="pt-1.5 border-t border-stone-100">
                <button
                  onClick={() => onSelectCategory('occasion', '집들이')}
                  className="hover:text-amber-900 transition-colors cursor-pointer"
                >
                  집들이 선물 BEST
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('occasion', '명절')}
                  className="hover:text-amber-900 transition-colors cursor-pointer"
                >
                  명절·부모님 효도선물
                </button>
              </li>
            </ul>
          </div>

          {/* Media Network & Policy (2 cols) */}
          <div className="md:col-span-2 space-y-2.5">
            <h5 className="font-extrabold text-stone-900 uppercase tracking-wider text-xs">
              미디어 네트워크
            </h5>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="https://tipspedia.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-stone-800 hover:text-amber-900 transition-colors"
                >
                  <span>tipspedia.kr 본진</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li><a href="https://nutrifit.kr/" className="hover:text-amber-900 transition-colors">뉴트리핏 · 건강 선물 정보</a></li>
              <li><a href="https://gajun.kr/" className="hover:text-amber-900 transition-colors">가전비교연구소 · 가전 선물</a></li>
              <li><a href="https://pet.tipspedia.kr/" className="hover:text-amber-900 transition-colors">펫피디아 · 반려동물 선물</a></li>
              <li><a href="https://notebook.tipspedia.kr/" className="hover:text-amber-900 transition-colors">노트북 추천 · 입학·취업 선물</a></li>
              <li><a href="https://blog.naver.com/psa1226" target="_blank" rel="noopener noreferrer" className="hover:text-amber-900 transition-colors">네이버 블로그 psa1226</a></li>
              <li><a href="https://site.pinda.kr/" className="hover:text-amber-900 transition-colors">사이트맵</a></li>
              <li>
                <a href="mailto:contact@adbles.com" className="hover:text-amber-900 transition-colors">
                  협업문의: contact@adbles.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Footer Bar */}
        <div className="mt-10 pt-6 border-t border-stone-100 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>© 2026 선물저널 (Gift Journal) · tipspedia.kr All rights reserved.</p>
          <div className="space-y-1 text-center md:text-right">
            <p>사이트 제작 <a href="https://adbles.com" className="font-semibold text-stone-700 hover:text-amber-900 underline underline-offset-2">애드블스 adbles.com</a></p>
            <p>광고·협업·제휴 문의 <a href="mailto:contact@adbles.com" className="text-stone-700 hover:text-amber-900 underline underline-offset-2">contact@adbles.com</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
};
