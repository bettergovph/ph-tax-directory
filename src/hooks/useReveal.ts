/*
 * Scroll builds, ported from bettergovph-about (src/components/site/reveal.ts).
 * An element with the class "reveal" rises into place the first time it scrolls
 * into view. Nothing is hidden until this runs, so pages read fully without
 * JavaScript, and reduced motion shows everything at once.
 *
 * Unlike the about site, figures don't count up: amounts must never animate
 * (DESIGN.md › Motion).
 *
 * "Shown" is a data-revealed attribute, not a class: React rewrites className
 * whenever a component changes its classes (e.g. an expanded card), which
 * would wipe a class added here and hide the element again.
 */
import { useEffect } from 'react';

const inView = (el: Element) => {
  const box = el.getBoundingClientRect();
  return box.top < window.innerHeight && box.bottom > 0;
};

/**
 * Watches #main-content for .reveal elements, including ones added later
 * (lazy-loaded sections, filtered lists). Pass a key that changes when <main>
 * remounts, so the watcher restarts on each section.
 */
export function useReveal(key: unknown) {
  useEffect(() => {
    const root = document.getElementById('main-content');
    if (!root || !('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = (el: Element) => el.setAttribute('data-revealed', '');

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          show(entry.target);
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    const watch = (scope: ParentNode) =>
      scope.querySelectorAll('.reveal:not([data-revealed])').forEach((el) => {
        if (reduced) show(el);
        else observer.observe(el);
      });

    // What is already on screen stays put; only what is below the fold waits.
    root.querySelectorAll('.reveal').forEach((el) => {
      if (inView(el)) show(el);
    });
    document.documentElement.classList.add('reveal-ready');
    watch(root);

    const mutations = new MutationObserver((records) =>
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches('.reveal:not([data-revealed])')) {
            if (reduced) show(node);
            else observer.observe(node);
          }
          watch(node);
        }),
      ),
    );
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, [key]);
}
