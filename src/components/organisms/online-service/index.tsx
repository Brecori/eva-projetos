"use client";

import { type CSSProperties, useRef } from "react";
import { C } from "./const";
import S from "./styles.module.css";
import { useScrollProgress } from "./use-scroll-progress";

type RegionStyle = CSSProperties & {
  "--progress": number;
};

const regionStyle = (
  index: number,
  origin?: { x: number; y: number },
): RegionStyle => ({
  "--progress": index / (C.regions.length - 1),
  ...(origin ? { transformOrigin: `${origin.x}px ${origin.y}px` } : undefined),
});

export const OnlineService = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollProgress(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="online-service"
      data-cursor-theme="dark"
      aria-labelledby="online-service-title"
      className={S.section}
    >
      <div className={S.copy}>
        <p className={S.label}>{C.label}</p>
        <h2 id="online-service-title">
          {C.title} <em>{C.emphasis}</em>
        </h2>
        <p className={S.description}>{C.description}</p>
      </div>
      <svg className={S.map} viewBox="0 0 405 404" aria-hidden="true">
        <image
          href="/online-service/brasil.svg"
          width="405"
          height="404"
          className={S.baseMap}
        />
        {C.regions.map(({ name, x, y }, index) => (
          <g
            key={name}
            className={S.marker}
            style={regionStyle(index, { x, y })}
          >
            <circle cx={x} cy={y} r="11" fill="var(--color-dark-blue)" />
            <circle
              cx={x}
              cy={y}
              r="9.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              className={S.markerRing}
            />
            <circle cx={x} cy={y} r="4.5" fill="currentColor" />
          </g>
        ))}
      </svg>
      <ol className={S.track}>
        {C.regions.map(({ name }, index) => (
          <li key={name} style={regionStyle(index)}>
            <span className={S.dot} aria-hidden="true" />
            <span className={S.name}>{name}</span>
          </li>
        ))}
      </ol>
    </section>
  );
};
