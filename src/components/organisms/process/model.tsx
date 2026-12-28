import type { CSSProperties } from "react";
import { steps } from "./const";
import S from "./styles.module.css";

export const Model = ({ active }: { active: number }) => (
  <svg
    className={S.model}
    viewBox="0 0 540 490"
    fill="none"
    stroke="currentColor"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      opacity=".33"
      strokeDasharray="4 5"
      d="M37 132V363M344 33V265M502 114V344M195 210V444M7 120L371 300M13 352L225 456M319 22L533 128M16 140L369 24M164 454L530 334"
    />
    {steps.map(({ path, title }, i) => (
      <g
        key={title}
        className={i === active ? S.current : undefined}
        style={{ "--layer": i, "--fallback": active } as CSSProperties}
      >
        <path opacity=".17" d={path} />
        <path className={S.drawing} pathLength="1" d={path} />
      </g>
    ))}
  </svg>
);
