/* Hero light field: a pink light that trails the pointer behind the reeded glass,
   plus gentle parallax on the ambient lights. No canvas, no dependencies.
   Disabled for touch-only devices and prefers-reduced-motion. */

const panel = document.querySelector<HTMLElement>('[data-hero]');
const follow = panel?.querySelector<HTMLElement>('[data-follow]');
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (panel && follow && fine && !reduce) {
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0, active = false;
  const lights = Array.from(panel.querySelectorAll<HTMLElement>('.light:not([data-follow])'));

  const tick = () => {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    follow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    const r = panel.getBoundingClientRect();
    const nx = x / r.width - 0.5, ny = y / r.height - 0.5;
    lights.forEach((el, i) => {
      const k = (i + 1) * 10;
      el.style.translate = `${nx * k}px ${ny * k}px`;
    });
    if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) raf = requestAnimationFrame(tick);
    else active = false;
  };

  panel.addEventListener('pointermove', (e) => {
    const r = panel.getBoundingClientRect();
    const size = follow.offsetWidth;
    tx = e.clientX - r.left - size / 2;
    ty = e.clientY - r.top - size / 2;
    if (!active) { active = true; raf = requestAnimationFrame(tick); }
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); active = false; }
  });
}
