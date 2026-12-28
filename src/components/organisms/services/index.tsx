"use client";

import { ArrowUpRight, X } from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { C, SERVICES_ZOOM } from "./const";
import { FloorPlan } from "./floor-plan";
import S from "./styles.module.css";

type PlaneStyle = CSSProperties & {
  "--inverse"?: number;
};

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const detailWrapRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [displayedIndex, setDisplayedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const isOpen = selectedIndex !== null;
  const activeService =
    selectedIndex !== null ? C.services[selectedIndex] : null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        section.dataset.visible = "true";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );

    section.dataset.visible = "false";
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function selectService(
    index: number | null,
    origin: HTMLButtonElement | "reset" | null,
  ) {
    const next = index === selectedIndex ? null : index;

    if (next !== null && origin && origin !== "reset") {
      lastTriggerRef.current = origin;
    }

    setSelectedIndex(next);
    setHoveredIndex(null);

    if (next !== null) {
      setDisplayedIndex(next);
      const isCompactTouch = window.matchMedia(
        "(width < 801px), (width <= 1280px) and (orientation: portrait) and (pointer: coarse)",
      ).matches;
      if (isCompactTouch) {
        window.setTimeout(() => {
          const detail = detailWrapRef.current;
          if (!detail) return;
          const rect = detail.getBoundingClientRect();
          if (rect.bottom > window.innerHeight - 20) {
            const reduced = window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches;
            detail.scrollIntoView({
              behavior: reduced ? "auto" : "smooth",
              block: "nearest",
            });
          }
        }, 160);
      }
    } else if (origin === "reset") {
      lastTriggerRef.current?.focus({ preventScroll: true });
    }
  }

  function handleDrawingClick(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as Element).closest("button")) return;

    if (isOpen) {
      selectService(null, "reset");
      return;
    }

    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    pinRefs.current.forEach((pin, index) => {
      if (!pin) return;
      const rect = pin.getBoundingClientRect();
      const distance = Math.hypot(
        event.clientX - (rect.left + rect.width / 2),
        event.clientY - (rect.top + rect.height / 2),
      );
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    selectService(nearestIndex, pinRefs.current[nearestIndex] ?? null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && isOpen) {
      selectService(null, "reset");
    }
  }

  const planeStyle: PlaneStyle = activeService
    ? {
        transform: `translate3d(${50 - activeService.pin.x * SERVICES_ZOOM}%, ${50 - activeService.pin.y * SERVICES_ZOOM}%, 0) scale(${SERVICES_ZOOM})`,
        "--inverse": 1 / SERVICES_ZOOM,
      }
    : {
        transform: "none",
        "--inverse": 1,
      };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-title"
      className={S.section}
      data-open={isOpen}
      onKeyDown={handleKeyDown}
    >
      <div className={S.layout}>
        <h2 id="services-title" className={S.title}>
          {C.subtitle} <em>{C.emphasis}</em>
        </h2>

        <p className={S.hint} aria-hidden={isOpen}>
          {C.touchHint}
        </p>

        <button
          type="button"
          className={S.reset}
          aria-label={C.resetAriaLabel}
          aria-hidden={!isOpen}
          tabIndex={isOpen ? 0 : -1}
          onClick={() => selectService(null, "reset")}
        >
          <X aria-hidden="true" strokeWidth={1.6} />
          <span>{C.resetLabel}</span>
        </button>

        <ol className={S.index}>
          {C.services.map((service, index) => {
            const isSelected = selectedIndex === index;
            const isHot = hoveredIndex === index;

            return (
              <li key={service.id}>
                <button
                  type="button"
                  className={S.entry}
                  aria-controls={`service-${service.id}`}
                  aria-pressed={isSelected}
                  data-hot={isHot}
                  onClick={(event) => selectService(index, event.currentTarget)}
                  onPointerEnter={() => setHoveredIndex(index)}
                  onPointerLeave={() =>
                    setHoveredIndex((prev) => (prev === index ? null : prev))
                  }
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() =>
                    setHoveredIndex((prev) => (prev === index ? null : prev))
                  }
                >
                  <span className={S.number} aria-hidden="true">
                    {formatIndex(index)}
                  </span>
                  <span className={S.entryTitle}>{service.title}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div
          className={S.drawing}
          data-cursor="hover"
          onClick={handleDrawingClick}
        >
          <div className={S.plane} style={planeStyle}>
            <FloorPlan />
            {C.services.map((service, index) => {
              const isSelected = selectedIndex === index;
              const isHot = hoveredIndex === index;

              return (
                <button
                  key={service.id}
                  ref={(element) => {
                    pinRefs.current[index] = element;
                  }}
                  type="button"
                  className={S.pin}
                  aria-controls={`service-${service.id}`}
                  style={{
                    left: `${service.pin.x}%`,
                    top: `${service.pin.y}%`,
                  }}
                  aria-label={`${formatIndex(index)} — ${service.title}`}
                  aria-pressed={isSelected}
                  data-hot={isHot}
                  disabled={isOpen && !isSelected}
                  onClick={(event) => selectService(index, event.currentTarget)}
                  onPointerEnter={() => setHoveredIndex(index)}
                  onPointerLeave={() =>
                    setHoveredIndex((prev) => (prev === index ? null : prev))
                  }
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() =>
                    setHoveredIndex((prev) => (prev === index ? null : prev))
                  }
                >
                  <span aria-hidden="true">{formatIndex(index)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={detailWrapRef}
          className={S.detailWrap}
          aria-live="polite"
          aria-atomic="true"
        >
          <div className={S.detailInner}>
            {C.services.map((service, index) => {
              const isDetailActive = isOpen && selectedIndex === index;
              return (
                <div
                  key={service.id}
                  id={`service-${service.id}`}
                  hidden={displayedIndex !== index}
                  className={S.detail}
                  aria-hidden={!isDetailActive}
                >
                  <h3 className={S.detailTitle}>{service.title}</h3>
                  <div className={S.detailRow}>
                    <ul>
                      {service.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className={S.cta}
                      aria-label={`${C.ctaLabel} em ${service.title}`}
                      tabIndex={isDetailActive ? undefined : -1}
                      onClick={() => {
                        window.dispatchEvent(
                          new CustomEvent("eva:interest", {
                            detail: service.title,
                          }),
                        );
                      }}
                    >
                      <span>{C.ctaLabel}</span>
                      <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
