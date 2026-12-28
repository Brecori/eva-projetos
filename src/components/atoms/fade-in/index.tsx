import clsx from "clsx";
import type { FadeInProps } from "./props";
import S from "./styles.module.css";

export const FadeIn = ({
  as: Tag = "div",
  children,
  className,
  delayMs = 0,
  from = "left",
}: FadeInProps) => (
  <Tag
    className={clsx(S.fadeIn, from === "right" && S.fromRight, className)}
    style={{ animationDelay: `${delayMs}ms` }}
  >
    {children}
  </Tag>
);
