import type { BustPointData } from './lib/pointCloud';
import { startStageEngine } from './lib/stageEngine';

async function loadParticles(): Promise<BustPointData> {
  const response = await fetch('/ghost/particles.bin');
  if (!response.ok) throw new Error('Particle data unavailable');
  const buffer = await response.arrayBuffer();
  const header = new DataView(buffer);
  const count = header.getUint32(0, true);
  if (count !== 66000 || buffer.byteLength !== 12 + count * 40) {
    throw new Error('Invalid particle data');
  }
  let offset = 12;
  const read = (size: number) => {
    const a = new Float32Array(buffer, offset, size);
    offset += size * 4;
    return a;
  };
  return {
    count,
    glintMinX: header.getFloat32(4, true),
    glintMaxX: header.getFloat32(8, true),
    positions: read(count * 3),
    normals: read(count * 3),
    parts: read(count),
    shades: read(count * 2),
    rands: read(count),
  };
}

function findCtaSection(): HTMLElement | null {
  for (const section of document.querySelectorAll<HTMLElement>('main > section')) {
    if (
      section.querySelector('source[src*="/cta/clock"]') ||
      section.querySelector('img[src*="cta-illustration"]') ||
      section.querySelector('h2')?.textContent?.includes('Join the Movement')
    ) {
      return section;
    }
  }
  return document.querySelector<HTMLElement>('main > section:last-child');
}

async function mount() {
  const ctaSection = findCtaSection();
  if (!ctaSection || ctaSection.querySelector('.ghost-hero')) return;

  ctaSection.classList.add('ghost-cta-section');

  const clock = ctaSection.querySelector<HTMLSourceElement>('source[src*="/cta/clock"]')?.parentElement as HTMLVideoElement | null;
  const holder = clock?.parentElement || ctaSection.querySelector<HTMLElement>('.container > div.pointer-events-none');
  if (!holder) return;

  if (clock) {
    clock.pause();
    clock.style.display = 'none';
  }
  ctaSection.querySelectorAll<HTMLImageElement>('img[src*="cta-illustration"]').forEach((img) => {
    img.style.display = 'none';
  });

  document.addEventListener(
    'play',
    (event) => {
      const video = event.target;
      if (video instanceof HTMLVideoElement && video.closest('.ghost-cta-section') && video.querySelector('source[src*="/cta/clock"]')) {
        video.pause();
      }
    },
    true,
  );

  holder.classList.add('ghost-cta-holder', 'dev2-clock-holder');

  const layer = document.createElement('div');
  layer.className = 'ghost-hero ghost-footer';
  layer.setAttribute('aria-hidden', 'true');
  holder.append(layer);

  ctaSection.dataset.ghostState = 'loading';
  try {
    const bustData = await loadParticles();
    if (!layer.isConnected) return;
    const stop = startStageEngine({
      container: layer,
      bustData,
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      onReady: () => {
        layer.classList.add('ghost-ready');
        requestAnimationFrame(() => {
          ctaSection.dataset.ghostState = 'ready';
        });
      },
    });
    window.addEventListener(
      'pagehide',
      (event) => {
        if (!event.persisted) stop();
      },
      { once: true },
    );
  } catch (error) {
    ctaSection.dataset.ghostState = 'failed';
    layer.remove();
    console.warn('CTA character unavailable', error);
  }
}

// Let the existing landing-page components hydrate before mounting the character.
setTimeout(() => {
  if ('requestIdleCallback' in window) window.requestIdleCallback(() => mount(), { timeout: 1500 });
  else mount();
}, 1800);
