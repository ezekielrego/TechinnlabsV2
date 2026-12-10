import React, { useState } from 'react';
import {
  Activity,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  GitFork,
  Heart,
  AlertCircle,
  MessageSquare,
  Play,
  Rocket,
  Send,
  Star,
  Users,
  X,
  ArrowRight,
  FileText,
  RefreshCw,
} from 'lucide-react';
import type {
  ActivityEvent,
  CommentItem,
  DownloadItem,
  ProjectApp,
} from '../../../lib/projectsLogic';
import { formatCompactCount, validateCommentInput } from '../../../lib/projectsLogic';
import { APP_MEDIA } from '../data/media';
import { AppBrandBadge, DiscordIcon, GitHubIcon, PlatformIcon } from './BrandIcons';
import { LazyMedia } from './LazyMedia';

interface SidebarPanelProps {
  mode: 'catalog' | 'detail';
  activeApp: ProjectApp;
  apps: ProjectApp[];
  activities: ActivityEvent[];
  downloads: DownloadItem[];
  comments: CommentItem[];
  onCloseMobile?: () => void;
  onSelectApp: (slug: string) => void;
  onWatchDemo: (app: ProjectApp) => void;
  onOpenDonate: (app?: ProjectApp) => void;
  onJumpDetailTab?: (tab: 'overview' | 'downloads' | 'how-it-works' | 'documentation' | 'changelog' | 'community') => void;
  onAddComment: (appSlug: string, author: string, message: string) => void;
  onRetryDownload: (item: DownloadItem) => void;
}

export const SidebarPanel: React.FC<SidebarPanelProps> = ({
  mode,
  activeApp,
  apps,
  activities,
  downloads,
  comments,
  onCloseMobile,
  onSelectApp,
  onWatchDemo,
  onOpenDonate,
  onJumpDetailTab,
  onAddComment,
  onRetryDownload,
}) => {
  const [tab, setTab] = useState<'primary' | 'downloads' | 'comments'>('primary');
  const [authorName, setAuthorName] = useState('');
  const [commentBody, setCommentBody] = useState('');
  const [commentError, setCommentError] = useState<string | null>(null);
  const [copiedSha, setCopiedSha] = useState<string | null>(null);

  const visibleComments =
    mode === 'detail' ? comments.filter((c) => c.appSlug === activeApp.slug) : comments;
  const displayCommentCount =
    mode === 'detail'
      ? activeApp.slug === 'miningsight'
        ? 22 + visibleComments.length
        : visibleComments.length
      : comments.length;

  const devChatApp = apps.find((a) => a.slug === 'devchat') ?? activeApp;
  const activeCount = downloads.filter((d) => d.status === 'downloading').length;

  const handleCopySha = (sha: string) => {
    navigator.clipboard?.writeText(sha).catch(() => {});
    setCopiedSha(sha);
    window.setTimeout(() => setCopiedSha(null), 1500);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateCommentInput(authorName, commentBody);
    if (!check.valid) {
      setCommentError(check.error ?? 'Please complete all fields.');
      return;
    }
    setCommentError(null);
    onAddComment(activeApp.slug, authorName.trim(), commentBody.trim());
    setCommentBody('');
  };

  const renderActivityIcon = (type: ActivityEvent['type']) => {
    switch (type) {
      case 'download':
        return (
          <div className="w-8 h-8 rounded-full bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-400 shrink-0">
            <Download className="w-4 h-4" />
          </div>
        );
      case 'release':
        return (
          <div className="w-8 h-8 rounded-full bg-amber-500/15 border border-amber-400/25 flex items-center justify-center text-amber-400 shrink-0">
            <Rocket className="w-4 h-4" />
          </div>
        );
      case 'stars':
        return (
          <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0">
            <GitHubIcon className="w-4 h-4" />
          </div>
        );
      case 'comment':
        return (
          <div className="w-8 h-8 rounded-full bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-300 shrink-0">
            <MessageSquare className="w-4 h-4" />
          </div>
        );
    }
  };

  return (
    <aside className="flex flex-col h-full bg-[#0c0e13] border-l border-white/[0.08] text-neutral-100">
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-white/[0.07]">
        <h2 className="text-[15px] font-semibold tracking-tight text-white">
          {mode === 'catalog' ? 'Downloads & Activity' : 'Project & Downloads'}
        </h2>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close activity sidebar"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 border-b border-white/[0.08] px-3">
        <button
          type="button"
          onClick={() => setTab('primary')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'primary'
              ? 'border-[#8ab4f8] text-white'
              : 'border-transparent text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Activity className="w-3.5 h-3.5 shrink-0" />
          <span>{mode === 'catalog' ? 'Activity' : 'Updates'}</span>
        </button>

        <button
          type="button"
          onClick={() => setTab('downloads')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'downloads'
              ? 'border-[#8ab4f8] text-white'
              : 'border-transparent text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>Downloads</span>
          {activeCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-sky-500/20 text-sky-300 text-[10px] tabular-nums">
              {activeCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setTab('comments')}
          className={`flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
            tab === 'comments'
              ? 'border-[#8ab4f8] text-white'
              : 'border-transparent text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>Comments</span>
          <span className="px-1.5 py-0.5 rounded-md bg-white/10 text-neutral-200 text-[10px] leading-none tabular-nums">
            {displayCommentCount}
          </span>
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {tab === 'downloads' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-neutral-400">
              <span>Transfer Queue</span>
              <span className="tabular-nums">{downloads.length} items</span>
            </div>
            {downloads.length === 0 ? (
              <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-5 text-center space-y-2">
                <Download className="w-6 h-6 text-neutral-500 mx-auto" />
                <p className="text-xs text-neutral-300 font-medium">No downloads yet</p>
                <p className="text-[11px] text-neutral-500">
                  Pick any application installer to monitor transfer speed and SHA-256 checksums here.
                </p>
              </div>
            ) : (
              downloads.map((dl) => (
                <div
                  key={dl.id}
                  className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3.5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                        <PlatformIcon platform={dl.platform} className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="truncate">{dl.appName}</span>
                        <span className="text-[11px] text-neutral-400 font-normal">{dl.version}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400 font-mono truncate mt-0.5">{dl.fileName}</p>
                    </div>
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-md shrink-0 tabular-nums ${
                        dl.status === 'completed'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-sky-500/15 text-sky-300'
                      }`}
                    >
                      {dl.status === 'completed' ? 'Verified' : `${dl.progress}%`}
                    </span>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 rounded-full ${
                        dl.status === 'completed' ? 'bg-emerald-400' : 'bg-[#8ab4f8]'
                      }`}
                      style={{ width: `${dl.progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-neutral-400 tabular-nums">
                    <span>
                      {dl.size} · {dl.startedAt}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopySha(dl.sha256)}
                        className="inline-flex items-center gap-1 text-neutral-300 hover:text-white cursor-pointer"
                      >
                        {copiedSha === dl.sha256 ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span>SHA copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>SHA-256</span>
                          </>
                        )}
                      </button>
                      {dl.status === 'completed' && (
                        <button
                          type="button"
                          onClick={() => onRetryDownload(dl)}
                          title="Download again"
                          className="text-sky-400 hover:text-sky-300 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'comments' && (
          <div className="space-y-3.5">
            <form
              onSubmit={handleCommentSubmit}
              className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3.5 space-y-2.5"
            >
              <div className="text-xs font-medium text-neutral-200">
                Leave feedback on {mode === 'detail' ? activeApp.name : 'Pavwell Labs'}
              </div>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg bg-[#090a0c] border border-white/10 px-3 py-1.5 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-sky-400"
              />
              <textarea
                rows={2}
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
                placeholder="Share benchmark results or release feedback..."
                className="w-full rounded-lg bg-[#090a0c] border border-white/10 px-3 py-1.5 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-sky-400 resize-none"
              />
              {commentError && <p className="text-[11px] text-rose-400">{commentError}</p>}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8ab4f8] hover:bg-[#9dc2ff] text-[#090a0c] text-xs font-semibold py-2 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post Comment</span>
              </button>
            </form>

            <div className="space-y-2.5">
              {visibleComments.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl bg-[#12151c] border border-white/[0.07] p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-white">{c.author}</span>
                    <span className="text-[11px] text-neutral-500">{c.timestamp}</span>
                  </div>
                  <div className="text-[11px] text-sky-400 font-medium">{c.appName}</div>
                  <p className="text-xs text-neutral-300 leading-relaxed">{c.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'primary' && mode === 'catalog' && (
          <>
            {/* Activity Timeline */}
            <div className="space-y-3.5">
              {activities.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => onSelectApp(ev.appSlug)}
                  className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-white/[0.04] transition-colors cursor-pointer group"
                >
                  {renderActivityIcon(ev.type)}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[12.5px] leading-snug text-neutral-200 font-medium group-hover:text-white transition-colors">
                        {ev.headline}
                      </p>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8ab4f8] shrink-0 mt-1" />
                    </div>
                    <p className="text-[11.5px] text-neutral-400 leading-snug mt-0.5 line-clamp-2">
                      {ev.detail}
                    </p>
                    <p className="text-[10.5px] text-neutral-500 mt-1 tabular-nums">{ev.timestamp}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Watch DevChat in Action Card */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3 flex items-center gap-3">
              <LazyMedia
                src={APP_MEDIA.devchat.thumbnail}
                alt="Watch DevChat demo preview"
                slug="devchat"
                showPlayOverlay
                onClick={() => onWatchDemo(devChatApp)}
                className="w-28 aspect-video rounded-lg border border-white/10 shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <div>
                  <h3 className="text-xs font-semibold text-white leading-tight">
                    Watch DevChat in Action
                  </h3>
                  <p className="text-[11px] text-neutral-400 leading-snug mt-0.5">
                    A 2-min overview of features, setup, and use cases.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onWatchDemo(devChatApp)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8ab4f8] hover:bg-[#9dc2ff] text-[#090a0c] text-xs font-semibold py-1.5 transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-[#090a0c]" />
                  <span>Watch Demo</span>
                </button>
              </div>
            </div>

            {/* Support Pavwell Labs */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500/15 border border-amber-400/25 flex items-center justify-center text-amber-400 shrink-0">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[13px] font-semibold text-white">Support Pavwell Labs</h3>
                  <p className="text-[11.5px] text-neutral-400 leading-snug mt-0.5">
                    Help us build and maintain high-quality open-source applications.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenDonate()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#f4a261] hover:bg-[#f7b177] text-[#090a0c] text-xs font-semibold py-2 transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" />
                <span>Donate on GitHub</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </button>
            </div>

            {/* Join the Community */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-300 shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[13px] font-semibold text-white">Join the Community</h3>
                  <p className="text-[11.5px] text-neutral-400 leading-snug mt-0.5">
                    Discuss apps, get support, share ideas, and stay up to date.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#7b8cff] hover:bg-[#8d9cff] text-[#090a0c] text-xs font-semibold py-2 transition-colors whitespace-nowrap"
                >
                  <DiscordIcon className="w-3.5 h-3.5" />
                  <span>Join on Discord</span>
                </a>
                <a
                  href="https://github.com/ezekielrego"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#171b23] hover:bg-[#1e232e] border border-white/15 text-neutral-100 text-xs font-medium py-2 transition-colors whitespace-nowrap"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </>
        )}

        {tab === 'primary' && mode === 'detail' && (
          <>
            {/* Latest release card */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3.5 flex items-start gap-3">
              <AppBrandBadge slug={activeApp.slug} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white truncate">
                    Latest release {activeApp.version}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded shrink-0">
                    {activeApp.channel} channel
                  </span>
                </div>
                <p className="text-[11px] text-neutral-400 mt-0.5 tabular-nums">
                  Released {activeApp.changelog[0]?.date ?? activeApp.releaseDate}
                </p>
                <button
                  type="button"
                  onClick={() => onJumpDetailTab?.('changelog')}
                  className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#8ab4f8] hover:text-sky-300 cursor-pointer"
                >
                  <span>View changelog</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Download Activity sparkline */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-300">
                <Download className="w-3.5 h-3.5 text-neutral-400" />
                <span>Download Activity</span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <div className="text-lg font-bold text-white tabular-nums leading-tight">
                    {activeApp.weeklyDownloads.toLocaleString()}
                  </div>
                  <div className="text-[10.5px] text-neutral-400 leading-tight mt-0.5">
                    Windows downloads this week
                  </div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white tabular-nums leading-tight">
                    {activeApp.downloadsCount.toLocaleString()}
                  </div>
                  <div className="text-[10.5px] text-neutral-400 leading-tight mt-0.5">
                    Total downloads (all platforms)
                  </div>
                </div>
                <svg viewBox="0 0 88 34" className="w-20 h-9 shrink-0 overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="dlSpark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2 28 L18 22 L34 25 L50 14 L66 17 L84 6 L84 32 L2 32 Z"
                    fill="url(#dlSpark)"
                  />
                  <path
                    d="M2 28 L18 22 L34 25 L50 14 L66 17 L84 6"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* GitHub repo card */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3.5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-white truncate">
                <GitHubIcon className="w-4 h-4 text-neutral-200 shrink-0" />
                <span className="truncate">GitHub — {activeApp.githubRepo}</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                <div className="flex items-center gap-3 text-neutral-300">
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <strong className="text-white">{formatCompactCount(activeApp.starsCount)}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{activeApp.forksCount}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{activeApp.issuesCount}</span>
                  </span>
                </div>
                <a
                  href={`https://github.com/ezekielrego`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#171b23] hover:bg-[#1f2430] border border-white/15 text-[11px] font-medium text-neutral-200 whitespace-nowrap"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Need Help */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3.5 space-y-3">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/8 border border-white/15 flex items-center justify-center text-neutral-300 shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-white">Need Help?</h3>
                  <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                    Find guides, setup instructions, and get support from the community.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onJumpDetailTab?.('documentation')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8ab4f8] hover:bg-[#9dc2ff] text-[#090a0c] text-xs font-semibold py-2 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Documentation</span>
                </button>
                <button
                  type="button"
                  onClick={() => onJumpDetailTab?.('community')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#171b23] hover:bg-[#1e232e] border border-white/15 text-neutral-100 text-xs font-medium py-2 transition-colors cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Community</span>
                </button>
              </div>
            </div>

            {/* Support this Project */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3.5 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-amber-500/15 border border-amber-400/25 flex items-center justify-center text-amber-400 shrink-0">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-white">Support this Project</h3>
                  <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                    Help us continue developing {activeApp.name} with new features and long-term maintenance.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenDonate(activeApp)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#f4a261] hover:bg-[#f7b177] text-[#090a0c] text-xs font-semibold py-2 transition-colors cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" />
                <span>Donate on GitHub</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </button>
            </div>

            {/* Recent Update */}
            <div className="rounded-xl bg-[#12151c] border border-white/[0.08] p-3.5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <FileText className="w-3.5 h-3.5 text-sky-400" />
                <span>Recent Update</span>
              </div>
              <div className="text-xs font-medium text-neutral-200">
                {activeApp.version} — {activeApp.changelog[0]?.headline ?? 'Performance release'}
              </div>
              <ul className="space-y-1 text-[11px] text-neutral-400 list-disc pl-4">
                {(activeApp.changelog[0]?.notes ?? []).map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onJumpDetailTab?.('changelog')}
                className="inline-flex items-center gap-1 pt-1 text-[11px] font-medium text-[#8ab4f8] hover:text-sky-300 cursor-pointer"
              >
                <span>View full changelog</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
