// Revelação ao rolar, uma única vez por elemento.
// Regras do projeto: apenas transform e opacity; conteúdo nunca depende de JS para ficar visível.

const REVEAL_DURATION = 620;
const STAGGER_STEP = 70;

const hasIntersectionObserver = () =>
  typeof window !== "undefined" && "IntersectionObserver" in window;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const initReveal = () => {
  if (!hasIntersectionObserver() || prefersReducedMotion()) return;

  const elements = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]")
  );
  if (elements.length === 0) return;

  const pending: HTMLElement[] = [];

  elements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    // Elementos já visíveis ou acima da janela não precisam de estado oculto.
    if (rect.top < window.innerHeight) return;
    element.classList.add("is-pending");
    pending.push(element);
  });

  if (pending.length === 0) return;

  const reveal = (element: HTMLElement) => {
    const group = element.closest("[data-reveal-group]");
    let delay = 0;

    if (group) {
      const siblings = Array.from(
        group.querySelectorAll<HTMLElement>("[data-reveal]")
      );
      delay = Math.max(0, siblings.indexOf(element)) * STAGGER_STEP;
    }

    element.style.transitionDelay = `${delay}ms`;
    element.classList.remove("is-pending");
    element.classList.add("is-visible");

    window.setTimeout(() => {
      element.style.transitionDelay = "";
      element.classList.remove("is-visible");
    }, REVEAL_DURATION + delay + 80);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  pending.forEach((element) => observer.observe(element));
};
