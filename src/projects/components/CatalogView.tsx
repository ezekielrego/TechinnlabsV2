import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  ChevronDown,
  ChevronRight,
  Code2,
  FolderKanban,
  LayoutGrid,
  List,
  MoreVertical,
  Search,
  SlidersHorizontal,
  Star,
  Download,
  PanelRightOpen,
  X,
} from 'lucide-react';
import type {
  PlatformKey,
  ProjectApp,
  ReleaseArtifact,
  SortKey,
  ViewMode,
} from '../../../lib/projectsLogic';
import { APP_COLLECTIONS } from '../data/apps';
import { APP_MEDIA, TEAM_AVATARS } from '../data/media';
import { AppBrandBadge, PlatformIcon } from './BrandIcons';
import { LazyMedia } from './LazyMedia';
import { SplitDownloadButton } from './SplitDownloadButton';

const CATEGORY_TABS = ['All', 'Utilities', 'Communication', 'Network', 'Media', 'Developer'] as const;

interface CatalogViewProps {
  apps: ProjectApp[];
  selectedPlatform: PlatformKey;
  isLoading: boolean;
  onSelectApp: (slug: string) => void;
  onDownload: (app: ProjectApp, artifact: ReleaseArtifact) => void;
  onWatchDemo: (app: ProjectApp) => void;
  onToggleSidebarMobile: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  apps,
  selectedPlatform,
  isLoading,
  onSelectApp,
  onDownload,
  onWatchDemo,
  onToggleSidebarMobile,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [platformFilter, setPlatformFilter] = useState<PlatformKey | 'all'>('all');
  const [licenseFilter, setLicenseFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortKey>('popular');
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false);
  const [sortPopoverOpen, setSortPopoverOpen] = useState(false);
  const [viewTransitionLoading, setViewTransitionLoading] = useState(false);

  const filterRef = useRef<HTMLDivElement | null>(null);
  const sortRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const closeMenus = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setFilterPopoverOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', closeMenus);
    return () => document.removeEventListener('mousedown', closeMenus);
  }, []);

  const switchView = (mode: ViewMode) => {
    if (mode === viewMode) return;
    setViewTransitionLoading(true);
    setViewMode(mode);
    window.setTimeout(() => setViewTransitionLoading(false), 180);
  };

  const licenses = ['All', 'MIT License', 'GPL-3.0', 'AGPL-3.0'];

  const filteredApps = apps
    .filter((app) => {
      if (activeCategory !== 'All') {
        const matchPrimary = app.primaryFilterCategory === activeCategory;
        const matchTag = app.categories.some((c) => c.toLowerCase() === activeCategory.toLowerCase());
        if (!matchPrimary && !matchTag) return false;
      }
      if (platformFilter !== 'all' && !app.platforms.includes(platformFilter)) return false;
      if (licenseFilter !== 'All' && app.license !== licenseFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${app.name} ${app.tagline} ${app.categories.join(' ')} ${app.license}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
        case 'name':
          return a.name.localeCompare(b.name);
        case 'popular':
        default:
          return b.downloadsCount - a.downloadsCount;
      }
    });

  const sortLabels: Record<SortKey, string> = {
    popular: 'Most Popular',
    rating: 'Highest Rated',
    newest: 'Newest Release',
    name: 'Name A–Z',
  };

  const activeFilterCount = (platformFilter !== 'all' ? 1 : 0) + (licenseFilter !== 'All' ? 1 : 0);

  return (
    <div className="px-5 sm:px-7 py-5 space-y-5">
      {/* Top Breadcrumb & Team Stack Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-400">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/[0.06] text-neutral-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Pavwell Labs</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-neutral-400">Apps</span>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-[#8ab4f8] font-medium">All Applications</span>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center -space-x-2" title="Active contributors">
            {TEAM_AVATARS.map((member) => (
              <div
                key={member.initials}
                title={member.name}
                className={`w-7 h-7 rounded-full bg-gradient-to-br ${member.bg} border-2 border-[#090a0c] flex items-center justify-center text-[10px] font-bold text-[#090a0c]`}
              >
                {member.initials}
              </div>
            ))}
            <div className="w-7 h-7 rounded-full bg-[#1a1d24] border-2 border-[#090a0c] flex items-center justify-center text-[10px] font-semibold text-neutral-300 tabular-nums">
              +8
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search applications"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleSidebarMobile}
            aria-label="Open Downloads & Activity panel"
            className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#151820] border border-white/10 text-xs text-neutral-200 cursor-pointer"
          >
            <PanelRightOpen className="w-3.5 h-3.5 text-[#8ab4f8]" />
            <span>Activity</span>
          </button>

          <button
            type="button"
            onClick={() => onWatchDemo(apps.find((a) => a.slug === 'devchat') ?? apps[0])}
            aria-label="Open interactive walkthrough"
            className="hidden sm:inline-flex p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
            All Applications
          </h1>
          <p className="text-[13.5px] text-neutral-400 mt-1">
            Browse, download, and manage open-source applications from Pavwell Labs.
          </p>
        </div>

        {searchOpen && (
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search apps, licenses..."
              className="w-full rounded-lg bg-[#111318] border border-white/15 pl-8 pr-8 py-1.5 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#8ab4f8]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* View Mode Tabs + Filters / Sort Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'grid', label: 'Grid', icon: LayoutGrid },
              { id: 'list', label: 'List', icon: List },
              { id: 'collections', label: 'Collections', icon: FolderKanban },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => switchView(id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === id
                  ? 'border-[#8ab4f8] text-white'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 pb-2">
          {/* Filters dropdown */}
          <div ref={filterRef} className="relative">
            <button
              type="button"
              onClick={() => setFilterPopoverOpen((p) => !p)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#12151c] hover:bg-[#181c26] border border-white/10 text-xs font-medium text-neutral-200 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-400" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
            </button>
            {filterPopoverOpen && (
              <div className="absolute right-0 top-[calc(100%+6px)] z-30 w-60 rounded-xl bg-[#151820] border border-white/15 shadow-2xl p-3 space-y-3">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-medium text-neutral-400">Platform</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['all', 'windows', 'macos', 'linux'] as const).map((plat) => (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => setPlatformFilter(plat)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs text-left capitalize transition-colors cursor-pointer ${
                          platformFilter === plat
                            ? 'bg-[#8ab4f8] text-[#090a0c] font-semibold'
                            : 'bg-[#0c0e13] text-neutral-300 hover:bg-white/10'
                        }`}
                      >
                        {plat === 'all' ? 'All OS' : plat === 'macos' ? 'macOS' : plat}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="text-[11px] font-medium text-neutral-400">License</div>
                  <div className="flex flex-wrap gap-1.5">
                    {licenses.map((lic) => (
                      <button
                        key={lic}
                        type="button"
                        onClick={() => setLicenseFilter(lic)}
                        className={`px-2 py-1 rounded-md text-[11px] transition-colors cursor-pointer ${
                          licenseFilter === lic
                            ? 'bg-[#8ab4f8] text-[#090a0c] font-semibold'
                            : 'bg-[#0c0e13] text-neutral-300 hover:bg-white/10'
                        }`}
                      >
                        {lic}
                      </button>
                    ))}
                  </div>
                </div>
                {(platformFilter !== 'all' || licenseFilter !== 'All') && (
                  <button
                    type="button"
                    onClick={() => {
                      setPlatformFilter('all');
                      setLicenseFilter('All');
                    }}
                    className="w-full py-1.5 text-[11px] text-[#8ab4f8] hover:text-sky-300 text-center cursor-pointer"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Sort dropdown */}
          <div ref={sortRef} className="relative">
            <button
              type="button"
              onClick={() => setSortPopoverOpen((p) => !p)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#12151c] hover:bg-[#181c26] border border-white/10 text-xs font-medium text-neutral-200 transition-colors cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
              <span>{sortLabels[sortBy]}</span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
            </button>
            {sortPopoverOpen && (
              <div className="absolute right-0 top-[calc(100%+6px)] z-30 w-44 rounded-xl bg-[#151820] border border-white/15 shadow-2xl p-1.5">
                {(Object.keys(sortLabels) as SortKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSortBy(key);
                      setSortPopoverOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      sortBy === key
                        ? 'bg-[#8ab4f8] text-[#090a0c] font-semibold'
                        : 'text-neutral-300 hover:bg-white/8'
                    }`}
                  >
                    {sortLabels[key]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Count + Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-[13px] text-neutral-300 font-medium tabular-nums">
          {filteredApps.length} {filteredApps.length === 1 ? 'Application' : 'Applications'}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#8ab4f8] text-[#090a0c] font-semibold'
                  : 'bg-[#12151c] hover:bg-[#1a1f29] border border-white/10 text-neutral-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading Skeleton State */}
      {(isLoading || viewTransitionLoading) && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#111318] border border-white/[0.08] p-3.5 space-y-3"
            >
              <div className="aspect-video w-full rounded-lg skeleton-shimmer" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl skeleton-shimmer" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-3.5 w-1/2 rounded skeleton-shimmer" />
                  <div className="h-3 w-1/3 rounded skeleton-shimmer" />
                </div>
              </div>
              <div className="h-8 w-full rounded skeleton-shimmer" />
            </div>
          ))}
        </div>
      )}

      {/* Empty Search / Filter State */}
      {!isLoading && !viewTransitionLoading && filteredApps.length === 0 && (
        <div className="rounded-2xl bg-[#111318] border border-white/[0.08] py-14 px-6 text-center space-y-3">
          <Search className="w-7 h-7 text-neutral-500 mx-auto" />
          <h2 className="text-base font-semibold text-white">No matching applications</h2>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            Try clearing your search query or switching back to All categories and platforms.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
              setPlatformFilter('all');
              setLicenseFilter('All');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#8ab4f8] text-[#090a0c] text-xs font-semibold cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      )}

      {/* Grid View */}
      {!isLoading && !viewTransitionLoading && filteredApps.length > 0 && viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredApps.map((app, index) => (
            <article
              key={app.slug}
              className={`rounded-xl bg-[#111318] transition-all duration-200 flex flex-col justify-between p-3.5 ${
                app.featured
                  ? 'border border-amber-500/45 shadow-[0_0_24px_rgba(245,158,11,0.08)]'
                  : 'border border-white/[0.08] hover:border-white/[0.18]'
              }`}
            >
              <div className="space-y-3">
                {/* Preview Media */}
                <div className="relative">
                  <LazyMedia
                    src={APP_MEDIA[app.slug]?.thumbnail ?? ''}
                    alt={`${app.name} application interface preview`}
                    slug={app.slug}
                    priority={index < 3}
                    showPlayOverlay={app.slug === 'photo-detective'}
                    onClick={() =>
                      app.slug === 'photo-detective' ? onWatchDemo(app) : onSelectApp(app.slug)
                    }
                    className="aspect-video w-full rounded-lg border border-white/[0.08]"
                  />
                  {app.featured && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#1a1510]/90 border border-amber-400/40 text-amber-300 text-[11px] font-medium backdrop-blur-sm">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                {/* Title + Channel + Version */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <AppBrandBadge slug={app.slug} size="md" />
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onSelectApp(app.slug)}
                        className="text-[15px] font-semibold text-white hover:text-[#8ab4f8] transition-colors truncate block text-left cursor-pointer"
                      >
                        {app.name}
                      </button>
                      <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                        <span className="text-emerald-400 font-medium">{app.channel}</span>
                        <span className="text-neutral-500">·</span>
                        <span className="text-neutral-400 font-mono tabular-nums">{app.version}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[12.5px] text-neutral-300 leading-relaxed line-clamp-2 min-h-[38px]">
                  {app.tagline}
                </p>

                {/* Categories */}
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  {app.categories.map((cat, idx) => (
                    <span
                      key={cat}
                      className={`px-2 py-0.5 rounded-md border ${
                        idx === 0
                          ? 'bg-sky-500/12 border-sky-400/20 text-sky-300'
                          : 'bg-amber-500/12 border-amber-400/20 text-amber-300'
                      }`}
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Meta + Actions */}
              <div className="pt-3.5 mt-3.5 border-t border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11.5px] text-neutral-400 tabular-nums">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 text-neutral-300">
                      {app.platforms.map((plat) => (
                        <PlatformIcon key={plat} platform={plat} className="w-3.5 h-3.5" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-neutral-400">
                      <Code2 className="w-3 h-3" />
                      <span>{app.license}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="inline-flex items-center gap-1 text-neutral-200">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>
                        {app.rating} ({app.reviewCountLabel})
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-neutral-300">
                      <Download className="w-3 h-3 text-neutral-400" />
                      <span>{app.downloadsLabel}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <SplitDownloadButton
                      app={app}
                      selectedPlatform={selectedPlatform}
                      compact={!app.featured}
                      onDownload={onDownload}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectApp(app.slug)}
                    className="px-3.5 py-2 rounded-lg bg-[#171b23] hover:bg-[#1f2430] border border-white/12 text-xs font-medium text-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* List View */}
      {!isLoading && !viewTransitionLoading && filteredApps.length > 0 && viewMode === 'list' && (
        <div className="rounded-xl bg-[#111318] border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden">
          {filteredApps.map((app) => (
            <div
              key={app.slug}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <AppBrandBadge slug={app.slug} size="md" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectApp(app.slug)}
                      className="text-sm font-semibold text-white hover:text-[#8ab4f8] cursor-pointer"
                    >
                      {app.name}
                    </button>
                    <span className="text-[11px] font-mono text-neutral-400 tabular-nums">{app.version}</span>
                    <span className="text-[11px] text-emerald-400">{app.channel}</span>
                  </div>
                  <p className="text-xs text-neutral-400 truncate mt-0.5">{app.tagline}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <div className="flex items-center gap-1.5 text-neutral-300">
                  {app.platforms.map((p) => (
                    <PlatformIcon key={p} platform={p} className="w-3.5 h-3.5" />
                  ))}
                </div>
                <span className="text-xs text-neutral-400 w-24">{app.license}</span>
                <span className="inline-flex items-center gap-1 text-xs text-neutral-200 tabular-nums w-20">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  {app.rating}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-neutral-300 tabular-nums w-16">
                  <Download className="w-3.5 h-3.5 text-neutral-400" />
                  {app.downloadsLabel}
                </span>
                <div className="flex items-center gap-2">
                  <SplitDownloadButton
                    app={app}
                    selectedPlatform={selectedPlatform}
                    compact
                    onDownload={onDownload}
                  />
                  <button
                    type="button"
                    onClick={() => onSelectApp(app.slug)}
                    className="px-3 py-2 rounded-lg bg-[#171b23] hover:bg-[#1f2430] border border-white/12 text-xs font-medium text-neutral-200 cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Collections View */}
      {!isLoading && !viewTransitionLoading && viewMode === 'collections' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {APP_COLLECTIONS.map((col) => {
            const suiteApps = apps.filter((a) => col.appSlugs.includes(a.slug));
            return (
              <div
                key={col.id}
                className="rounded-xl bg-[#111318] border border-white/[0.08] p-4 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h2 className="text-sm font-semibold text-white">{col.title}</h2>
                  <p className="text-xs text-neutral-400 leading-relaxed">{col.description}</p>
                </div>
                <div className="space-y-2">
                  {suiteApps.map((app) => (
                    <button
                      key={app.slug}
                      type="button"
                      onClick={() => onSelectApp(app.slug)}
                      className="w-full flex items-center justify-between gap-2.5 p-2 rounded-lg bg-[#0b0d12] hover:bg-white/[0.05] border border-white/[0.06] text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <AppBrandBadge slug={app.slug} size="sm" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">{app.name}</div>
                          <div className="text-[11px] text-neutral-400 truncate">{app.version}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
