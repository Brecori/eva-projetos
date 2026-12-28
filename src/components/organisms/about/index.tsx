"use client";

import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { C } from "./const";
import S from "./styles.module.css";

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
      section.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        section.dataset.visible = "true";
        observer.disconnect();
      },
      { threshold: 0.14 },
    );

    section.dataset.visible = "false";
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-title"
      className={clsx(
        S.section,
        "relative isolate grid min-h-svh scroll-mt-[var(--nav-offset)] items-center overflow-hidden bg-cream text-dark-blue",
      )}
    >
      <div className={clsx(S.photo, "absolute inset-0 overflow-hidden")}>
        <Image
          src="/projects/residencia-jardim.webp"
          alt={C.imageAlt}
          fill
          sizes="(max-width: 600px) 110vw, 100vw"
          className="object-cover object-[50%_55%]"
        />
      </div>
      <div className={S.scrim} aria-hidden="true" />
      <div className={S.line} aria-hidden="true" />
      <svg
        aria-hidden="true"
        className={clsx(
          S.frame,
          "absolute top-[13.33%] right-[4.5%] h-[77.78%] w-[36.5%]",
        )}
      >
        <rect
          width="100%"
          height="100%"
          pathLength="1"
          fill="none"
          stroke="var(--color-cream)"
        />
      </svg>
      <div className={S.card}>
        <h2
          id="about-title"
          className={clsx(
            S.title,
            "relative mt-[2.3vw] pl-[var(--gutter)] font-bodoni text-[3.88vw] leading-[1.16] font-normal tracking-[-0.045em]",
          )}
        >
          {C.lines.map((line, index) => (
            <span key={index} className={S.row}>
              <span>{line} </span>
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
};
