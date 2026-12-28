import { type RefObject, useEffect } from "react";

const TRIGGER_ONLY_QUERY =
  "(width <= 800px), (width <= 1280px) and (orientation: portrait) and (pointer: coarse)";

function computeScrollProgress(section: HTMLElement) {
  const rect = section.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  const start = vh * 0.92;
  const end = Math.min(vh * 0.18, vh * 0.88 - rect.height);
  const span = Math.max(1, start - end);
  return Math.min(1, Math.max(0, (start - rect.top) / span));
}

export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const triggerOnly = window.matchMedia(TRIGGER_ONLY_QUERY);

    let listening = false;
    let triggered = false;
    let rafId: number | null = null;
    let playRafId: number | null = null;

    function cancelPlayback() {
      if (playRafId !== null) {
        cancelAnimationFrame(playRafId);
        playRafId = null;
      }
    }

    function detachScroll() {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", scheduleScroll);
      window.removeEventListener("resize", scheduleScroll);
    }

    function updateScroll() {
      rafId = null;
      if (!section) return;
      if (reducedMotion.matches) {
        section.style.setProperty("--scroll", "1");
        return;
      }
      if (triggerOnly.matches) {
        if (!triggered) {
          section.style.setProperty("--scroll", "0");
        }
        return;
      }
      const progress = computeScrollProgress(section);
      section.style.setProperty("--scroll", progress.toFixed(4));
    }

    function scheduleScroll() {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateScroll);
    }

    function attachScroll() {
      if (listening || reducedMotion.matches || triggerOnly.matches) return;
      listening = true;
      window.addEventListener("scroll", scheduleScroll, { passive: true });
      window.addEventListener("resize", scheduleScroll, { passive: true });
    }

    function playOnce() {
      if (!section || triggered) return;
      triggered = true;
      if (reducedMotion.matches) {
        section.style.setProperty("--scroll", "1");
        return;
      }
      const startTime = performance.now();
      const duration = 1800;

      function step(now: number) {
        if (!section) return;
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 0.65 * t + 0.35 * (1 - (1 - t) ** 2);
        section.style.setProperty("--scroll", eased.toFixed(4));
        if (t < 1) {
          playRafId = requestAnimationFrame(step);
        } else {
          playRafId = null;
        }
      }

      playRafId = requestAnimationFrame(step);
    }

    updateScroll();

    const resize = new ResizeObserver(scheduleScroll);
    resize.observe(section);

    const scrollObserver = new IntersectionObserver(
      ([entry]) => {
        if (triggerOnly.matches) return;
        updateScroll();
        if (entry.isIntersecting) {
          attachScroll();
        } else {
          detachScroll();
        }
      },
      { rootMargin: "120px 0px 120px 0px" },
    );
    scrollObserver.observe(section);

    const triggerObserver = new IntersectionObserver(
      ([entry]) => {
        if (!triggerOnly.matches || !entry.isIntersecting) return;
        playOnce();
        triggerObserver.disconnect();
      },
      { threshold: 0.14 },
    );
    triggerObserver.observe(section);

    function handleEnvChange() {
      if (reducedMotion.matches) {
        detachScroll();
        cancelPlayback();
        section?.style.setProperty("--scroll", "1");
        return;
      }
      if (triggerOnly.matches) {
        detachScroll();
        if (triggered) {
          section?.style.setProperty("--scroll", "1");
        } else {
          const rect = section?.getBoundingClientRect();
          if (
            rect &&
            rect.top < window.innerHeight * 0.86 &&
            rect.bottom > 0
          ) {
            playOnce();
          } else {
            section?.style.setProperty("--scroll", "0");
          }
        }
      } else {
        cancelPlayback();
        updateScroll();
        attachScroll();
      }
    }

    reducedMotion.addEventListener("change", handleEnvChange);
    triggerOnly.addEventListener("change", handleEnvChange);

    return () => {
      detachScroll();
      cancelPlayback();
      if (rafId !== null) cancelAnimationFrame(rafId);
      resize.disconnect();
      scrollObserver.disconnect();
      triggerObserver.disconnect();
      reducedMotion.removeEventListener("change", handleEnvChange);
      triggerOnly.removeEventListener("change", handleEnvChange);
    };
  }, [ref]);
}
