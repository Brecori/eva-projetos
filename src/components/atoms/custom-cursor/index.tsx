"use client";

import { useEffect, useRef } from "react";
import S from "./styles.module.css";

const FOLLOW_SPEED = 22;
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, label[for], [data-cursor="hover"]';

function isInteractiveElement(target: EventTarget | null) {
  const el = target instanceof Element ? target : null;
  const match = el?.closest(INTERACTIVE_SELECTOR);
  return Boolean(match && !match.matches(":disabled, [aria-disabled='true']"));
}

export const CustomCursor = () => {
  const layerRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);

  const ringRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const anchor = anchorRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!layer || !anchor || !ring || !dot) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let visible = false;
    let hovered = false;
    let pulse: Animation | undefined;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId: number | null = null;
    let lastTime = 0;
    let usingPopover = false;

    function promotePopover() {
      if (!layer || typeof layer.showPopover !== "function") return;
      try {
        if (!usingPopover) {
          layer.setAttribute("popover", "manual");
          usingPopover = true;
        }
        if (layer.matches(":popover-open")) {
          layer.hidePopover();
        }
        layer.showPopover();
      } catch {
        usingPopover = false;
      }
    }

    function applyPosition() {
      if (!ring) return;
      ring.style.translate = `${currentX}px ${currentY}px`;
    }

    function updateTarget(target: EventTarget | null) {
      if (!anchor) return;
      const dark =
        target instanceof Element &&
        !!target.closest('[data-cursor-theme="dark"]');
      if (anchor.hasAttribute("data-dark") !== dark) {
        anchor.toggleAttribute("data-dark", dark);
      }
      const next = isInteractiveElement(target);
      if (hovered === next) return;
      hovered = next;
      anchor.dataset.hover = String(next);
    }

    function show(x: number, y: number) {
      if (!anchor) return;
      if (!visible) {
        currentX = x;
        currentY = y;
        applyPosition();
        visible = true;
        anchor.dataset.visible = "true";
        document.documentElement.dataset.customCursor = "true";
      }
    }

    function hide() {
      if (!anchor) return;
      visible = false;
      anchor.dataset.visible = "false";
      updateTarget(null);
      pulse?.cancel();
      delete document.documentElement.dataset.customCursor;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function tick(now: number) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const factor = 1 - Math.exp(-FOLLOW_SPEED * dt);
      currentX += (targetX - currentX) * factor;
      currentY += (targetY - currentY) * factor;

      if (Math.hypot(targetX - currentX, targetY - currentY) < 0.15) {
        currentX = targetX;
        currentY = targetY;
        applyPosition();
        rafId = null;
        return;
      }

      applyPosition();
      rafId = requestAnimationFrame(tick);
    }

    function scheduleFollow() {
      if (reducedMotion.matches) {
        currentX = targetX;
        currentY = targetY;
        applyPosition();
        return;
      }
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function handlePointerMove(event: PointerEvent) {
      if (!finePointer.matches || event.pointerType !== "mouse") {
        if (visible) hide();
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;
      if (dot) dot.style.translate = `${targetX}px ${targetY}px`;
      show(targetX, targetY);
      updateTarget(event.target);
      scheduleFollow();
    }

    function handlePointerDown(event: PointerEvent) {
      if (!finePointer.matches || event.pointerType !== "mouse") {
        if (visible) hide();
        return;
      }
      if (event.button !== 0 || reducedMotion.matches || !ring) return;
      pulse?.cancel();
      pulse = ring.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.12)", offset: 0.38 },
          { transform: "scale(1)" },
        ],
        { duration: 260, easing: "ease-out" },
      );
    }

    function handleScroll() {
      if (!visible) return;
      const underPointer = document.elementFromPoint(targetX, targetY);
      updateTarget(underPointer);
    }

    let active = false;
    const surfaceObserver = new MutationObserver((mutations) => {
      if (
        mutations.some(
          ({ target }) => target instanceof HTMLDialogElement && target.open,
        )
      ) {
        promotePopover();
      }
      handleScroll();
    });

    function attach() {
      if (active) return;
      active = true;
      promotePopover();
      surfaceObserver.observe(document.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ["open", "data-cursor-theme"],
      });
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("pointerdown", handlePointerDown, {
        passive: true,
      });
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.documentElement.addEventListener("pointerleave", hide);
      window.addEventListener("blur", hide);
    }

    function detach() {
      if (!active) return;
      active = false;
      hide();
      surfaceObserver.disconnect();
      if (usingPopover && layer?.matches(":popover-open")) {
        layer.hidePopover();
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    }

    function handlePointerCapabilityChange() {
      if (finePointer.matches) {
        attach();
      } else {
        detach();
      }
    }

    if (finePointer.matches) {
      attach();
    }

    finePointer.addEventListener("change", handlePointerCapabilityChange);

    return () => {
      detach();
      finePointer.removeEventListener("change", handlePointerCapabilityChange);
    };
  }, []);

  return (
    <div ref={layerRef} className={S.layer} aria-hidden="true">
      <div
        ref={anchorRef}
        className={S.anchor}
        data-visible="false"
        data-hover="false"
      >
        <span ref={ringRef} className={S.ring} />
        <span ref={dotRef} className={S.dot} />
      </div>
    </div>
  );
};
