import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Box,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Cpu,
  Download,
  FileText,
  History,
  Info,
  Layers,
  Lock,
  MapPin,
  MoreVertical,
  PanelRightOpen,
  Play,
  PlayCircle,
  Scale,
  Share2,
  ShieldCheck,
  Star,
  Terminal,
  TrendingUp,
  Upload,
  Users,
  Wifi,
  Zap,
} from 'lucide-react';
import type {
  FeatureSpec,
  PlatformKey,
  ProjectApp,
  ReleaseArtifact,
  StepSpec,
} from '../../../lib/projectsLogic';
import { APP_MEDIA, TEAM_AVATARS } from '../data/media';
import { AppBrandBadge, GitHubIcon, PlatformIcon } from './BrandIcons';
import { LazyMedia } from './LazyMedia';
import { SplitDownloadButton } from './SplitDownloadButton';

export type DetailTabId =
  | 'overview'
  | 'downloads'
  | 'how-it-works'
  | 'documentation'
  | 'changelog'
  | 'community';

interface ProjectDetailViewProps {
  app: ProjectApp;
  allApps: ProjectApp[];
  selectedPlatform: PlatformKey;
  activeTab: DetailTabId;
  onChangeTab: (tab: DetailTabId) => void;
  onBackCatalog: () => void;
  onSelectApp: (slug: string) => void;
  onDownload: (app: ProjectApp, artifact: ReleaseArtifact) => void;
  onWatchDemo: (app: ProjectApp) => void;
  onToggleSidebarMobile: () => void;
}

const renderFeatureIcon = (icon: FeatureSpec['icon']) => {
  switch (icon) {
    case 'box':
      return <Box className="w-5 h-5" />;
    case 'trending':
      return <TrendingUp className="w-5 h-5" />;
    case 'map':
      return <MapPin className="w-5 h-5" />;
    case 'file':
      return <FileText className="w-5 h-5" />;
    case 'shield':
      return <ShieldCheck className="w-5 h-5" />;
    case 'wifi':
      return <Wifi className="w-5 h-5" />;
    case 'clock':
      return <Clock className="w-5 h-5" />;
    case 'terminal':
      return <Terminal className="w-5 h-5" />;
    case 'camera':
      return <Camera className="w-5 h-5" />;
    case 'layers':
      return <Layers className="w-5 h-5" />;
    case 'zap':
      return <Zap className="w-5 h-5" />;
    case 'lock':
      return <Lock className="w-5 h-5" />;
  }
};

const renderStepIcon = (icon: StepSpec['icon']) => {
  switch (icon) {
    case 'camera':
      return <Camera className="w-4 h-4 text-neutral-300" />;
    case 'upload':
      return <Upload className="w-4 h-4 text-neutral-300" />;
    case 'cpu':
      return <Cpu className="w-4 h-4 text-neutral-300" />;
    case 'chart':
      return <BarChart3 className="w-4 h-4 text-neutral-300" />;
    case 'share':
      return <Share2 className="w-4 h-4 text-neutral-300" />;
    case 'download':
      return <Download className="w-4 h-4 text-neutral-300" />;
    case 'shield':
      return <ShieldCheck className="w-4 h-4 text-neutral-300" />;
    case 'wifi':
      return <Wifi className="w-4 h-4 text-neutral-300" />;
    case 'clock':
      return <Clock className="w-4 h-4 text-neutral-300" />;
    case 'terminal':
      return <Terminal className="w-4 h-4 text-neutral-300" />;
  }
};

const FEATURE_ACCENT_STYLES: Record<FeatureSpec['accent'], string> = {
  amber: 'bg-amber-500/12 border-amber-500/30 text-amber-400',
  blue: 'bg-sky-500/12 border-sky-500/30 text-sky-400',
  violet: 'bg-violet-500/12 border-violet-500/30 text-violet-400',
  emerald: 'bg-emerald-500/12 border-emerald-500/30 text-emerald-400',
};

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  app,
  allApps,
  selectedPlatform,
  activeTab,
  onChangeTab,
  onBackCatalog,
  onSelectApp,
  onDownload,
  onWatchDemo,
  onToggleSidebarMobile,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [quickStartOs, setQuickStartOs] = useState<PlatformKey>(selectedPlatform);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [tabLoading, setTabLoading] = useState(false);

  const gallery = APP_MEDIA[app.slug]?.gallery ?? [];
  const totalSlides = Math.max(1, gallery.length);

  useEffect(() => {
    setSlideIdx(0);
  }, [app.slug]);

  const handleTabSwitch = (next: DetailTabId) => {
    if (next === activeTab) return;
    setTabLoading(true);
    onChangeTab(next);
    window.setTimeout(() => setTabLoading(false), 160);
  };

  const handleCopyCommand = (cmd: string) => {
    navigator.clipboard?.writeText(cmd).catch(() => {});
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1500);
  };

  const relatedApps = allApps.filter((a) => app.relatedSlugs.includes(a.slug)).slice(0, 3);

  const detailTabs: Array<{ id: DetailTabId; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <Info className="w-3.5 h-3.5" /> },
    { id: 'downloads', label: 'Downloads', icon: <Download className="w-3.5 h-3.5" /> },
    { id: 'how-it-works', label: 'How It Works', icon: <PlayCircle className="w-3.5 h-3.5" /> },
    { id: 'documentation', label: 'Documentation', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'changelog', label: 'Changelog', icon: <History className="w-3.5 h-3.5" /> },
    { id: 'community', label: 'Community', icon: <Users className="w-3.5 h-3.5" /> },
  ];

  const activeSlide = gallery[slideIdx % totalSlides];
  const secondaryTop = gallery[1] ?? gallery[0];
  const secondaryBottom = gallery[2] ?? gallery[1] ?? gallery[0];

  return (
    <div className="px-5 sm:px-7 py-5 space-y-5">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-400">
          <a
            href="/"
            className="hover:text-white transition-colors"
          >
            Pavwell Labs
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
          <button
            type="button"
            onClick={onBackCatalog}
            className="inline-flex items-center gap-1 text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Apps</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-[#8ab4f8] font-medium">{app.name}</span>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center -space-x-2">
            {TEAM_AVATARS.map((m) => (
              <div
                key={m.initials}
                title={m.name}
                className={`w-7 h-7 rounded-full bg-gradient-to-br ${m.bg} border-2 border-[#090a0c] flex items-center justify-center text-[10px] font-bold text-[#090a0c]`}
              >
                {m.initials}
              </div>
            ))}
            <div className="w-7 h-7 rounded-full bg-[#1a1d24] border-2 border-[#090a0c] flex items-center justify-center text-[10px] font-semibold text-neutral-300 tabular-nums">
              +8
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleSidebarMobile}
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#151820] border border-white/10 text-xs text-neutral-200 cursor-pointer"
          >
            <PanelRightOpen className="w-3.5 h-3.5 text-[#8ab4f8]" />
            <span>Project Info</span>
          </button>

          <button
            type="button"
            onClick={onBackCatalog}
            title="Back to All Applications"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.06] cursor-pointer"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* App Identity Header */}
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <AppBrandBadge slug={app.slug} size="lg" />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-white leading-tight">
              {app.name}
            </h1>
            <p className="text-sm text-neutral-300 mt-0.5">{app.tagline}</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-xs text-neutral-300">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/12 border border-emerald-500/25 text-emerald-400 font-medium">
                {app.channel}
              </span>
              <span className="font-mono text-neutral-300 tabular-nums">{app.version}</span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <div className="flex items-center gap-3 text-neutral-300">
                {app.platforms.map((plat) => (
                  <span key={plat} className="inline-flex items-center gap-1.5">
                    <PlatformIcon platform={plat} className="w-3.5 h-3.5 text-neutral-300" />
                    <span>{plat === 'macos' ? 'macOS' : plat === 'windows' ? 'Windows' : 'Linux'}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Bar + Stats Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <SplitDownloadButton
              app={app}
              selectedPlatform={selectedPlatform}
              onDownload={onDownload}
            />
            <button
              type="button"
              onClick={() => onWatchDemo(app)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14171f] hover:bg-[#1b202b] border border-white/15 text-[13px] font-medium text-neutral-100 transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Watch Demo</span>
            </button>
            <a
              href="https://github.com/ezekielrego"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14171f] hover:bg-[#1b202b] border border-white/15 text-[13px] font-medium text-neutral-100 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5 text-neutral-300" />
              <span>View Source</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs tabular-nums">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <strong className="text-sm font-semibold text-white">{app.rating}</strong>
              <span className="text-neutral-400">({app.reviewCountLabel})</span>
            </div>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <Download className="w-4 h-4 text-neutral-400" />
              <div>
                <strong className="text-white font-semibold">{app.downloadsLabel}</strong>{' '}
                <span className="text-neutral-400">Downloads</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <GitHubIcon className="w-4 h-4 text-neutral-300" />
              <div>
                <strong className="text-white font-semibold">{app.starsLabel}</strong>{' '}
                <span className="text-neutral-400">Stars</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <Scale className="w-4 h-4 text-neutral-400" />
              <span>{app.license}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Media Gallery (Main Carousel + 2 Stacked Thumbnails) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        <div className="lg:col-span-8 space-y-2.5">
          <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#0d1016] aspect-video">
            <LazyMedia
              src={activeSlide?.src ?? ''}
              alt={activeSlide?.alt ?? app.name}
              slug={app.slug}
              priority
              className="w-full h-full"
            />
            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() => setSlideIdx((i) => (i - 1 + totalSlides) % totalSlides)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#090a0c]/80 hover:bg-[#090a0c] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() => setSlideIdx((i) => (i + 1) % totalSlides)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#090a0c]/80 hover:bg-[#090a0c] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#090a0c]/80 border border-white/10 text-[11px] text-neutral-200 backdrop-blur-sm">
              {activeSlide?.label ?? app.heroCaption}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            {gallery.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                aria-label={`View slide ${idx + 1}: ${item.label}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  slideIdx === idx ? 'w-5 bg-[#8ab4f8]' : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3.5">
          <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-video lg:aspect-auto lg:h-full">
            <LazyMedia
              src={secondaryTop?.src ?? ''}
              alt={`${app.name} walkthrough video preview`}
              slug={app.slug}
              showPlayOverlay
              onClick={() => onWatchDemo(app)}
              className="w-full h-full"
            />
            <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-[#090a0c]/85 text-[11px] font-mono text-white tabular-nums">
              {app.demoDuration}
            </span>
          </div>

          <LazyMedia
            src={secondaryBottom?.src ?? ''}
            alt={`${app.name} terrain analysis detail`}
            slug={app.slug}
            onClick={() => setSlideIdx(Math.min(1, totalSlides - 1))}
            className="rounded-xl border border-white/10 aspect-video lg:aspect-auto lg:h-full"
          />
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-white/[0.08] pt-1">
        {detailTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => handleTabSwitch(t.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === t.id
                ? 'border-[#8ab4f8] bg-[#14171f]/80 text-white rounded-t-lg'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Loading State on Tab Switch */}
      {tabLoading && (
        <div className="space-y-4 py-2">
          <div className="h-5 w-48 rounded skeleton-shimmer" />
          <div className="h-16 w-full rounded-xl skeleton-shimmer" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 rounded-xl skeleton-shimmer" />
            ))}
          </div>
        </div>
      )}

      {/* Overview Tab */}
      {!tabLoading && activeTab === 'overview' && (
        <div className="space-y-6">
          {/* What App Does */}
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-white">What {app.name} Does</h2>
            <p className="text-[13.5px] text-neutral-300 leading-relaxed max-w-4xl">
              {app.summary}
            </p>
          </section>

          {/* Core Features */}
          <section className="space-y-3">
            <h2 className="text-base font-semibold text-white">Core Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
              {app.features.map((feat) => (
                <div
                  key={feat.id}
                  className="rounded-xl bg-[#111318] border border-white/[0.08] p-3.5 flex items-start gap-3"
                >
                  <div
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${FEATURE_ACCENT_STYLES[feat.accent]}`}
                  >
                    {renderFeatureIcon(feat.icon)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[13px] font-semibold text-white leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-[11.5px] text-neutral-400 leading-snug mt-1">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* How It Works */}
          <section className="space-y-3">
            <h2 className="text-base font-semibold text-white">How It Works</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
              {app.howItWorks.map((step, idx) => (
                <div key={step.step} className="flex items-stretch gap-2">
                  <div className="flex-1 rounded-xl bg-[#111318] border border-white/[0.08] p-3.5 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#e67e22] text-[#090a0c] text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {step.step}
                      </span>
                      {renderStepIcon(step.icon)}
                      <h3 className="text-xs font-semibold text-white leading-tight">{step.title}</h3>
                    </div>
                    <p className="text-[11px] text-neutral-400 leading-snug">{step.description}</p>
                  </div>
                  {idx < app.howItWorks.length - 1 && (
                    <div className="hidden xl:flex items-center text-neutral-600 shrink-0">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Installation & Quick Start + Available Downloads */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            <section className="xl:col-span-5 rounded-xl bg-[#111318] border border-white/[0.08] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-white">Installation &amp; Quick Start</h2>
                <button
                  type="button"
                  onClick={() => handleCopyCommand(app.quickStart[quickStartOs].command)}
                  className="inline-flex items-center gap-1 text-[11px] text-neutral-400 hover:text-white cursor-pointer"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Copied CLI</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy CLI</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1.5 bg-[#090a0c] p-1 rounded-lg border border-white/[0.06]">
                {(['windows', 'macos', 'linux'] as PlatformKey[]).map((os) => (
                  <button
                    key={os}
                    type="button"
                    onClick={() => setQuickStartOs(os)}
                    className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      quickStartOs === os
                        ? 'bg-[#8ab4f8] text-[#090a0c] font-semibold'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    <PlatformIcon platform={os} className="w-3.5 h-3.5" />
                    <span>{os === 'macos' ? 'macOS' : os === 'windows' ? 'Windows' : 'Linux'}</span>
                  </button>
                ))}
              </div>

              <ol className="space-y-2 text-xs text-neutral-300">
                {app.quickStart[quickStartOs].steps.map((text, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#e67e22] text-[#090a0c] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{text}</span>
                  </li>
                ))}
              </ol>

              <div className="rounded-lg bg-[#090a0c] border border-white/[0.08] px-3 py-2 font-mono text-[11px] text-sky-300 overflow-x-auto whitespace-nowrap">
                $ {app.quickStart[quickStartOs].command}
              </div>
            </section>

            <section className="xl:col-span-7 rounded-xl bg-[#111318] border border-white/[0.08] p-4 space-y-3 overflow-x-auto">
              <h2 className="text-sm font-semibold text-white">Available Downloads</h2>
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/[0.08] text-neutral-400">
                    <th className="py-2 pr-3 font-medium">Platform</th>
                    <th className="py-2 pr-3 font-medium">File Name</th>
                    <th className="py-2 pr-3 font-medium">Size</th>
                    <th className="py-2 pr-3 font-medium">Version</th>
                    <th className="py-2 pr-3 font-medium">Channel</th>
                    <th className="py-2 text-right font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] tabular-nums">
                  {app.artifacts.map((art) => (
                    <tr key={art.fileName} className="hover:bg-white/[0.02]">
                      <td className="py-2.5 pr-3 whitespace-nowrap">
                        <span className="inline-flex items-center gap-2 font-medium text-white">
                          <PlatformIcon platform={art.platform} className="w-3.5 h-3.5 text-neutral-300" />
                          <span>{art.platformLabel}</span>
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-[11.5px] text-neutral-300 whitespace-nowrap">
                        {art.fileName}
                      </td>
                      <td className="py-2.5 pr-3 text-neutral-400 whitespace-nowrap">{art.size}</td>
                      <td className="py-2.5 pr-3 font-mono text-neutral-300 whitespace-nowrap">
                        {art.version}
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/12 text-emerald-400 text-[11px] font-medium">
                          {art.channel}
                        </span>
                      </td>
                      <td className="py-2.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onDownload(app, art)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#8ab4f8] hover:bg-[#9dc2ff] text-[#090a0c] text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <Download className="w-3 h-3" />
                          <span>Download</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>

          {/* Works Well With */}
          <section className="space-y-3 pt-1">
            <h2 className="text-base font-semibold text-white">Works Well With</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {relatedApps.map((rel) => (
                <div
                  key={rel.slug}
                  className="rounded-xl bg-[#111318] border border-white/[0.08] p-3.5 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <AppBrandBadge slug={rel.slug} size="md" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white truncate">{rel.name}</span>
                        <span className="text-[11px] text-emerald-400">{rel.channel}</span>
                        <span className="text-[11px] font-mono text-neutral-400">{rel.version}</span>
                      </div>
                      <p className="text-[11.5px] text-neutral-400 leading-snug mt-1 line-clamp-2">
                        {rel.tagline}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectApp(rel.slug)}
                    className="px-2.5 py-1.5 rounded-lg bg-[#171b23] hover:bg-[#202632] border border-white/12 text-[11px] font-medium text-neutral-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Downloads Tab */}
      {!tabLoading && activeTab === 'downloads' && (
        <div className="rounded-xl bg-[#111318] border border-white/[0.08] p-5 space-y-4">
          <h2 className="text-base font-semibold text-white">Verified Checksums &amp; Installers</h2>
          <div className="space-y-3">
            {app.artifacts.map((art) => (
              <div
                key={art.fileName}
                className="rounded-xl bg-[#0c0e13] border border-white/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <PlatformIcon platform={art.platform} className="w-4 h-4 text-[#8ab4f8]" />
                    <span>{art.platformLabel}</span>
                    <span className="font-mono text-xs text-neutral-400">({art.size})</span>
                  </div>
                  <p className="text-xs font-mono text-neutral-300">{art.fileName}</p>
                  <p className="text-[11px] font-mono text-neutral-500 truncate">
                    SHA-256: {art.sha256}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDownload(app, art)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8ab4f8] hover:bg-[#9dc2ff] text-[#090a0c] text-xs font-semibold shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download {art.version}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* How It Works Tab */}
      {!tabLoading && activeTab === 'how-it-works' && (
        <div className="rounded-xl bg-[#111318] border border-white/[0.08] p-5 space-y-4">
          <h2 className="text-base font-semibold text-white">Architecture &amp; Pipeline Workflow</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {app.howItWorks.map((step) => (
              <div
                key={step.step}
                className="rounded-xl bg-[#0c0e13] border border-white/[0.08] p-4 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#e67e22] text-[#090a0c] text-xs font-bold flex items-center justify-center tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Documentation Tab */}
      {!tabLoading && activeTab === 'documentation' && (
        <div className="space-y-3.5">
          {app.docs.map((doc) => (
            <div
              key={doc.title}
              className="rounded-xl bg-[#111318] border border-white/[0.08] p-5 space-y-2.5"
            >
              <h2 className="text-sm font-semibold text-white">{doc.title}</h2>
              <p className="text-xs text-neutral-300 leading-relaxed">{doc.summary}</p>
              {doc.codeSample && (
                <pre className="rounded-lg bg-[#090a0c] border border-white/[0.08] p-3 text-[11.5px] font-mono text-sky-300 overflow-x-auto">
                  {doc.codeSample}
                </pre>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Changelog Tab */}
      {!tabLoading && activeTab === 'changelog' && (
        <div className="space-y-3.5">
          {app.changelog.map((rel) => (
            <div
              key={rel.version}
              className="rounded-xl bg-[#111318] border border-white/[0.08] p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-sm font-semibold text-white">{rel.version}</span>
                  <span className="text-xs text-emerald-400">{rel.channel}</span>
                </div>
                <span className="text-xs text-neutral-400 tabular-nums">{rel.date}</span>
              </div>
              <h3 className="text-xs font-medium text-neutral-200">{rel.headline}</h3>
              <ul className="list-disc pl-5 space-y-1 text-xs text-neutral-400">
                {rel.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Community Tab */}
      {!tabLoading && activeTab === 'community' && (
        <div className="rounded-xl bg-[#111318] border border-white/[0.08] p-5 space-y-4">
          <h2 className="text-base font-semibold text-white">Contribute to {app.name}</h2>
          <p className="text-xs text-neutral-300 leading-relaxed max-w-2xl">
            Join contributors maintaining {app.githubRepo}. File reproducible bug reports, test beta builds, or open pull requests on GitHub.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/ezekielrego"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8ab4f8] text-[#090a0c] text-xs font-semibold"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Open Repository</span>
            </a>
            <button
              type="button"
              onClick={() => handleTabSwitch('documentation')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#171b23] border border-white/15 text-xs font-medium text-neutral-200 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Contributor Docs</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
