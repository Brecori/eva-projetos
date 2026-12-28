import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/constants/projects";
import { formatProjectNumber } from "./helpers";
import S from "./styles.module.css";

type ProjectListProps = {
  open: boolean;
  onOpen: (
    index: number,
    circle: DOMRect,
    trigger: HTMLButtonElement,
  ) => void;
};

export function ProjectList({ open, onOpen }: ProjectListProps) {
  const [active, setActive] = useState<number | null>(null);
  const opening = useRef(false);
  const list = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const tape = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = tape.current;
    if (!track || active === null || open) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    // Uma repetição completa por ciclo, com velocidade independente do título.
    const width = track.firstElementChild!.getBoundingClientRect().width;
    const speed = Math.max(68, window.innerWidth * 0.078);
    const loop = track.animate(
      [
        { transform: "translateX(0)" },
        { transform: `translateX(-${width}px)` },
      ],
      { duration: (1000 * width) / speed, iterations: Infinity },
    );
    loop.playbackRate = 0;
    const start = performance.now();
    let frame: number;
    function accelerate(now: number) {
      const progress = Math.min(1, (now - start) / 650);
      loop.updatePlaybackRate(1 - (1 - progress) ** 3);
      if (progress < 1) frame = requestAnimationFrame(accelerate);
    }
    frame = requestAnimationFrame(accelerate);
    return () => {
      cancelAnimationFrame(frame);
      loop.cancel();
    };
  }, [active, open]);

  useEffect(() => {
    if (open) return;
    function reset() {
      if (
        !list.current?.querySelector(
          'button[data-active="true"]:is(:hover, :focus-visible)',
        )
      ) {
        setActive(null);
      }
    }
    const frame = requestAnimationFrame(reset);
    window.addEventListener("resize", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", reset);
    };
  }, [open]);

  function preview(
    index: number,
    button: HTMLButtonElement,
    pointer?: PointerEvent<HTMLButtonElement>,
  ) {
    const circle = lens.current;
    if (!circle || !list.current || open || pointer?.pointerType === "touch")
      return;
    const row = button.getBoundingClientRect();
    const x = pointer ? (pointer.clientX - row.left) / row.width : 0.5;
    const radius = circle.offsetWidth / 2;
    const center = pointer ? pointer.clientY : row.top + row.height / 2;
    const y =
      Math.max(radius, Math.min(window.innerHeight - radius, center)) -
      list.current.getBoundingClientRect().top;
    circle.style.transform = `translate3d(${(x - 0.5) * row.width * 0.1}px, ${y}px, 0)`;
    setActive(index);
  }

  return (
    <div
      ref={list}
      className={S.list}
      onPointerLeave={() => !open && !opening.current && setActive(null)}
    >
      <ol>
        {PROJECTS.map(({ id, title, images }, index) => {
          const highlighted = active === index;
          const label = (
            <span className={S.unit}>
              <span>{formatProjectNumber(id)}</span>
              <span>·</span>
              {title}
            </span>
          );
          return (
            <li key={id} style={{ animationDelay: `${140 + index * 65}ms` }}>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`${formatProjectNumber(id)} · ${title}`}
                data-active={highlighted}
                onPointerEnter={(event) =>
                  preview(index, event.currentTarget, event)
                }
                onPointerMove={(event) =>
                  preview(index, event.currentTarget, event)
                }
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible"))
                    preview(index, event.currentTarget);
                }}
                onBlur={() => {
                  if (!opening.current) setActive(null);
                }}
                onClick={(event) => {
                  const button = event.currentTarget;
                  const thumbnail = button.querySelector("img")!;
                  const source = thumbnail.offsetWidth
                    ? thumbnail
                    : highlighted
                      ? lens.current
                      : null;
                  const rect =
                    source?.getBoundingClientRect() ??
                    button.getBoundingClientRect();
                  opening.current = true;
                  onOpen(
                    index,
                    source
                      ? rect
                      : new DOMRect(
                          rect.left + rect.width / 2,
                          rect.top + rect.height / 2,
                          0,
                          0,
                        ),
                    button,
                  );
                  opening.current = false;
                }}
              >
                <Image
                  className={S.thumb}
                  src={images[0].src}
                  alt=""
                  width={80}
                  height={80}
                  sizes="80px"
                />
                <span className={S.window} aria-hidden="true">
                  <span className={S.still}>{label}</span>
                  {highlighted && (
                    <span className={S.tape} ref={tape}>
                      {Array.from({ length: 8 }, (_, i) => (
                        <span key={i}>{label}</span>
                      ))}
                    </span>
                  )}
                </span>
                <ArrowUpRight
                  className={S.rowArrow}
                  aria-hidden="true"
                  strokeWidth={1.5}
                />
              </button>
            </li>
          );
        })}
      </ol>
      <div
        ref={lens}
        className={S.lens}
        data-visible={active !== null}
        aria-hidden="true"
      >
        {active !== null && (
          <Image
            key={active}
            src={PROJECTS[active].images[0].src}
            alt=""
            fill
            sizes="20vw"
            loading="eager"
          />
        )}
      </div>
    </div>
  );
}
