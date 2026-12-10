import React, { useState, useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import { AppBrandBadge } from './BrandIcons';

interface LazyMediaProps {
  src: string;
  alt: string;
  slug: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  onClick?: () => void;
  showPlayOverlay?: boolean;
}

export const TracklyPreviewGraphic: React.FC = () => (
  <div className="relative w-full h-full bg-[#0d1016] flex flex-col justify-between p-3.5 select-none overflow-hidden">
    <div className="flex items-center justify-between text-[11px] text-neutral-400">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-orange-400" />
        <span className="font-medium text-neutral-200">Trackly Focus</span>
      </div>
      <span className="font-mono text-[10px] text-orange-300 tabular-nums">38.4 hrs / wk</span>
    </div>
    <svg viewBox="0 0 320 96" className="w-full h-[64%] overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="tracklyFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 78 H320 M0 52 H320 M0 26 H320" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <path
        d="M8 70 L56 58 L104 66 L152 38 L200 44 L248 22 L308 18 L308 92 L8 92 Z"
        fill="url(#tracklyFill)"
      />
      <path
        d="M8 70 L56 58 L104 66 L152 38 L200 44 L248 22 L308 18"
        fill="none"
        stroke="#fb923c"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [56, 58],
        [152, 38],
        [248, 22],
        [308, 18],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3.4" fill="#090a0c" stroke="#fb923c" strokeWidth="2" />
      ))}
    </svg>
    <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/5 text-[10px] text-neutral-400 tabular-nums">
      <div>Deep Work 68%</div>
      <div className="text-center">Streak 14d</div>
      <div className="text-right text-emerald-400">+12% wk</div>
    </div>
  </div>
);

export const LazyMedia: React.FC<LazyMediaProps> = ({
  src,
  alt,
  slug,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  priority = false,
  onClick,
  showPlayOverlay = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState<boolean>(priority);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [errored, setErrored] = useState<boolean>(false);

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
    if (priority) {
      setShouldLoad(true);
      return;
    }
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [src, priority]);

  const content =
    !src || errored ? (
      slug === 'trackly' ? (
        <TracklyPreviewGraphic />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#12151d] to-[#0b0d12] p-4">
          <AppBrandBadge slug={slug} size="md" />
          <span className="text-xs text-neutral-400 font-medium">{alt}</span>
        </div>
      )
    ) : (
      <>
        {!loaded && <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />}
        {shouldLoad && (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`${imgClassName} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </>
    );

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className={`relative overflow-hidden bg-[#0e1116] ${onClick ? 'cursor-pointer group' : ''} ${className}`}
    >
      {content}
      {showPlayOverlay && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
          <span className="w-10 h-10 rounded-full bg-[#111318]/90 border border-white/25 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
            <Play className="w-4 h-4 fill-white ml-0.5" />
          </span>
        </div>
      )}
    </div>
  );
};
