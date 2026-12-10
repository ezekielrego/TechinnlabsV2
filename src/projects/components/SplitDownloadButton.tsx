import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Download, Loader2, Check } from 'lucide-react';
import type { PlatformKey, ProjectApp, ReleaseArtifact } from '../../../lib/projectsLogic';
import { getDefaultArtifactForPlatform } from '../../../lib/projectsLogic';
import { PlatformIcon } from './BrandIcons';

interface SplitDownloadButtonProps {
  app: ProjectApp;
  selectedPlatform: PlatformKey;
  labelOverride?: string;
  compact?: boolean;
  onDownload: (app: ProjectApp, artifact: ReleaseArtifact) => void;
}

export const SplitDownloadButton: React.FC<SplitDownloadButtonProps> = ({
  app,
  selectedPlatform,
  labelOverride,
  compact = false,
  onDownload,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [busyState, setBusyState] = useState<'idle' | 'preparing' | 'started'>('idle');
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const primaryArtifact = getDefaultArtifactForPlatform(app, selectedPlatform);

  const triggerDownload = (artifact?: ReleaseArtifact) => {
    if (!artifact) return;
    setMenuOpen(false);
    setBusyState('preparing');
    window.setTimeout(() => {
      onDownload(app, artifact);
      setBusyState('started');
      window.setTimeout(() => setBusyState('idle'), 1400);
    }, 240);
  };

  const buttonLabel =
    busyState === 'preparing'
      ? 'Preparing...'
      : busyState === 'started'
        ? 'Queued'
        : labelOverride ?? (compact ? 'Download' : `Download for ${primaryArtifact?.platformLabel ?? 'Windows'}`);

  return (
    <div ref={rootRef} className="relative inline-flex items-stretch shrink-0">
      <button
        type="button"
        onClick={() => triggerDownload(primaryArtifact)}
        className={`inline-flex items-center justify-center gap-2 bg-[#8ab4f8] hover:bg-[#9dc2ff] active:bg-[#77a5f5] text-[#090a0c] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
          compact ? 'px-3.5 py-2 text-[13px]' : 'px-4 py-2 text-[13px]'
        } ${app.artifacts.length > 1 ? 'rounded-l-lg border-r border-[#090a0c]/15' : 'rounded-lg'}`}
      >
        {busyState === 'preparing' ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
        ) : busyState === 'started' ? (
          <Check className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <Download className="w-3.5 h-3.5 shrink-0" />
        )}
        <span>{buttonLabel}</span>
      </button>

      {app.artifacts.length > 1 && (
        <button
          type="button"
          aria-label={`Choose installer platform for ${app.name}`}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="px-2 py-2 rounded-r-lg bg-[#8ab4f8] hover:bg-[#9dc2ff] text-[#090a0c] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
        </button>
      )}

      {menuOpen && (
        <div
          role="menu"
          className="absolute left-0 top-[calc(100%+6px)] z-40 w-64 rounded-xl bg-[#151820] border border-white/15 shadow-2xl p-1.5"
        >
          <div className="px-2.5 py-1.5 text-[11px] font-medium text-neutral-400">
            Select installer ({app.version})
          </div>
          {app.artifacts.map((artifact) => (
            <button
              key={artifact.fileName}
              type="button"
              role="menuitem"
              onClick={() => triggerDownload(artifact)}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left hover:bg-white/8 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 text-xs font-medium text-neutral-100">
                <PlatformIcon platform={artifact.platform} className="w-3.5 h-3.5 text-neutral-300" />
                <span>{artifact.platformLabel}</span>
              </span>
              <span className="text-[11px] text-neutral-400 font-mono tabular-nums">{artifact.size}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
