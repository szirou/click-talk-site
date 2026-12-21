// Run gallery work only while its surface is visible and available to the visitor.
// Team interactions are deliberately not registered with this controller.
(() => {
  const registrations = new Map();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pageHidden = false;

  const available = (element) => {
    if (pageHidden || document.hidden || reducedMotion.matches || !element.isConnected) return false;
    if (element.closest('[hidden], [aria-hidden="true"]')) return false;
    if (document.body.classList.contains('inquiry-open') || document.body.classList.contains('menu-open')) return false;
    if (document.body.classList.contains('detail-open') && !element.closest('.service-detail')) return false;
    return true;
  };

  function sync(record) {
    const active = record.visible && available(record.element) && record.enabled();
    if (active === record.active) return;
    record.active = active;
    if (active) record.start();
    else record.stop();
  }

  function refresh() {
    registrations.forEach((records) => records.forEach(sync));
  }

  const intersection = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        registrations.get(target)?.forEach((record) => {
          record.visible = isIntersecting;
          sync(record);
        });
      });
    }, { threshold: 0 })
    : null;

  function observe(element, { start, stop, enabled = () => true }) {
    const record = { element, start, stop, enabled, active: false, visible: !intersection };
    stop();
    let records = registrations.get(element);
    if (!records) {
      records = new Set();
      registrations.set(element, records);
      intersection?.observe(element);
    }
    records.add(record);
    sync(record);
    return () => {
      if (record.active) stop();
      records.delete(record);
      if (!records.size) {
        intersection?.unobserve(element);
        registrations.delete(element);
      }
    };
  }

  function interval(element, callback, delay, options = {}) {
    let timer = null;
    return observe(element, {
      ...options,
      start() { timer = window.setInterval(callback, delay); },
      stop() {
        if (timer !== null) window.clearInterval(timer);
        timer = null;
      },
    });
  }

  function frames(element, callback, options = {}) {
    let frame = null;
    let previous = null;
    let running = false;
    const tick = (timestamp) => {
      frame = null;
      if (!running) return;
      const elapsed = previous === null ? 0 : Math.min(timestamp - previous, 34);
      previous = timestamp;
      callback(timestamp, elapsed);
      if (running) frame = window.requestAnimationFrame(tick);
    };
    return observe(element, {
      ...options,
      start() { running = true; frame = window.requestAnimationFrame(tick); },
      stop() {
        running = false;
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = previous = null;
      },
    });
  }

  function track(element, animatedElement) {
    return observe(element, {
      // Remove only our offscreen override, leaving CSS and the user's pause
      // button in control of playback when the gallery becomes visible again.
      start() { animatedElement.style.removeProperty('animation-play-state'); },
      stop() { animatedElement.style.setProperty('animation-play-state', 'paused', 'important'); },
    });
  }

  const layers = new MutationObserver(refresh);
  layers.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['hidden', 'aria-hidden'] });
  const states = new MutationObserver(refresh);
  [document.body, ...document.querySelectorAll('.project-detail-panel, .service-detail, .history-entry')]
    .forEach((element) => states.observe(element, { attributes: true, attributeFilter: ['class'] }));
  document.addEventListener('visibilitychange', refresh);
  reducedMotion.addEventListener('change', refresh);
  window.addEventListener('pagehide', () => { pageHidden = true; refresh(); });
  window.addEventListener('pageshow', () => { pageHidden = false; refresh(); });
  window.ClickTalkMotion = { observe, interval, frames, track, refresh };
})();
