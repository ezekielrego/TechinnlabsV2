import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Loader2, Download } from 'lucide-react';
import {
  advanceDownloadProgress,
  type ActivityEvent,
  type CommentItem,
  type DownloadItem,
  type PlatformKey,
  type ProjectApp,
  type ReleaseArtifact,
} from '../../lib/projectsLogic';
import {
  APPLICATIONS,
  INITIAL_ACTIVITY,
  INITIAL_COMMENTS,
  INITIAL_DOWNLOADS,
} from './data/apps';
import type { DetailTabId } from './components/ProjectDetailView';
import { SidebarPanel } from './components/SidebarPanel';

const CatalogView = lazy(() =>
  import('./components/CatalogView').then((m) => ({ default: m.CatalogView })),
);
const ProjectDetailView = lazy(() =>
  import('./components/ProjectDetailView').then((m) => ({ default: m.ProjectDetailView })),
);
const DemoVideoModal = lazy(() =>
  import('./components/DemoVideoModal').then((m) => ({ default: m.DemoVideoModal })),
);
const DonateModal = lazy(() =>
  import('./components/DonateModal').then((m) => ({ default: m.DonateModal })),
);

function parseSlugFromLocation(): string | null {
  const path = window.location.pathname.replace(/\/+$/, '');
  const match = path.match(/^\/projects\/([^/]+)$/);
  if (!match) return null;
  const candidate = match[1];
  return APPLICATIONS.some((a) => a.slug === candidate) ? candidate : null;
}

function detectClientPlatform(): PlatformKey {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent.toLowerCase() : '';
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('linux') && !ua.includes('android')) return 'linux';
  return 'windows';
}

const WorkspaceSkeleton: React.FC = () => (
  <div className="px-6 py-6 space-y-5">
    <div className="h-4 w-48 rounded skeleton-shimmer" />
    <div className="h-8 w-64 rounded skeleton-shimmer" />
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pt-2">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="rounded-xl bg-[#111318] border border-white/[0.08] p-4 space-y-3">
          <div className="aspect-video w-full rounded-lg skeleton-shimmer" />
          <div className="h-4 w-2/3 rounded skeleton-shimmer" />
          <div className="h-3 w-full rounded skeleton-shimmer" />
          <div className="h-8 w-full rounded skeleton-shimmer" />
        </div>
      ))}
    </div>
  </div>
);

export const App: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => parseSlugFromLocation());
  const [detailTab, setDetailTab] = useState<DetailTabId>('overview');
  const [initialBootLoading, setInitialBootLoading] = useState(true);
  const [routeSwitching, setRouteSwitching] = useState(false);
  const [selectedPlatform] = useState<PlatformKey>(() => detectClientPlatform());
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [activities, setActivities] = useState<ActivityEvent[]>(INITIAL_ACTIVITY);
  const [downloads, setDownloads] = useState<DownloadItem[]>(INITIAL_DOWNLOADS);
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);

  const [demoModalApp, setDemoModalApp] = useState<ProjectApp | null>(null);
  const [donateTarget, setDonateTarget] = useState<{ open: boolean; app?: ProjectApp }>({
    open: false,
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setInitialBootLoading(false), 260);
    const onPopState = () => {
      setSelectedSlug(parseSlugFromLocation());
      setDetailTab('overview');
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  // Tick active downloads smoothly
  useEffect(() => {
    const hasActive = downloads.some((d) => d.status === 'downloading');
    if (!hasActive) return;
    const id = window.setInterval(() => {
      setDownloads((prev) => prev.map((item) => advanceDownloadProgress(item, 24)));
    }, 320);
    return () => window.clearInterval(id);
  }, [downloads]);

  const activeApp =
    APPLICATIONS.find((a) => a.slug === selectedSlug) ?? APPLICATIONS[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const navigateToApp = (slug: string | null) => {
    setRouteSwitching(true);
    const nextUrl = slug ? `/projects/${slug}` : '/projects';
    window.history.pushState({}, '', nextUrl);
    setSelectedSlug(slug);
    setDetailTab('overview');
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => setRouteSwitching(false), 180);
  };

  const handleStartDownload = (app: ProjectApp, artifact: ReleaseArtifact) => {
    const newItem: DownloadItem = {
      id: `dl-${Date.now()}`,
      appSlug: app.slug,
      appName: app.name,
      platform: artifact.platform,
      fileName: artifact.fileName,
      version: artifact.version,
      size: artifact.size,
      progress: 18,
      status: 'downloading',
      startedAt: 'Just now',
      sha256: artifact.sha256,
    };

    setDownloads((prev) => [newItem, ...prev]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'download',
        appSlug: app.slug,
        appName: app.name,
        headline: `${app.name} downloaded`,
        detail: `${artifact.fileName} (${artifact.size})`,
        timestamp: `Just now · ${artifact.platformLabel} (${artifact.version})`,
      },
      ...prev,
    ]);
    showToast(`Downloading ${artifact.fileName} (${artifact.size})`);
  };

  const handleRetryDownload = (item: DownloadItem) => {
    const app = APPLICATIONS.find((a) => a.slug === item.appSlug) ?? APPLICATIONS[0];
    const art = app.artifacts.find((x) => x.fileName === item.fileName) ?? app.artifacts[0];
    if (art) handleStartDownload(app, art);
  };

  const handleAddComment = (appSlug: string, author: string, message: string) => {
    const app = APPLICATIONS.find((a) => a.slug === appSlug) ?? APPLICATIONS[0];
    const newComment: CommentItem = {
      id: `cmt-${Date.now()}`,
      appSlug: app.slug,
      appName: app.name,
      author,
      role: 'Community Contributor',
      message,
      timestamp: 'Just now',
    };
    setComments((prev) => [newComment, ...prev]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: 'comment',
        appSlug: app.slug,
        appName: app.name,
        headline: `${author} commented on ${app.name}`,
        detail: `"${message}"`,
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    showToast(`Comment posted on ${app.name}`);
  };

  return (
    <div className="min-h-screen bg-[#090a0c] text-[#f3f4f6] flex flex-col lg:flex-row">
      {/* Main Content Workspace */}
      <main className="flex-1 min-w-0">
        <Suspense fallback={<WorkspaceSkeleton />}>
          {selectedSlug === null ? (
            <CatalogView
              apps={APPLICATIONS}
              selectedPlatform={selectedPlatform}
              isLoading={initialBootLoading || routeSwitching}
              onSelectApp={(slug) => navigateToApp(slug)}
              onDownload={handleStartDownload}
              onWatchDemo={(app) => setDemoModalApp(app)}
              onToggleSidebarMobile={() => setMobileSidebarOpen(true)}
            />
          ) : (
            <ProjectDetailView
              app={activeApp}
              allApps={APPLICATIONS}
              selectedPlatform={selectedPlatform}
              activeTab={detailTab}
              onChangeTab={setDetailTab}
              onBackCatalog={() => navigateToApp(null)}
              onSelectApp={(slug) => navigateToApp(slug)}
              onDownload={handleStartDownload}
              onWatchDemo={(app) => setDemoModalApp(app)}
              onToggleSidebarMobile={() => setMobileSidebarOpen(true)}
            />
          )}
        </Suspense>
      </main>

      {/* Desktop Right Persistent Sidebar */}
      <div className="hidden lg:block w-[360px] xl:w-[380px] shrink-0 sticky top-0 h-screen">
        <SidebarPanel
          mode={selectedSlug === null ? 'catalog' : 'detail'}
          activeApp={activeApp}
          apps={APPLICATIONS}
          activities={activities}
          downloads={downloads}
          comments={comments}
          onSelectApp={(slug) => navigateToApp(slug)}
          onWatchDemo={(app) => setDemoModalApp(app)}
          onOpenDonate={(app) => setDonateTarget({ open: true, app })}
          onJumpDetailTab={(t) => setDetailTab(t)}
          onAddComment={handleAddComment}
          onRetryDownload={handleRetryDownload}
        />
      </div>

      {/* Mobile / Tablet Slide-Over Activity Drawer */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-black/70 backdrop-blur-xs flex justify-end"
          onClick={() => setMobileSidebarOpen(false)}
        >
          <div className="w-full max-w-sm h-full" onClick={(e) => e.stopPropagation()}>
            <SidebarPanel
              mode={selectedSlug === null ? 'catalog' : 'detail'}
              activeApp={activeApp}
              apps={APPLICATIONS}
              activities={activities}
              downloads={downloads}
              comments={comments}
              onCloseMobile={() => setMobileSidebarOpen(false)}
              onSelectApp={(slug) => navigateToApp(slug)}
              onWatchDemo={(app) => setDemoModalApp(app)}
              onOpenDonate={(app) => setDonateTarget({ open: true, app })}
              onJumpDetailTab={(t) => {
                setDetailTab(t);
                setMobileSidebarOpen(false);
              }}
              onAddComment={handleAddComment}
              onRetryDownload={handleRetryDownload}
            />
          </div>
        </div>
      )}

      {/* Lazy Modals */}
      <Suspense fallback={null}>
        {demoModalApp && (
          <DemoVideoModal app={demoModalApp} onClose={() => setDemoModalApp(null)} />
        )}
        {donateTarget.open && (
          <DonateModal
            app={donateTarget.app}
            onClose={() => setDonateTarget({ open: false })}
          />
        )}
      </Suspense>

      {/* Global Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2.5 rounded-xl bg-[#151820] border border-[#8ab4f8]/35 px-4 py-2.5 text-xs font-medium text-white shadow-2xl"
        >
          {downloads.some((d) => d.status === 'downloading') ? (
            <Loader2 className="w-3.5 h-3.5 text-[#8ab4f8] animate-spin shrink-0" />
          ) : (
            <Download className="w-3.5 h-3.5 text-[#8ab4f8] shrink-0" />
          )}
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
