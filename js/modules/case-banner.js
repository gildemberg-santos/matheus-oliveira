const ROTATION_INTERVAL_MS = 6000;

const SLOTS_BY_COUNT = {
  2: ['lead', 'side'],
  4: ['lead', 'top', 'bottom-left', 'bottom-right'],
};

function applyPositions(banner, active) {
  const figures = Array.from(banner.querySelectorAll('figure'));
  const slots = SLOTS_BY_COUNT[figures.length];

  if (!slots) return;

  figures.forEach((figure, index) => {
    figure.dataset.position = slots[(index - active + slots.length) % slots.length];

    const control = figure.querySelector('.case-banner__control');
    if (control) control.setAttribute('aria-pressed', String(index === active));
  });
}

export function initCaseBannerRotation() {
  const banners = document.querySelectorAll('[data-case-banner]');
  if (banners.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const timers = new WeakMap();

  function stopTimer(banner) {
    const timer = timers.get(banner);
    if (timer === undefined) return;

    window.clearInterval(timer);
    timers.delete(banner);
  }

  function startTimer(banner) {
    stopTimer(banner);
    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;

      const total = banner.querySelectorAll('figure').length;
      const active = (Number(banner.dataset.activeIndex || 0) + 1) % total;
      banner.dataset.activeIndex = String(active);
      applyPositions(banner, active);
    }, ROTATION_INTERVAL_MS);

    timers.set(banner, timer);
  }

  banners.forEach((banner) => {
    const figures = Array.from(banner.querySelectorAll('figure'));

    figures.forEach((figure, index) => {
      if (!SLOTS_BY_COUNT[figures.length]) return;

      const control = document.createElement('button');
      control.type = 'button';
      control.className = 'case-banner__control';
      control.setAttribute('aria-label', `Destacar imagem ${index + 1} de ${figures.length}`);
      control.setAttribute('aria-pressed', String(index === 0));

      control.addEventListener('click', () => {
        banner.dataset.activeIndex = String(index);
        applyPositions(banner, index);
        startTimer(banner);
      });

      figure.appendChild(control);
    });

    reducedMotion.addEventListener('change', (event) => {
      if (event.matches) stopTimer(banner);
      else startTimer(banner);
    });

    startTimer(banner);
  });
}
