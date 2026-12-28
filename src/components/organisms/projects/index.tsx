"use client";

import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { type TouchEvent, useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/constants/projects";
import { C } from "./const";
import { animateWave, formatProjectNumber } from "./helpers";
import { ProjectList } from "./project-list";
import { ProjectTitle } from "./project-title";
import S from "./styles.module.css";

export const Projects = () => {
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [view, setView] = useState(0);
  const [open, setOpen] = useState(false);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const project = PROJECTS[index];
  const current = project.images[view];
  const ratio = ratios[current.src];

  useEffect(() => {
    const element = section.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.visible = "true";
      observer.disconnect();
    });
    element.dataset.visible = "false";
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function select(next: number) {
    // As miniaturas do projeto anterior saem do DOM na troca.
    if (document.activeElement?.closest(`.${S.strip}`)) {
      closeButton.current?.focus({ preventScroll: true });
    }
    setIndex((next + PROJECTS.length) % PROJECTS.length);
    setView(0);
    dialog.current?.scrollTo(0, 0);
  }

  function show(next: number, circle: DOMRect, trigger: HTMLButtonElement) {
    const panel = dialog.current;
    if (!panel) return;
    lastTrigger.current = trigger;
    const radius = circle.width / 2;
    panel.dataset.origin = `${circle.left + radius}px ${circle.top + radius}px`;
    panel.dataset.radius = String(radius);
    select(next);
    setOpen(true);
    panel.showModal();
    animateWave(panel);
  }

  async function close() {
    const panel = dialog.current;
    if (!panel || panel.dataset.closing) return;
    panel.dataset.closing = "true";
    await animateWave(panel, true).finished;
    panel.close();
    delete panel.dataset.closing;
    setOpen(false);
    lastTrigger.current?.focus({ preventScroll: true });
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.changedTouches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch || project.images.length <= 1) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;

    if (dx < 0 && view < project.images.length - 1) {
      setView(view + 1);
    } else if (dx > 0 && view > 0) {
      setView(view - 1);
    }
  }

  return (
    <section
      ref={section}
      id="projects"
      aria-labelledby="projects-title"
      className={S.section}
    >
      <div className={S.intro}>
        <div className={S.count}>
          <span>{formatProjectNumber(PROJECTS.length)}</span> {C.countLabel}
        </div>
        <p>{C.description}</p>
      </div>
      <div className={S.catalog}>
        <ProjectTitle />
        <ProjectList onOpen={show} open={open} />
      </div>
      <dialog
        data-cursor-theme="dark"
        ref={dialog}
        className={S.panel}
        aria-labelledby={open ? "project-name" : undefined}
        onCancel={(event) => {
          event.preventDefault();
          void close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") select(index - 1);
          if (event.key === "ArrowRight") select(index + 1);
        }}
      >
        <div className={S.top}>
          <button
            ref={closeButton}
            type="button"
            aria-label={C.close}
            onClick={close}
          >
            <X aria-hidden="true" />
          </button>
          <span>EVA Projetos</span>
        </div>
        {open && (
          <>
            <div className={S.content}>
              <div
                className={S.media}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <a
                  href={current.src}
                  style={{
                    aspectRatio: ratio ?? 16 / 10,
                    width: ratio
                      ? `min(100%, var(--media-height) * ${ratio})`
                      : "min(100%, var(--media-height) * 1.6)",
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${C.enlarge} (abre em nova aba)`}
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 56vw"
                    loading="eager"
                    onLoad={({ currentTarget }) =>
                      setRatios((prev) => ({
                        ...prev,
                        [current.src]:
                          currentTarget.naturalWidth /
                          currentTarget.naturalHeight,
                      }))
                    }
                  />
                  {ratio && <Maximize2 aria-hidden="true" />}
                </a>
              </div>
              <div className={S.details}>
                <div key={project.id} aria-live="polite">
                  <span className={S.counter}>
                    {formatProjectNumber(index + 1)} /{" "}
                    {formatProjectNumber(PROJECTS.length)}
                  </span>
                  <h3 id="project-name">{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            </div>
            {project.images.length > 1 && (
              <div
                key={project.id}
                className={S.strip}
                role="group"
                aria-label={C.views}
              >
                {project.images.map(({ src, alt }, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={alt}
                    aria-pressed={i === view}
                    onClick={() => setView(i)}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 600px) 27vw, 160px"
                    />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </dialog>
    </section>
  );
};
