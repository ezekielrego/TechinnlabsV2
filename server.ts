import express from 'express';
import fs from 'node:fs/promises';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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
} from './lib/serverHelpers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT = __dirname;
const CACHE_DIR = path.join(ROOT, 'cache');
const PUBLIC_ASSETS_DIR = path.join(ROOT, 'public-assets');
const UPSTREAM_ORIGIN = 'https://huly.io';
const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';

const CSP_HEADER = [
  "default-src 'self' data: blob:",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://unpkg.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://huly.io",
  "font-src 'self' data:",
  "connect-src 'self' https://unpkg.com",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "media-src 'self' blob: https://huly.io",
].join('; ');

if (!existsSync(CACHE_DIR)) {
  mkdirSync(CACHE_DIR, { recursive: true });
}

interface CachedAsset {
  data: Buffer;
  type: string;
}

const inflightFetches = new Map<string, Promise<CachedAsset>>();

async function readStoredAsset(dir: string, key: string): Promise<CachedAsset | null> {
  const bodyPath = path.join(dir, key);
  const metaPath = path.join(dir, `${key}.json`);
  try {
    const [data, metaRaw] = await Promise.all([
      fs.readFile(bodyPath),
      fs.readFile(metaPath, 'utf8'),
    ]);
    const meta = JSON.parse(metaRaw) as { type?: string };
    return {
      data,
      type: meta.type || 'application/octet-stream',
    };
  } catch {
    return null;
  }
}

async function fetchAsset(
  rawUrl: string,
  cacheKeyInput = rawUrl,
  extraHeaders: Record<string, string> = {},
): Promise<CachedAsset> {
  const existing = inflightFetches.get(cacheKeyInput);
  if (existing) {
    return existing;
  }

  const task = (async (): Promise<CachedAsset> => {
    const key = hashAssetKey(cacheKeyInput);

    const cached = await readStoredAsset(CACHE_DIR, key);
    if (cached) return cached;

    const frozen = await readStoredAsset(PUBLIC_ASSETS_DIR, key);
    if (frozen) return frozen;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45_000);
    try {
      const response = await fetch(`${UPSTREAM_ORIGIN}${rawUrl}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          Accept: '*/*',
          ...extraHeaders,
        },
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Upstream HTTP ${response.status}`);
      }
      const arrayBuf = await response.arrayBuffer();
      const data = Buffer.from(arrayBuf);
      const type = response.headers.get('content-type') || 'application/octet-stream';
      await Promise.all([
        fs.writeFile(path.join(CACHE_DIR, key), data),
        fs.writeFile(path.join(CACHE_DIR, `${key}.json`), JSON.stringify({ path: rawUrl, type })),
      ]);
      return { data, type };
    } finally {
      clearTimeout(timeout);
    }
  })();

  inflightFetches.set(cacheKeyInput, task);
  try {
    return await task;
  } finally {
    inflightFetches.delete(cacheKeyInput);
  }
}

function sendResponse(
  req: express.Request,
  res: express.Response,
  pathname: string,
  contentType: string,
  body: Buffer,
) {
  res.status(200);
  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Length', String(body.byteLength));
  if (pathname.startsWith('/downloads/') && (pathname.endsWith('.zip') || pathname.endsWith('.md'))) {
    res.setHeader('Content-Disposition', `attachment; filename="${path.basename(pathname)}"`);
  }
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', getCacheControl(pathname, contentType));
  res.setHeader('Content-Security-Policy', CSP_HEADER);
  if (req.method === 'HEAD') {
    res.end();
  } else {
    res.end(body);
  }
}

const app = express();
app.disable('x-powered-by');

app.use(async (req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next();
    return;
  }

  const pathname = req.path;

  if (isPageRoute(pathname)) {
    try {
      let html = await fs.readFile(path.join(ROOT, 'index.html'), 'utf8');
      if (pathname !== '/') {
        html = injectDev2Assets(html);
      }
      sendResponse(req, res, pathname, 'text/html; charset=utf-8', Buffer.from(html, 'utf8'));
    } catch (error) {
      console.error('Failed to read index.html:', error);
      res.status(500).send('Unable to load index.html');
    }
    return;
  }

  if (isProjectsRoute(pathname)) {
    if (isProjectsSpaRoute(pathname)) {
      try {
        const html = await fs.readFile(path.join(ROOT, 'dist', 'projects', 'index.html'));
        sendResponse(req, res, pathname, 'text/html; charset=utf-8', html);
      } catch {
        res.status(503).send('Projects app is building. Please refresh shortly.');
      }
      return;
    }
    const resolved = resolveSafeProjectsFile(ROOT, pathname);
    if (!resolved) {
      res.status(404).send('Not found');
      return;
    }
    try {
      const stat = await fs.stat(resolved);
      if (!stat.isFile()) {
        res.status(404).send('Not found');
        return;
      }
      const data = await fs.readFile(resolved);
      sendResponse(req, res, pathname, getMimeType(resolved), data);
    } catch {
      res.status(404).send('Not found');
    }
    return;
  }

  if (isStaticFolderRoute(pathname)) {
    const resolved = resolveSafeFolderFile(ROOT, pathname);
    if (!resolved) {
      res.status(404).send('Not found');
      return;
    }
    try {
      const stat = await fs.stat(resolved);
      if (!stat.isFile()) {
        res.status(404).send('Not found');
        return;
      }
      const data = await fs.readFile(resolved);
      sendResponse(req, res, pathname, getMimeType(resolved), data);
    } catch {
      res.status(404).send('Not found');
    }
    return;
  }

  if (pathname === '/health') {
    sendResponse(req, res, pathname, 'text/plain', Buffer.from('ok', 'utf8'));
    return;
  }

  if (isCachedAssetRoute(pathname)) {
    try {
      const asset = await fetchAsset(req.originalUrl);
      const body = asset.type.includes('javascript')
        ? rewriteMirroredHeroPointerJs(asset.data)
        : asset.data;
      sendResponse(req, res, pathname, asset.type, body);
    } catch (error) {
      console.warn('Asset fetch failed:', req.originalUrl, String(error));
      res.status(502).send('Asset unavailable');
    }
    return;
  }

  if (isRscRequest(req.originalUrl, req.headers)) {
    try {
      const extraHeaders: Record<string, string> = { RSC: '1' };
      if (typeof req.headers['next-router-prefetch'] === 'string') {
        extraHeaders['Next-Router-Prefetch'] = req.headers['next-router-prefetch'];
      }
      if (typeof req.headers['next-router-state-tree'] === 'string') {
        extraHeaders['Next-Router-State-Tree'] = req.headers['next-router-state-tree'];
      }
      const cacheKey = `rsc:${pathname}`;
      const asset = await fetchAsset(req.originalUrl, cacheKey, extraHeaders);
      sendResponse(req, res, pathname, asset.type, asset.data);
    } catch (error) {
      console.warn('RSC proxy failed:', req.originalUrl, String(error));
      res.status(502).send('RSC payload unavailable');
    }
    return;
  }

  res.redirect(302, `${UPSTREAM_ORIGIN}${req.originalUrl}`);
});

app.listen(PORT, HOST, () => {
  console.log(`Techinn Labs server listening on http://${HOST}:${PORT}`);
});
