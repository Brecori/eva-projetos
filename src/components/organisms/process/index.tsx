"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { type TouchEvent, useRef, useState } from "react";
import { steps } from "./const";
import { Model } from "./model";
import { useStepScroll } from "./use-step-scroll";
import S from "./styles.module.css";

export const Process = () => {
  const section = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const select = useStepScroll(section, setActive);
  const step = steps[active];

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.changedTouches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.3) return;

    if (dx < 0 && active < steps.length - 1) {
      select(active + 1);
    } else if (dx > 0 && active > 0) {
      select(active - 1);
    }
  }

  return (
    <section
      id="process"
      className={S.process}
      ref={section}
      aria-labelledby="process-title"
    >
      <div className={S.slide}>
        <div
          className={S.inner}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={S.split}>
            <div>
              <p className={S.label}>Nosso processo</p>
              <div className={S.headingRow}>
                <h2 id="process-title">
                  Da ideia <br />à entrega
                </h2>
                <div className={S.stepArrows}>
                  <button
                    type="button"
                    aria-label="Etapa anterior"
                    disabled={active === 0}
                    onClick={() => select(active - 1)}
                  >
                    <ChevronLeft aria-hidden="true" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    aria-label="Próxima etapa"
                    disabled={active === steps.length - 1}
                    onClick={() => select(active + 1)}
                  >
                    <ChevronRight aria-hidden="true" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
              <div aria-live="polite" aria-atomic="true" className={S.detail}>
                <div key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            </div>
            <Model active={active} />
          </div>
          <div
            className={S.timeline}
            role="group"
            aria-label="Etapas do projeto"
          >
            <span
              className={S.progress}
              style={{
                transform: `scaleX(calc(var(--stage, ${active}) / ${steps.length - 1}))`,
              }}
            />
            {steps.map(({ title }, i) => (
              <button
                key={title}
                type="button"
                aria-current={active === i ? "step" : undefined}
                className={i <= active ? S.done : undefined}
                onClick={() => select(i)}
                onKeyDown={(event) => {
                  if (event.altKey || event.ctrlKey || event.metaKey) return;
                  const button = event.currentTarget;
                  const next =
                    event.key === "ArrowRight"
                      ? button.nextElementSibling
                      : event.key === "ArrowLeft"
                        ? button.previousElementSibling
                        : null;
                  if (next instanceof HTMLButtonElement) {
                    event.preventDefault();
                    next.focus({ preventScroll: true });
                    next.click();
                  }
                }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
