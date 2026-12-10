(() => {
  if (window.__techinnVideoCarouselMounted) return;
  window.__techinnVideoCarouselMounted = true;

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const COMMUNITY_ITEMS = [
    {
      id: 'x',
      title: 'X.com',
      subtitle: 'Follow our latest news',
      href: 'https://x.com/huly_io',
      paths: [
        {
          d: 'M12.047 16.75h5.377L5.514 1H0l6.776 8.858-6.143 7.018h2.673l4.718-5.386zm2.218-1.6h-1.48L3.12 2.516H4.71zM9.594 6.18l4.42-5.055h2.671L10.831 7.82z',
          fill: '#ffffff',
          fillRule: 'evenodd',
          clipRule: 'evenodd',
        },
      ],
    },
    {
      id: 'linkedin',
      title: 'LinkedIn',
      subtitle: 'Get updates',
      href: 'https://www.linkedin.com/company/hardcoreeng/',
      paths: [
        {
          d: 'M16.423.898H1.573c-.405 0-.675.27-.675.675v14.85c0 .405.27.675.675.675h14.85c.405 0 .675-.27.675-.675V1.573c0-.405-.27-.675-.675-.675',
          fill: '#0A66C2',
        },
        {
          d: 'M5.691 14.736H3.328V6.973h2.43v7.763zM4.476 5.893a1.426 1.426 0 0 1-1.418-1.417c0-.743.608-1.418 1.418-1.418.742 0 1.417.608 1.417 1.418s-.607 1.417-1.417 1.417M14.736 14.736h-2.43v-3.78c0-.878 0-2.025-1.215-2.025-1.283 0-1.418.945-1.418 1.957v3.848h-2.43V6.973h2.295v1.08c.338-.607 1.08-1.215 2.295-1.215 2.43 0 2.903 1.62 2.903 3.713z',
          fill: '#ffffff',
        },
      ],
    },
    {
      id: 'youtube',
      title: 'Youtube',
      subtitle: 'Subscribe to the channel',
      href: 'https://www.youtube.com/@huly_io',
      paths: [
        {
          d: 'M17.775 5.4c-.225-1.463-.9-2.475-2.475-2.7-2.475-.45-6.3-.45-6.3-.45s-3.825 0-6.3.45C1.125 2.925.337 3.937.225 5.4 0 6.862 0 9 0 9s0 2.137.225 3.6.9 2.475 2.475 2.7c2.475.45 6.3.45 6.3.45s3.825 0 6.3-.45c1.575-.338 2.25-1.238 2.475-2.7S18 9 18 9s0-2.137-.225-3.6',
          fill: '#FF0033',
        },
        {
          d: 'M6.75 12.375v-6.75L12.375 9z',
          fill: '#ffffff',
        },
      ],
    },
    {
      id: 'slack',
      title: 'Slack',
      subtitle: 'Join the conversation',
      href: 'https://link.huly.io/slack',
      paths: [
        {
          d: 'M5.693 1.373A1.62 1.62 0 0 1 8.46 2.518v1.62h-1.62a1.62 1.62 0 0 1-1.146-2.765M2.518 5.219h4.32a1.62 1.62 0 0 1 0 3.24h-4.32a1.62 1.62 0 0 1 0-3.24',
          fill: '#36C5F0',
        },
        {
          d: 'M17.1 6.839a1.62 1.62 0 0 0-3.24 0v1.62h1.62a1.62 1.62 0 0 0 1.62-1.62M12.78 2.519v4.32a1.62 1.62 0 0 1-1.62 1.619 1.62 1.62 0 0 1-1.62-1.62v-4.32a1.62 1.62 0 0 1 3.24 0',
          fill: '#2EB67D',
        },
        {
          d: 'M11.16 17.099a1.62 1.62 0 1 0 0-3.24H9.54v1.62a1.62 1.62 0 0 0 1.62 1.62M15.48 12.779h-4.32a1.62 1.62 0 0 1 0-3.24h4.32a1.62 1.62 0 1 1 0 3.24',
          fill: '#ECB22E',
        },
        {
          d: 'M.9 11.16a1.62 1.62 0 0 0 3.24 0V9.54h-1.62a1.62 1.62 0 0 0-1.62 1.62M5.22 15.48v-4.32a1.62 1.62 0 0 1 3.24 0v4.32a1.62 1.62 0 1 1-3.24 0',
          fill: '#E01E5A',
        },
      ],
    },
    {
      id: 'github',
      title: 'GitHub',
      subtitle: 'Star us',
      href: 'https://github.com/ezekielrego',
      paths: [
        {
          d: 'M9.011.034a8.88 8.88 0 0 0-5.839 2.192A9.26 9.26 0 0 0 .116 7.77a9.4 9.4 0 0 0 1.187 6.247 9.04 9.04 0 0 0 4.862 3.969c.448.085.614-.204.614-.447v-1.566c-2.504.566-3.034-1.232-3.034-1.232a2.46 2.46 0 0 0-1-1.352c-.813-.565.066-.565.066-.565.285.041.557.148.795.313.238.164.437.382.581.637.122.227.287.427.485.588a1.9 1.9 0 0 0 1.418.416c.252-.03.495-.11.716-.235.035-.465.231-.903.553-1.233-2-.232-4.1-1.023-4.1-4.551a3.6 3.6 0 0 1 .922-2.47A3.43 3.43 0 0 1 4.27 3.85s.757-.248 2.476.944a8.33 8.33 0 0 1 4.51 0c1.718-1.192 2.47-.944 2.47-.944.33.771.364 1.642.093 2.437.606.672.937 1.557.923 2.47 0 3.54-2.105 4.315-4.111 4.524.215.221.38.487.487.78.105.292.149.605.126.916v2.527c0 .3.16.532.619.447a9.05 9.05 0 0 0 4.843-3.976 9.4 9.4 0 0 0 1.177-6.238 9.27 9.27 0 0 0-3.047-5.535A8.9 8.9 0 0 0 9.01 0z',
          fill: '#F0F6FC',
          fillRule: 'evenodd',
          clipRule: 'evenodd',
        },
      ],
    },
    {
      id: 'telegram',
      title: 'Telegram',
      subtitle: 'Read our dev blog',
      href: 'https://t.me/huly_dev_blog',
      paths: [
        {
          d: 'M9 18A9 9 0 1 0 9 0a9 9 0 0 0 0 18',
          fill: '#26A5E4',
        },
        {
          d: 'M4.078 8.878l8.625-3.384c.375-.15.706.062.581.562l.003-.003-1.54 7.3c-.1.419-.375.538-.75.325l-2.138-1.584-1.028.984c-.112.113-.206.206-.425.206l.15-2.175 3.947-3.584c.175-.15-.037-.24-.262-.09L6.42 10.53 4.329 9.87c-.406-.125-.412-.438.094-.619z',
          fill: '#ffffff',
        },
      ],
    },
  ];

  function createColoredIcon(paths) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 18 18');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    for (const def of paths) {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', def.d);
      path.setAttribute('fill', def.fill);
      if (def.fillRule) path.setAttribute('fill-rule', def.fillRule);
      if (def.clipRule) path.setAttribute('clip-rule', def.clipRule);
      svg.append(path);
    }
    return svg;
  }

  function buildSocialRail() {
    const rail = document.createElement('nav');
    rail.className = 'hero-social-rail';
    rail.setAttribute('aria-label', 'Community channels');

    const githubLink = document.querySelector('header a[href*="github.com"]');
    const resolvedGithubHref = githubLink?.getAttribute('href');

    for (const item of COMMUNITY_ITEMS) {
      const link = document.createElement('a');
      link.className = 'hero-social-item';
      link.dataset.social = item.id;
      link.href = item.id === 'github' && resolvedGithubHref ? resolvedGithubHref : item.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${item.title} — ${item.subtitle}`);

      const icon = createColoredIcon(item.paths);

      const tooltip = document.createElement('span');
      tooltip.className = 'hero-social-tooltip';
      tooltip.setAttribute('aria-hidden', 'true');

      const title = document.createElement('span');
      title.className = 'hero-social-tooltip-title';
      title.textContent = item.title;

      const sub = document.createElement('span');
      sub.className = 'hero-social-tooltip-sub';
      sub.textContent = item.subtitle;

      tooltip.append(title, sub);
      link.append(icon, tooltip);
      rail.append(link);
    }

    return rail;
  }

  function buildCarousel() {
    const hero = document.querySelector('.hero');
    if (!hero || hero.querySelector('.hero-video-carousel')) return;

    // Pause any hidden legacy hero video so it does not consume resources.
    hero.querySelectorAll('video').forEach((v) => {
      v.pause();
      v.removeAttribute('autoplay');
    });

    const sourceStage = document.querySelector('.work-together [class*="aspect-video"]');
    const sourceOverlay = sourceStage?.querySelector(':scope > .pointer-events-none.absolute.inset-0');

    const carousel = document.createElement('div');
    carousel.className = 'hero-video-carousel';

    const stage = document.createElement('div');
    stage.className = 'hero-video-stage';

    const wavesWrap = document.createElement('div');
    wavesWrap.className = 'hero-video-waves';
    wavesWrap.setAttribute('aria-hidden', 'true');

    const wavesVideo = document.createElement('video');
    wavesVideo.width = 1920;
    wavesVideo.height = 1185;
    wavesVideo.autoplay = true;
    wavesVideo.loop = true;
    wavesVideo.muted = true;
    wavesVideo.playsInline = true;

    const wavesMp4 = document.createElement('source');
    wavesMp4.src = '/videos/pages/home/work-together/waves.mp4?updated=20240524151254';
    wavesMp4.type = 'video/mp4';

    const wavesWebm = document.createElement('source');
    wavesWebm.src = '/videos/pages/home/work-together/waves.webm?updated=20240524151254';
    wavesWebm.type = 'video/webm';

    wavesVideo.append(wavesMp4, wavesWebm);
    wavesWrap.append(wavesVideo);

    const frame = document.createElement('div');
    frame.className = 'hero-video-frame';

    const callVideo = document.createElement('video');
    callVideo.width = 864;
    callVideo.height = 486;
    callVideo.autoplay = true;
    callVideo.loop = true;
    callVideo.muted = true;
    callVideo.playsInline = true;
    callVideo.src = '/videos/pages/home/work-together/call.mp4?updated=20240530105029';
    frame.append(callVideo);

    stage.append(wavesWrap, frame);

    if (sourceOverlay) {
      const overlayClone = sourceOverlay.cloneNode(true);
      stage.append(overlayClone);
    }

    const socialRail = buildSocialRail();
    carousel.append(stage, socialRail);

    const bottomFade = document.createElement('div');
    bottomFade.className = 'hero-video-fade';
    bottomFade.setAttribute('aria-hidden', 'true');

    hero.append(carousel, bottomFade);

    // Pause hidden videos inside removed sections so they do not run in the background.
    document.querySelectorAll('.stay-productive video, .work-together video').forEach((v) => {
      v.pause();
      v.removeAttribute('autoplay');
    });

    // Move Sync with GitHub section right above the bottom nav in DOM order.
    const main = document.querySelector('main');
    const syncWithGithub = document.querySelector('main > section.sync-with-github');
    if (main && syncWithGithub && main.lastElementChild !== syncWithGithub) {
      main.append(syncWithGithub);
    }

    // Ensure muted autoplay starts smoothly across browsers.
    wavesVideo.play().catch(() => {});
    callVideo.play().catch(() => {});
  }

  // Wait for Next.js hydration so appending to .hero never causes a hydration mismatch.
  setTimeout(buildCarousel, 1200);
})();
