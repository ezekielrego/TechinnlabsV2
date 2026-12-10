export type PlatformKey = 'windows' | 'macos' | 'linux';
export type ViewMode = 'grid' | 'list' | 'collections';
export type SortKey = 'popular' | 'rating' | 'newest' | 'name';

export interface ReleaseArtifact {
  platform: PlatformKey;
  platformLabel: string;
  fileName: string;
  size: string;
  sizeBytes: number;
  version: string;
  channel: 'Stable' | 'Beta';
  sha256: string;
}

export interface FeatureSpec {
  id: string;
  icon: 'box' | 'trending' | 'map' | 'file' | 'shield' | 'wifi' | 'clock' | 'terminal' | 'camera' | 'layers' | 'zap' | 'lock';
  title: string;
  description: string;
  accent: 'amber' | 'blue' | 'violet' | 'emerald';
}

export interface StepSpec {
  step: number;
  icon: 'camera' | 'upload' | 'cpu' | 'chart' | 'share' | 'download' | 'shield' | 'wifi' | 'clock' | 'terminal';
  title: string;
  description: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  channel: 'Stable' | 'Beta';
  headline: string;
  notes: string[];
}

export interface DocSection {
  title: string;
  summary: string;
  codeSample?: string;
}

export interface ProjectApp {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  version: string;
  releaseDate: string;
  channel: 'Stable' | 'Beta';
  featured?: boolean;
  categories: string[];
  primaryFilterCategory: 'Utilities' | 'Communication' | 'Network' | 'Media' | 'Developer';
  platforms: PlatformKey[];
  license: string;
  rating: number;
  reviewCountLabel: string;
  downloadsCount: number;
  downloadsLabel: string;
  weeklyDownloads: number;
  githubRepo: string;
  starsCount: number;
  starsLabel: string;
  forksCount: number;
  issuesCount: number;
  demoDuration: string;
  heroCaption: string;
  accentHex: string;
  features: FeatureSpec[];
  howItWorks: StepSpec[];
  quickStart: Record<PlatformKey, { command: string; steps: string[] }>;
  artifacts: ReleaseArtifact[];
  changelog: ChangelogEntry[];
  docs: DocSection[];
  relatedSlugs: string[];
}

export interface ActivityEvent {
  id: string;
  type: 'download' | 'release' | 'stars' | 'comment';
  appSlug: string;
  appName: string;
  headline: string;
  detail: string;
  timestamp: string;
}

export interface DownloadItem {
  id: string;
  appSlug: string;
  appName: string;
  platform: PlatformKey;
  fileName: string;
  version: string;
  size: string;
  progress: number;
  status: 'downloading' | 'completed' | 'paused';
  startedAt: string;
  sha256: string;
}

export interface CommentItem {
  id: string;
  appSlug: string;
  appName: string;
  author: string;
  role: string;
  message: string;
  timestamp: string;
}

export interface FilterCriteria {
  query: string;
  category: string;
  platform: PlatformKey | 'all';
  license: string;
  sort: SortKey;
}

export function filterAndSortApps(apps: ProjectApp[], criteria: FilterCriteria): ProjectApp[] {
  const q = criteria.query.trim().toLowerCase();

  const filtered = apps.filter((app) => {
    if (criteria.category !== 'All') {
      const matchesPrimary = app.primaryFilterCategory === criteria.category;
      const matchesTag = app.categories.some((c) => c.toLowerCase() === criteria.category.toLowerCase());
      if (!matchesPrimary && !matchesTag) {
        return false;
      }
    }

    if (criteria.platform !== 'all' && !app.platforms.includes(criteria.platform)) {
      return false;
    }

    if (criteria.license !== 'All' && app.license !== criteria.license) {
      return false;
    }

    if (q.length > 0) {
      const haystack = [
        app.name,
        app.tagline,
        app.summary,
        app.license,
        ...app.categories,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (criteria.sort) {
      case 'rating':
        return b.rating - a.rating || b.downloadsCount - a.downloadsCount;
      case 'newest':
        return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
      case 'name':
        return a.name.localeCompare(b.name);
      case 'popular':
      default:
        return b.downloadsCount - a.downloadsCount;
    }
  });

  return sorted;
}

export function getDefaultArtifactForPlatform(
  app: ProjectApp,
  platform: PlatformKey,
): ReleaseArtifact | undefined {
  return (
    app.artifacts.find((item) => item.platform === platform) ??
    app.artifacts[0]
  );
}

export function advanceDownloadProgress(item: DownloadItem, increment: number): DownloadItem {
  if (item.status !== 'downloading') {
    return item;
  }
  const next = Math.min(100, Math.max(0, item.progress + increment));
  return {
    ...item,
    progress: next,
    status: next >= 100 ? 'completed' : 'downloading',
  };
}

export function formatCompactCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return String(count);
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function validateCommentInput(author: string, message: string): { valid: boolean; error?: string } {
  const cleanAuthor = author.trim();
  const cleanMessage = message.trim();
  if (cleanAuthor.length < 2) {
    return { valid: false, error: 'Enter your name (at least 2 characters).' };
  }
  if (cleanMessage.length < 4) {
    return { valid: false, error: 'Comment must be at least 4 characters long.' };
  }
  if (cleanMessage.length > 400) {
    return { valid: false, error: 'Comment cannot exceed 400 characters.' };
  }
  return { valid: true };
}
