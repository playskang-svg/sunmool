import React, { useState } from 'react';
import { X, Code, Check, Sparkles, Plus, FileText, Send } from 'lucide-react';
import { Article } from '../types';

interface NewArticleEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddArticle: (newArticle: Article) => void;
}

export const NewArticleEditorModal: React.FC<NewArticleEditorModalProps> = ({
  isOpen,
  onClose,
  onAddArticle,
}) => {
  const [jsonInput, setJsonInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const sampleSchemaExample = {
    "id": `art-${Date.now()}`,
    "slug": "custom-gift-recommendation-sample",
    "title": "20대 여자친구 기념일 선물 10만원대 감성 니치 향수 BEST 3",
    "subtitle": "실패 없는 고급스러운 플로럴 & 우디 시그니처 향수 셀렉션",
    "excerpt": "특별한 기념일에 전하는 감동. 호불호가 적고 잔향이 오래 지속되는 10만원대 럭셔리 니치 향수 가이드입니다.",
    "coverImage": "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&q=80",
    "publishedAt": "2026-03-11",
    "readTimeMinutes": 5,
    "viewCount": 120,
    "isFeatured": false,
    "isEditorPick": true,
    "postType": "curation",
    "author": {
      "name": "선물저널 AI 에이전트",
      "role": "자동화 큐레이터",
      "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
    },
    "categories": {
      "relationship": "연인",
      "ageGroup": "20대",
      "budget": "10만원대",
      "occasion": "기념일"
    },
    "tags": ["20대여친선물", "니치향수", "기념일선물", "10만원대"],
    "seo": {
      "metaTitle": "[2026] 20대 여자친구 기념일 선물 10만원대 니치 향수 BEST | 선물저널",
      "metaDescription": "20대 여자친구 기념일 선물 추천. 딥티크, 바이레도 등 10만원대 선물 리스트.",
      "targetKeywords": ["20대 여자친구 기념일 선물", "10만원대 향수 선물"],
      "canonicalUrl": "https://present.tipspedia.kr/article/custom-gift-recommendation-sample"
    },
    "bodySections": [
      {
        "id": "sec-1",
        "title": "향수를 선물할 때 실패를 줄이는 법",
        "content": "너무 무겁거나 독특한 향보다는 깨끗하고 싱그러운 노트를 선호하는 경향이 큽니다."
      }
    ],
    "products": [
      {
        "id": `prod-${Date.now()}-1`,
        "name": "바이레도(BYREDO) 블랑쉬 오 드 퍼퓸 50ml",
        "brand": "BYREDO",
        "price": 178000,
        "originalPrice": 210000,
        "rating": 4.9,
        "reviewCount": 4500,
        "imageUrl": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
        "summary": "순백의 코튼 시트처럼 깨끗하고 은은한 비누 향의 시그니처.",
        "highlightTag": "부동의 베스트",
        "features": ["호불호 없는 코튼향", "오래 지속되는 퍼퓸 농도", "고급 선물 패키지"],
        "affiliateLinks": [
          { "platform": "쿠팡", "url": "https://link.coupang.com/example-byredo", "isPrimary": true }
        ]
      }
    ]
  };

  const handleCopySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(sampleSchemaExample, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLoadSample = () => {
    setJsonInput(JSON.stringify(sampleSchemaExample, null, 2));
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(jsonInput);
      if (!parsed.title || !parsed.slug) {
        setErrorMsg('JSON에 최소한 title과 slug 필드가 포함되어야 합니다.');
        return;
      }
      onAddArticle(parsed as Article);
      onClose();
    } catch (err: any) {
      setErrorMsg('유효한 JSON 포맷이 아닙니다: ' + err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div 
        id="new-article-editor-modal"
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 md:p-8 shadow-2xl border border-stone-200"
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-900 text-white shadow-sm">
              <Code className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-extrabold text-stone-900">
                자동 콘텐츠 발행 에디터 (Agent API 연동용)
              </h3>
              <p className="text-xs text-stone-600">
                AI 에이전트나 백엔드 스크립트가 발행할 JSON 구조를 입력하면 피드에 즉시 렌더링됩니다.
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

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleLoadSample}
            className="text-xs font-bold text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200 transition-colors flex items-center gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" />
            샘플 JSON 템플릿 불러오기
          </button>

          <button
            type="button"
            onClick={handleCopySchema}
            className="text-xs font-bold text-stone-700 bg-stone-100 hover:bg-stone-200 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <FileText className="h-3.5 w-3.5" />}
            <span>{copied ? '복사 완료' : 'AI 프롬프트용 스키마 복사'}</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Article JSON 데이터 입력:
            </label>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="여기에 Article 객체 JSON을 붙여넣으세요..."
              rows={14}
              className="w-full rounded-xl border border-stone-200 bg-stone-900 text-amber-300 p-4 font-mono text-xs focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          {errorMsg && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 font-medium">
              {errorMsg}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!jsonInput.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-2 text-xs md:text-sm font-bold text-white hover:bg-stone-800 disabled:opacity-50 transition-all shadow-md active:scale-95"
            >
              <Send className="h-4 w-4 text-amber-400" />
              <span>새 아티클 발행 및 피드 반영</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
