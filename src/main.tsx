import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {new URLSearchParams(window.location.search).get('affiliate') === 'unavailable' && (
      <p role="status" className="border-b border-stone-200 bg-stone-50 px-6 py-4 text-center text-sm text-stone-700">
        요청하신 판매처 링크를 현재 이용할 수 없습니다. 상품의 판매 상태와 구성을 다시 확인해 주세요.
      </p>
    )}
    <App />
  </StrictMode>,
);
