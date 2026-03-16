const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Smoothly scroll the window to a Y position
 */
export function smoothScrollToY(targetY, { duration = 520, easing = easeInOutCubic } = {}) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || duration <= 0) {
    window.scrollTo(0, Math.max(0, targetY));
    return;
  }

  const startY = window.scrollY;
  const delta = Math.max(0, targetY) - startY;
  const start = performance.now();

  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = easing(t);
    window.scrollTo(0, startY + delta * eased);
    if (t < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/**
 * Compute scroll target Y for an element with offset
 */
function computeY(el, offset) {
  const raw = typeof offset === "function" ? offset() : offset || 0;
  const rect = el.getBoundingClientRect();
  const absoluteY = rect.top + window.scrollY;
  return absoluteY - raw;
}

/**
 * Scroll to element by DOM node
 */
export function scrollToElement(el, opts = {}) {
  if (!el) return;
  const targetY = computeY(el, opts.offset);
  smoothScrollToY(targetY, { duration: opts.duration, easing: opts.easing });
}

/**
 * Scroll to element by ID (without modifying URL)
 */
export function scrollToId(id, opts = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  scrollToElement(el, opts);
  // Removed URL hash update
}

/**
 * Make a click handler for buttons/links
 */
export function makeScrollHandler(id, opts = {}) {
  return (e) => {
    e.preventDefault();
    scrollToId(id, opts);
  };
}

/**
 * Shortcut for anchor props
 */
export function smoothLinkProps(id, opts = {}) {
  return {
    href: "javascript:void(0)", // prevent hash navigation
    onClick: makeScrollHandler(id, opts),
  };
}