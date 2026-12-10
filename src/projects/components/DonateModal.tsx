import React, { useState, useEffect } from 'react';
import { Check, ExternalLink, Heart, X } from 'lucide-react';
import type { ProjectApp } from '../../../lib/projectsLogic';
import { GitHubIcon } from './BrandIcons';

interface DonateModalProps {
  app?: ProjectApp;
  onClose: () => void;
}

export const DonateModal: React.FC<DonateModalProps> = ({ app, onClose }) => {
  const [tier, setTier] = useState<'$5' | '$15' | '$50'>('$15');
  const [cadence, setCadence] = useState<'monthly' | 'one-time'>('monthly');
  const [pledged, setPledged] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Support Pavwell Labs"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#111318] border border-white/15 shadow-2xl p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">
                {app ? `Support ${app.name}` : 'Support Pavwell Labs'}
              </h2>
              <p className="text-xs text-neutral-400">Open-source maintenance &amp; signed builds</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sponsor dialog"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-[#090a0c] p-1 rounded-lg border border-white/[0.08]">
          {(['monthly', 'one-time'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCadence(c)}
              className={`py-1.5 rounded-md text-xs font-medium capitalize cursor-pointer ${
                cadence === c ? 'bg-white/15 text-white' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {(['$5', '$15', '$50'] as const).map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => setTier(amount)}
              className={`py-2.5 rounded-xl border text-sm font-semibold tabular-nums cursor-pointer transition-colors ${
                tier === amount
                  ? 'bg-[#f4a261] border-[#f4a261] text-[#090a0c]'
                  : 'bg-[#0c0e13] border-white/10 text-neutral-200 hover:border-white/25'
              }`}
            >
              {amount}
            </button>
          ))}
        </div>

        {pledged ? (
          <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/25 p-3.5 flex items-center gap-2.5 text-xs text-emerald-300">
            <Check className="w-4 h-4 shrink-0" />
            <span>
              Thank you! Opening GitHub Sponsors for {tier} ({cadence}).
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPledged(true)}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#f4a261] hover:bg-[#f7b177] text-[#090a0c] text-xs font-semibold py-2.5 cursor-pointer"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Sponsor {tier} on GitHub</span>
            </button>
            <a
              href="https://github.com/ezekielrego"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[#171b23] border border-white/12 text-neutral-300 hover:text-white"
              aria-label="Open GitHub profile"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
