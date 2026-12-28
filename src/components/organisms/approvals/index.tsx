"use client";

import { useEffect, useRef } from "react";
import { FadeIn } from "@/components/atoms/fade-in";
import S from "./styles.module.css";

const metrics = [
  { value: 15, suffix: "+", label: "projetos aprovados" },
  { value: 5, suffix: "", label: "municípios com aprovações" },
];

export const Approvals = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const numbers = section.querySelectorAll("[data-count]");
    let frame = 0;
    section.dataset.visible = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        section.dataset.visible = "true";
        const start = performance.now();
        function count(now: number) {
          let finished = true;
          numbers.forEach((number, index) => {
            const elapsed = now - start - 280 - index * 180;
            const progress = motion.matches
              ? 1
              : Math.min(1, Math.max(0, elapsed / 1200));
            const value = Math.round(
              metrics[index].value * (1 - (1 - progress) ** 3),
            );
            if (number.textContent !== String(value))
              number.textContent = String(value);
            if (progress < 1) finished = false;
          });
          if (!finished) frame = requestAnimationFrame(count);
        }
        count(start);
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="approvals"
      data-cursor-theme="dark"
      ref={ref}
      className={S.strip}
      aria-label="Aprovações em prefeituras"
    >
      <FadeIn as="h2" className={S.label} delayMs={100}>
        Aprovações em prefeituras
      </FadeIn>
      <ul>
        {metrics.map(({ value, suffix, label }) => (
          <li key={label}>
            <span className="sr-only">
              {suffix ? "Mais de " : ""}
              {value}{" "}
            </span>
            <span className={S.number} aria-hidden="true">
              <span data-count>{value}</span>
              {suffix}
            </span>
            <span className={S.caption}>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
