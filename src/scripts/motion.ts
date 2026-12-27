/**
 * Quiet motion: one hero entrance (CSS), one parallax moment (scroll-linked),
 * and single-run fade-rise reveals for section headings. Everything is opt-out
 * for people who ask for reduced motion.
 */
const root = document.documentElement;
const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function setupReveals() {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (items.length === 0 || reduceQuery.matches) return;

  root.classList.add("motion");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupParallax() {
  const frame = document.querySelector<HTMLElement>("[data-parallax]");
  const image = frame?.querySelector<HTMLElement>("img");
  if (!frame || !image) return;

  let ticking = false;

  const render = () => {
    ticking = false;

    if (reduceQuery.matches) {
      image.style.removeProperty("transform");
      return;
    }

    const rect = frame.getBoundingClientRect();
    const viewport = window.innerHeight || 1;
    const progress = (rect.top + rect.height / 2 - viewport / 2) / (viewport / 2 + rect.height / 2);
    const clamped = Math.max(-1, Math.min(1, progress));
    const shift = -8 + (clamped + 1) * 4;

    image.style.transform = `translate3d(0, ${shift.toFixed(2)}%, 0)`;
  };

  const requestRender = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(render);
  };

  render();
  window.addEventListener("scroll", requestRender, { passive: true });
  window.addEventListener("resize", requestRender);
  reduceQuery.addEventListener("change", requestRender);
}

setupReveals();
setupParallax();
