"use client";

import { useEffect } from "react";

const revealSelector =
  "main section, main article, main a.fp-spotlight-card[href]";

export default function GlobalVisualEffects() {
  useEffect(() => {
    const progressBar = document.querySelector<HTMLElement>(".fp-scroll-progress");
    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
          : 0;

      progressBar?.style.setProperty("--fp-scroll-progress", `${progress}%`);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateProgress);
    resizeObserver?.observe(document.documentElement);

    let revealObserver: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    if (
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      typeof IntersectionObserver !== "undefined"
    ) {
      document.body.classList.add("fp-reveal-ready");
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(({ isIntersecting, target }) => {
            if (isIntersecting) {
              target.classList.add("fp-revealed");
              observer.unobserve(target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );

      const observeTargets = (root: ParentNode) => {
        if (root instanceof Element && root.matches(revealSelector)) {
          revealObserver?.observe(root);
        }

        root.querySelectorAll(revealSelector).forEach((target) => {
          revealObserver?.observe(target);
        });
      };

      observeTargets(document);
      mutationObserver = new MutationObserver((records) => {
        records.forEach(({ addedNodes }) => {
          addedNodes.forEach((node) => {
            if (node instanceof Element) {
              observeTargets(node);
            }
          });
        });
      });
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      resizeObserver?.disconnect();
      revealObserver?.disconnect();
      mutationObserver?.disconnect();
      document.body.classList.remove("fp-reveal-ready");
    };
  }, []);

  return <div aria-hidden="true" className="fp-scroll-progress" />;
}
