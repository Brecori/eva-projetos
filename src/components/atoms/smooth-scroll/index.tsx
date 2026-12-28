"use client";

import { useEffect } from "react";

const WHEEL_DAMPING = 7.8;
const MIN_ANCHOR_MS = 500;
const MAX_ANCHOR_MS = 1000;

function normalizeWheelDelta(event: WheelEvent) {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

function getMaxScroll() {
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
}

function hasScrollableAncestor(target: EventTarget | null, deltaY: number) {
  let node = target instanceof Element ? target : null;

  while (node && node !== document.documentElement && node !== document.body) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const scrollable =
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight + 1;

    if (scrollable) {
      const canScrollDown =
        deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && node.scrollTop > 1;
      if (canScrollDown || canScrollUp) return true;
    }

    node = node.parentElement;
  }

  return false;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export const SmoothScroll = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let wheelAttached = false;

    let current = window.scrollY;
    let target = window.scrollY;
    let lastActualY = window.scrollY;
    let rafId: number | null = null;
    let lastFrameTime = 0;

    let anchorAnim: {
      startY: number;
      destY: number;
      startTime: number;
      duration: number;
    } | null = null;

    function stopAnimation() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      anchorAnim = null;
      current = window.scrollY;
      target = window.scrollY;
      lastActualY = window.scrollY;
    }

    function tick(now: number) {
      const maxScroll = getMaxScroll();

      if (anchorAnim) {
        const elapsed = now - anchorAnim.startTime;
        const progress = Math.min(1, elapsed / anchorAnim.duration);
        const eased = easeOutCubic(progress);
        current =
          anchorAnim.startY + (anchorAnim.destY - anchorAnim.startY) * eased;
        target = current;

        window.scrollTo({ top: current, behavior: "instant" });
        lastActualY = window.scrollY;

        if (progress >= 1) {
          anchorAnim = null;
          rafId = null;
          return;
        }

        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      target = Math.max(0, Math.min(maxScroll, target));
      const factor = 1 - Math.exp(-WHEEL_DAMPING * dt);
      current += (target - current) * factor;

      if (Math.abs(target - current) < 0.35) {
        current = target;
        window.scrollTo({ top: current, behavior: "instant" });
        lastActualY = window.scrollY;
        rafId = null;
        return;
      }

      window.scrollTo({ top: current, behavior: "instant" });
      lastActualY = window.scrollY;
      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (rafId !== null) return;
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function handleWheel(event: WheelEvent) {
      if (
        reducedMotion.matches ||
        event.defaultPrevented ||
        !event.cancelable ||
        event.ctrlKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        document.querySelector("dialog[open], nav[data-menu-open=true]")
      ) {
        return;
      }

      const delta = normalizeWheelDelta(event);
      if (delta === 0 || hasScrollableAncestor(event.target, delta)) return;

      event.preventDefault();

      if (anchorAnim) {
        anchorAnim = null;
        current = window.scrollY;
        target = window.scrollY;
      } else if (rafId === null) {
        current = window.scrollY;
        target = window.scrollY;
      }

      const maxScroll = getMaxScroll();
      target = Math.max(0, Math.min(maxScroll, target + delta));
      startLoop();
    }

    function handleClick(event: MouseEvent) {
      if (
        reducedMotion.matches ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const targetEl = event.target instanceof Element ? event.target : null;
      if (targetEl?.closest('[aria-controls="eva-menu"]')) {
        stopAnimation();
        return;
      }
      const anchor = targetEl?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.target === "_blank") return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const maxScroll = getMaxScroll();
      let destY = 0;

      if (href !== "#") {
        const id = decodeURIComponent(href.slice(1));
        const destination = document.getElementById(id);
        if (!destination) return;
        const marginTop =
          parseFloat(window.getComputedStyle(destination).scrollMarginTop) || 0;
        destY = Math.max(
          0,
          Math.min(
            maxScroll,
            destination.getBoundingClientRect().top + window.scrollY - marginTop,
          ),
        );
      }

      event.preventDefault();

      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }

      const startY = window.scrollY;
      const distance = Math.abs(destY - startY);
      if (distance < 1) {
        stopAnimation();
        return;
      }

      const duration = Math.max(
        MIN_ANCHOR_MS,
        Math.min(MAX_ANCHOR_MS, 540 + distance * 0.2),
      );

      anchorAnim = {
        startY,
        destY,
        startTime: performance.now(),
        duration,
      };
      current = startY;
      target = destY;
      startLoop();
    }

    function handleNativeScroll() {
      if (rafId === null) {
        current = window.scrollY;
        target = window.scrollY;
        lastActualY = window.scrollY;
        return;
      }

      if (Math.abs(window.scrollY - lastActualY) > 2) {
        stopAnimation();
      }
    }

    function handleExternalInterrupt() {
      if (rafId !== null) stopAnimation();
    }

    function handleResize() {
      const maxScroll = getMaxScroll();
      if (target > maxScroll) target = maxScroll;
      if (rafId === null) {
        current = window.scrollY;
        target = window.scrollY;
        lastActualY = window.scrollY;
      }
    }

    function handleReducedMotionChange() {
      if (reducedMotion.matches) stopAnimation();
    }

    function syncWheelListener() {
      if (finePointer.matches && !wheelAttached) {
        wheelAttached = true;
        window.addEventListener("wheel", handleWheel, { passive: false });
      } else if (!finePointer.matches && wheelAttached) {
        wheelAttached = false;
        window.removeEventListener("wheel", handleWheel);
      }
    }

    syncWheelListener();
    document.addEventListener("click", handleClick);
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("touchstart", handleExternalInterrupt, {
      passive: true,
    });
    window.addEventListener("keydown", handleExternalInterrupt, {
      passive: true,
    });
    window.addEventListener("resize", handleResize);
    reducedMotion.addEventListener("change", handleReducedMotionChange);
    finePointer.addEventListener("change", syncWheelListener);

    return () => {
      stopAnimation();
      if (wheelAttached) {
        window.removeEventListener("wheel", handleWheel);
      }
      document.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("touchstart", handleExternalInterrupt);
      window.removeEventListener("keydown", handleExternalInterrupt);
      window.removeEventListener("resize", handleResize);
      reducedMotion.removeEventListener("change", handleReducedMotionChange);
      finePointer.removeEventListener("change", syncWheelListener);
    };
  }, []);

  return null;
};
