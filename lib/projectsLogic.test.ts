import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceDownloadProgress,
  filterAndSortApps,
  formatCompactCount,
  formatDuration,
  getDefaultArtifactForPlatform,
  validateCommentInput,
  type DownloadItem,
  type ProjectApp,
} from './projectsLogic';

const sampleApps: ProjectApp[] = [
  {
    slug: 'miningsight',
    name: 'MiningSight',
    tagline: '3D mine mapping and analytics',
    summary: 'Open-pit terrain analytics.',
    version: 'v2.4.0',
    releaseDate: '2025-01-15',
    channel: 'Stable',
    featured: true,
    categories: ['Data & Analytics', 'Industrial'],
    primaryFilterCategory: 'Utilities',
    platforms: ['windows', 'macos', 'linux'],
    license: 'MIT License',
    rating: 4.8,
    reviewCountLabel: '1.2K',
    downloadsCount: 58407,
    downloadsLabel: '58.4K',
    weeklyDownloads: 14320,
    githubRepo: 'PavwellLabs/MiningSight',
    starsCount: 4800,
    starsLabel: '4.8K',
    forksCount: 672,
    issuesCount: 145,
    demoDuration: '2:36',
    heroCaption: 'Iron Ridge Mine overview',
    accentHex: '#f59e0b',
    features: [],
    howItWorks: [],
    quickStart: {
      windows: { command: 'winget install Pavwell.MiningSight', steps: ['Run installer'] },
      macos: { command: 'brew install --cask miningsight', steps: ['Open DMG'] },
      linux: { command: 'chmod +x MiningSight.AppImage', steps: ['Run AppImage'] },
    },
    artifacts: [
      {
        platform: 'windows',
        platformLabel: 'Windows',
        fileName: 'MiningSight-2.4.0-win-x64.exe',
        size: '412.6 MB',
        sizeBytes: 432642457,
        version: 'v2.4.0',
        channel: 'Stable',
        sha256: 'abc123',
      },
      {
        platform: 'linux',
        platformLabel: 'Linux',
        fileName: 'miningsight-2.4.0-linux-x86_64.AppImage',
        size: '446.8 MB',
        sizeBytes: 468503756,
        version: 'v2.4.0',
        channel: 'Stable',
        sha256: 'def456',
      },
    ],
    changelog: [],
    docs: [],
    relatedSlugs: ['trackly'],
  },
  {
    slug: 'devchat',
    name: 'DevChat',
    tagline: 'Open-source encrypted chat',
    summary: 'Privacy-friendly developer chat.',
    version: 'v2.0.4',
    releaseDate: '2025-02-01',
    channel: 'Stable',
    categories: ['Communication', 'Developer'],
    primaryFilterCategory: 'Communication',
    platforms: ['windows', 'linux'],
    license: 'AGPL-3.0',
    rating: 4.4,
    reviewCountLabel: '407',
    downloadsCount: 12700,
    downloadsLabel: '12.7K',
    weeklyDownloads: 2100,
    githubRepo: 'PavwellLabs/DevChat',
    starsCount: 2300,
    starsLabel: '2.3K',
    forksCount: 190,
    issuesCount: 28,
    demoDuration: '2:00',
    heroCaption: 'DevChat channels',
    accentHex: '#818cf8',
    features: [],
    howItWorks: [],
    quickStart: {
      windows: { command: 'winget install Pavwell.DevChat', steps: ['Run installer'] },
      macos: { command: 'brew install --cask devchat', steps: ['Open DMG'] },
      linux: { command: 'chmod +x DevChat.AppImage', steps: ['Run AppImage'] },
    },
    artifacts: [],
    changelog: [],
    docs: [],
    relatedSlugs: ['miningsight'],
  },
];

test('filterAndSortApps filters by category, platform, query, and sorts reliably', () => {
  const byCategory = filterAndSortApps(sampleApps, {
    query: '',
    category: 'Developer',
    platform: 'all',
    license: 'All',
    sort: 'popular',
  });
  assert.equal(byCategory.length, 1);
  assert.equal(byCategory[0].slug, 'devchat');

  const byPlatform = filterAndSortApps(sampleApps, {
    query: '',
    category: 'All',
    platform: 'macos',
    license: 'All',
    sort: 'popular',
  });
  assert.equal(byPlatform.length, 1);
  assert.equal(byPlatform[0].slug, 'miningsight');

  const sortedNewest = filterAndSortApps(sampleApps, {
    query: '',
    category: 'All',
    platform: 'all',
    license: 'All',
    sort: 'newest',
  });
  assert.equal(sortedNewest[0].slug, 'devchat');
});

test('getDefaultArtifactForPlatform selects matching platform or falls back', () => {
  const linux = getDefaultArtifactForPlatform(sampleApps[0], 'linux');
  assert.equal(linux?.platform, 'linux');

  const macFallback = getDefaultArtifactForPlatform(sampleApps[0], 'macos');
  assert.equal(macFallback?.platform, 'windows');
});

test('advanceDownloadProgress clamps at 100 and marks completed', () => {
  const item: DownloadItem = {
    id: 'dl-1',
    appSlug: 'miningsight',
    appName: 'MiningSight',
    platform: 'windows',
    fileName: 'MiningSight.exe',
    version: 'v2.4.0',
    size: '412.6 MB',
    progress: 75,
    status: 'downloading',
    startedAt: 'Just now',
    sha256: 'abc',
  };
  const step1 = advanceDownloadProgress(item, 15);
  assert.equal(step1.progress, 90);
  assert.equal(step1.status, 'downloading');

  const step2 = advanceDownloadProgress(step1, 25);
  assert.equal(step2.progress, 100);
  assert.equal(step2.status, 'completed');
});

test('formatCompactCount, formatDuration, and validateCommentInput handle boundary inputs', () => {
  assert.equal(formatCompactCount(58407), '58.4K');
  assert.equal(formatCompactCount(4000), '4K');
  assert.equal(formatCompactCount(820), '820');
  assert.equal(formatDuration(156), '2:36');

  assert.equal(validateCommentInput('A', 'Hello world').valid, false);
  assert.equal(validateCommentInput('Alex', 'Hi').valid, false);
  assert.equal(validateCommentInput('Alex', 'Looks great on Linux!').valid, true);
});
