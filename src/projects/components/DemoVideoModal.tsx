import React, { useState, useEffect } from 'react';
import { Pause, Play, X, Maximize2 } from 'lucide-react';
import type { ProjectApp } from '../../../lib/projectsLogic';
import { formatDuration } from '../../../lib/projectsLogic';
import { APP_MEDIA } from '../data/media';
import { AppBrandBadge } from './BrandIcons';

interface DemoVideoModalProps {
  app: ProjectApp;
  onClose: () => void;
}

export const DemoVideoModal: React.FC<DemoVideoModalProps> = ({ app, onClose }) => {
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(14);
  const totalSeconds = 156; // 2:36

  const gallery = APP_MEDIA[app.slug]?.gallery ?? [];
  const activeFrameIdx = Math.floor((elapsed / totalSeconds) * Math.max(1, gallery.length)) % Math.max(1, gallery.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => (prev + 1 >= totalSeconds ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing]);

  const chapters = [
    { label: 'Workspace & Navigation', sec: 0 },
    { label: 'Core Analysis Engine', sec: 52 },
    { label: 'Export & Sharing', sec: 108 },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${app.name} interactive demo`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-[#111318] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <AppBrandBadge slug={app.slug} size="sm" />
            <div>
              <h2 className="text-sm font-semibold text-white">{app.name} — Interactive Walkthrough</h2>
              <p className="text-[11px] text-neutral-400">{app.tagline}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo modal"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative aspect-video bg-[#090a0c]">
          {gallery[activeFrameIdx]?.src ? (
            <img
              src={gallery[activeFrameIdx].src}
              alt={gallery[activeFrameIdx].alt}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm">
              {app.heroCaption}
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 space-y-3">
            <input
              type="range"
              min={0}
              max={totalSeconds}
              value={elapsed}
              aria-label="Demo timeline scrubber"
              onChange={(e) => setElapsed(Number(e.target.value))}
              className="w-full accent-[#8ab4f8] cursor-pointer"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8ab4f8] text-[#090a0c] text-xs font-semibold cursor-pointer"
                >
                  {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-[#090a0c]" />}
                  <span>{playing ? 'Pause' : 'Play'}</span>
                </button>
                <span className="text-xs font-mono text-neutral-200 tabular-nums">
                  {formatDuration(elapsed)} / {formatDuration(totalSeconds)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {chapters.map((ch) => (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={() => setElapsed(ch.sec)}
                    className={`px-2.5 py-1 rounded-md text-[11px] transition-colors cursor-pointer ${
                      Math.abs(elapsed - ch.sec) < 40
                        ? 'bg-white/20 text-white font-medium'
                        : 'bg-white/8 text-neutral-300 hover:bg-white/15'
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
                <Maximize2 className="w-3.5 h-3.5 text-neutral-400 ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
