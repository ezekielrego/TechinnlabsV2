import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {
  getCacheControl,
  getMimeType,
  hashAssetKey,
  injectDev2Assets,
  isCachedAssetRoute,
  isPageRoute,
  isProjectsRoute,
  isProjectsSpaRoute,
  isRscRequest,
  isStaticFolderRoute,
  resolveSafeFolderFile,
  resolveSafeProjectsFile,
  rewriteMirroredHeroPointerJs,
} from './serverHelpers';

test('hashAssetKey matches SHA-256 of raw path + query string', () => {
  const key = hashAssetKey('/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Ftasks-mobile.abb306cb.jpg&w=640&q=100');
  assert.equal(key, '0222c753f195cd41f645ab972960e758e65446df5ff88082ef53b63f69810996');
});

test('route classification distinguishes pages, projects SPA, static folders, cached assets, and RSC prefetches', () => {
  assert.equal(isPageRoute('/'), true);
  assert.equal(isPageRoute('/dev2'), true);
  assert.equal(isPageRoute('/dev2/'), true);
  assert.equal(isPageRoute('/dev2/design.css'), false);

  assert.equal(isProjectsRoute('/projects'), true);
  assert.equal(isProjectsRoute('/projects/miningsight'), true);
  assert.equal(isProjectsRoute('/projects/assets/index.js'), true);
  assert.equal(isProjectsSpaRoute('/projects'), true);
  assert.equal(isProjectsSpaRoute('/projects/miningsight'), true);
  assert.equal(isProjectsSpaRoute('/projects/assets/index.js'), false);

  assert.equal(isStaticFolderRoute('/ghost/ghost.js'), true);
  assert.equal(isStaticFolderRoute('/dev2/design.css'), true);
  assert.equal(isStaticFolderRoute('/milky/main.js'), true);
  assert.equal(isStaticFolderRoute('/brand/content.js'), true);
  assert.equal(isStaticFolderRoute('/_next/static/chunk.js'), false);

  assert.equal(isCachedAssetRoute('/_next/static/chunks/main.js'), true);
  assert.equal(isCachedAssetRoute('/videos/cta/clock.webm'), true);
  assert.equal(isCachedAssetRoute('/favicon/favicon.svg'), true);
  assert.equal(isCachedAssetRoute('/projects/assets/thumb.jpg'), false);
  assert.equal(isCachedAssetRoute('/pricing'), false);

  assert.equal(isRscRequest('/pricing?_rsc=1o572', {}), true);
  assert.equal(isRscRequest('/blog', { rsc: '1' }), true);
  assert.equal(isRscRequest('/login', { 'next-router-prefetch': '1' }), true);
  assert.equal(isRscRequest('/pricing', {}), false);
});

test('resolveSafeFolderFile and resolveSafeProjectsFile prevent path traversal', () => {
  const root = '/tmp/site-root';
  assert.equal(resolveSafeFolderFile(root, '/ghost/ghost.js'), path.resolve(root, 'ghost/ghost.js'));
  assert.equal(resolveSafeFolderFile(root, '/ghost/../../etc/passwd'), null);
  assert.equal(resolveSafeFolderFile(root, '/public-assets/secret'), null);

  assert.equal(
    resolveSafeProjectsFile(root, '/projects/assets/app.js'),
    path.resolve(root, 'dist/projects/assets/app.js'),
  );
  assert.equal(resolveSafeProjectsFile(root, '/projects/../../etc/passwd'), null);
});

test('injectDev2Assets injects stylesheet and script before closing head', () => {
  const html = '<html><head><title>Test</title></head><body></body></html>';
  const result = injectDev2Assets(html);
  assert.ok(result.includes('<link rel="stylesheet" href="/dev2/design.css"/>'));
  assert.ok(result.includes('<script src="/dev2/design.js" defer></script></head>'));
});

test('rewriteMirroredHeroPointerJs rewrites clientX pointer math for mirrored hero', () => {
  const original = Buffer.from('fn(e){A.clientX-e.left>=0&&g({x:A.clientX-e.left,y:A.clientY-e.top})}', 'utf8');
  const rewritten = rewriteMirroredHeroPointerJs(original).toString('utf8');
  assert.equal(rewritten, 'fn(e){e.right-A.clientX>=0&&g({x:e.right-A.clientX,y:A.clientY-e.top})}');
});

test('getMimeType and getCacheControl return expected headers', () => {
  assert.equal(getMimeType('/ghost/ghost.js'), 'application/javascript; charset=utf-8');
  assert.equal(getMimeType('/ghost/particles.bin'), 'application/octet-stream');
  assert.equal(getMimeType('/brand/logo-new.webp'), 'image/webp');
  assert.equal(getCacheControl('/', 'text/html; charset=utf-8'), 'no-cache');
  assert.equal(getCacheControl('/ghost/ghost.js', 'application/javascript; charset=utf-8'), 'no-cache');
  assert.equal(getCacheControl('/_next/static/media/foo.woff2', 'font/woff2'), 'public, max-age=86400');
});
