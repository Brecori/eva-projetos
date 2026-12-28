"use client";

import { Minus, Plus } from "lucide-react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { C } from "./const";
import S from "./styles.module.css";

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export const Faq = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        section.dataset.visible = "true";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    section.dataset.visible = "false";
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const total = C.items.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown") nextIndex = (index + 1) % total;
    else if (event.key === "ArrowUp") nextIndex = (index - 1 + total) % total;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = total - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    triggerRefs.current[nextIndex]?.focus();
  }

  return (
    <section
      id="faq"
      ref={sectionRef}
      data-cursor-theme="dark"
      aria-labelledby="faq-title"
      className={S.section}
    >
      <header className={S.header}>
        <p className={S.label}>{C.label}</p>
        <h2 id="faq-title" className={S.title}>
          {C.titleLeading} <em>{C.titleEmphasis}</em>
        </h2>
      </header>

      <div className={S.frame}>
        <div className={S.list}>
          {C.items.map((item, index) => {
            const isOpen = openIndex === index;
            const triggerId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className={S.item} data-open={isOpen}>
                <h3 className={S.heading}>
                  <button
                    ref={(element) => {
                      triggerRefs.current[index] = element;
                    }}
                    id={triggerId}
                    type="button"
                    className={S.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenIndex((prev) => (prev === index ? null : index))
                    }
                    onKeyDown={(event) => handleKeyDown(event, index)}
                  >
                    <span className={S.number} aria-hidden="true">
                      {formatIndex(index)}
                    </span>
                    <span className={S.question}>{item.question}</span>
                    <span className={S.icon} aria-hidden="true">
                      {isOpen ? (
                        <Minus strokeWidth={1.6} />
                      ) : (
                        <Plus strokeWidth={1.6} />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={S.answer}
                >
                  <div className={S.answerInner}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
