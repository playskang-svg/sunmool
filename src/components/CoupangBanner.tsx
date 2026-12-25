import React from 'react';

type BannerPosition = 'top' | 'mid' | 'bottom';

// 쿠팡 파트너스 다이나믹 배너 — PC/모바일 중 화면 프레임에 맞는 하나만 표시한다.
const PC_SIZE: Record<BannerPosition, { id: number; width: number; height: number }> = {
  top: { id: 1072185, width: 728, height: 90 },
  mid: { id: 1047143, width: 680, height: 140 },
  bottom: { id: 1047143, width: 680, height: 140 },
};
const MOBILE_SIZE = { id: 1047146, width: 320, height: 250 };

export const CoupangBanner: React.FC<{ position: BannerPosition }> = ({ position }) => {
  const pc = PC_SIZE[position];
  const subId = `present-${position}`;
  const src = (id: number, width: number, height: number) =>
    `https://ads-partners.coupang.com/widgets.html?id=${id}&template=carousel&trackingCode=AF8819972&subId=${subId}&width=${width}&height=${height}&tsource=`;
  return (
    <div className="my-6 w-full overflow-hidden text-center" aria-label="쿠팡 파트너스 광고">
      <p className="mb-1 text-[11px] leading-relaxed text-stone-500">
        쿠팡 파트너스 활동의 일환으로 일정액의 수수료를 제공받을 수 있습니다.
      </p>
      <iframe
        className="mx-auto hidden max-w-full md:block"
        frameBorder="0"
        height={pc.height}
        loading="lazy"
        referrerPolicy="unsafe-url"
        scrolling="no"
        src={src(pc.id, pc.width, pc.height)}
        title="쿠팡 추천 상품"
        width={pc.width}
      />
      <iframe
        className="mx-auto block max-w-full md:hidden"
        frameBorder="0"
        height={MOBILE_SIZE.height}
        loading="lazy"
        referrerPolicy="unsafe-url"
        scrolling="no"
        src={src(MOBILE_SIZE.id, MOBILE_SIZE.width, MOBILE_SIZE.height)}
        title="쿠팡 추천 상품"
        width={MOBILE_SIZE.width}
      />
    </div>
  );
};
