import crypto from 'node:crypto';
import path from 'node:path';

export const STATIC_FOLDERS = new Set(['ghost', 'brand', 'milky', 'downloads', 'dev2']);

const ASSET_PREFIX_RE = /^\/(?:_next|images|videos|fonts|animations|favicon|rive|assets|lottie|models|textures)\//;
const ASSET_EXT_RE = /\.(?:riv|wasm|webm|mp4|json|png|jpg|webp|svg|avif|woff2|glb)$/i;

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.glb': 'model/gltf-binary',
  '.bin': 'application/octet-stream',
  '.wasm': 'application/wasm',
  '.webm': 'video/webm',
  '.mp4': 'video/mp4',
  '.riv': 'application/octet-stream',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.zip': 'application/zip',
};

export function isPageRoute(pathname: string): boolean {
  return pathname === '/' || pathname === '/dev2' || pathname === '/dev2/';
}

export function isStaticFolderRoute(pathname: string): boolean {
  const trimmed = pathname.replace(/^\/+/, '');
  const firstSegment = trimmed.split('/')[0];
  return Boolean(firstSegment) && STATIC_FOLDERS.has(firstSegment) && pathname.startsWith(`/${firstSegment}/`);
}

export function isProjectsRoute(pathname: string): boolean {
  return pathname === '/projects' || pathname.startsWith('/projects/');
}

export function isProjectsSpaRoute(pathname: string): boolean {
  if (pathname === '/projects' || pathname === '/projects/') return true;
  if (!pathname.startsWith('/projects/')) return false;
  const sub = pathname.slice('/projects/'.length);
  return sub.length > 0 && !sub.includes('/') && !path.extname(sub);
}

export function isCachedAssetRoute(pathname: string): boolean {
  if (isProjectsRoute(pathname)) return false;
  return ASSET_PREFIX_RE.test(pathname) || ASSET_EXT_RE.test(pathname);
}

export function isRscRequest(
  originalUrl: string,
  headers: Record<string, string | string[] | undefined>,
): boolean {
  const rscHeader = headers['rsc'];
  const prefetchHeader = headers['next-router-prefetch'];
  if (rscHeader === '1' || prefetchHeader === '1') {
    return true;
  }
  const queryIndex = originalUrl.indexOf('?');
  if (queryIndex === -1) return false;
  const params = new URLSearchParams(originalUrl.slice(queryIndex + 1));
  return params.has('_rsc');
}

export function hashAssetKey(rawUrl: string): string {
  return crypto.createHash('sha256').update(rawUrl, 'utf8').digest('hex');
}

export function resolveSafeFolderFile(rootDir: string, requestPathname: string): string | null {
  const relative = requestPathname.replace(/^\/+/, '');
  if (!relative) return null;
  const folder = relative.split('/')[0];
  if (!STATIC_FOLDERS.has(folder)) return null;
  const folderRoot = path.resolve(rootDir, folder);
  const candidate = path.resolve(rootDir, relative);
  if (candidate !== folderRoot && !candidate.startsWith(folderRoot + path.sep)) {
    return null;
  }
  return candidate;
}

export function resolveSafeProjectsFile(rootDir: string, requestPathname: string): string | null {
  if (!requestPathname.startsWith('/projects/')) return null;
  const relative = requestPathname.slice('/projects/'.length);
  if (!relative) return null;
  const distRoot = path.resolve(rootDir, 'dist', 'projects');
  const candidate = path.resolve(distRoot, relative);
  if (candidate !== distRoot && !candidate.startsWith(distRoot + path.sep)) {
    return null;
  }
  return candidate;
}

export function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] ?? 'application/octet-stream';
}

export function injectDev2Assets(html: string): string {
  const injection = '<link rel="stylesheet" href="/dev2/design.css"/><script src="/dev2/design.js" defer></script></head>';
  return html.replace('</head>', injection);
}

export function rewriteMirroredHeroPointerJs(jsBuffer: Buffer): Buffer {
  const source = 'A.clientX-e.left>=0&&g({x:A.clientX-e.left,y:A.clientY-e.top})';
  const target = 'e.right-A.clientX>=0&&g({x:e.right-A.clientX,y:A.clientY-e.top})';
  if (!jsBuffer.includes(source)) {
    return jsBuffer;
  }
  return Buffer.from(jsBuffer.toString('utf8').split(source).join(target), 'utf8');
}

export function getCacheControl(pathname: string, contentType: string): string {
  if (isPageRoute(pathname) || isStaticFolderRoute(pathname) || contentType.includes('javascript')) {
    return 'no-cache';
  }
  return 'public, max-age=86400';
}
