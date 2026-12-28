import { useEffect, useRef, type RefObject } from "react";
import { steps } from "./const";

const last = steps.length - 1;

function getTrack(section: HTMLElement) {
  const { top, height } = section.getBoundingClientRect();
  return {
    top,
    distance:
      height - section.firstElementChild!.getBoundingClientRect().height,
  };
}

export function useStepScroll(
  ref: RefObject<HTMLElement | null>,
  setActive: (i: number) => void,
) {
  const currentStageRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  function select(target: number) {
    const i = Math.min(last, Math.max(0, target));
    const section = ref.current;
    if (!section) return;
    const { top, distance } = getTrack(section);

    if (distance > 1) {
      window.scrollBy({ top: top + (i / last) * distance, behavior: "smooth" });
      return;
    }

    setActive(i);

    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.style.removeProperty("--stage");
      currentStageRef.current = i;
      return;
    }

    const from = currentStageRef.current;
    const startTime = performance.now();
    const duration = 440;

    function animate(now: number) {
      if (!section) return;
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - (1 - t) ** 3;
      const value = from + (i - from) * eased;
      currentStageRef.current = value;
      section.style.setProperty("--stage", value.toFixed(4));
      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        animFrameRef.current = null;
      }
    }

    animFrameRef.current = requestAnimationFrame(animate);
  }

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    let previous = -1;
    let listening = false;

    function sync() {
      if (!section) return;
      const { top, distance } = getTrack(section);
      if (distance <= 1) {
        if (previous !== -1) {
          previous = -1;
          currentStageRef.current = 0;
          section.style.removeProperty("--stage");
          setActive(0);
        }
        return;
      }
      const stage = Math.min(last, Math.max(0, (-top / distance) * last));
      currentStageRef.current = stage;
      section.style.setProperty("--stage", stage.toFixed(4));
      const index = Math.round(stage);
      if (index !== previous) {
        previous = index;
        setActive(index);
      }
    }

    function attach() {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", sync, { passive: true });
    }

    function detach() {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", sync);
    }

    sync();

    const resize = new ResizeObserver(sync);
    resize.observe(section);

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        sync();
        attach();
      } else {
        detach();
      }
    });
    visibility.observe(section);

    return () => {
      detach();
      if (animFrameRef.current !== null)
        cancelAnimationFrame(animFrameRef.current);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [ref, setActive]);

  return select;
}
