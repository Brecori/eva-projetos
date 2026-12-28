import type { ReactNode } from "react";

export type FadeInProps = {
  as?: "div" | "p" | "h1" | "h2";
  children: ReactNode;
  className?: string;
  delayMs?: number;
  from?: "left" | "right";
};
