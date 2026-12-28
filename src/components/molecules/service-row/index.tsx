"use client";

import { useState } from "react";
import type { ServiceRowProps } from "./props";
import S from "./styles.module.css";

export const ServiceRow = ({ id, number, title, details }: ServiceRowProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `service-${id}-panel`;

  return (
    <li className={S.row}>
      <span className={S.number} aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      <h3>
        <span className="max-mobile:hidden">{title}</span>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen(!isOpen)}
          className="hidden w-full items-center justify-between text-left max-mobile:flex"
        >
          {title}
          <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
        </button>
      </h3>
      <div id={panelId} className={S.panel} data-open={isOpen}>
        <ul>
          {details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
      </div>
    </li>
  );
};
