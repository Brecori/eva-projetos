import type { HamburguerIconProps } from "./props";
import S from "./styles.module.css";
import { C } from "./const";

export const HamburguerIcon = ({ isOpen, onClick }: HamburguerIconProps) => (
  <button
    type="button"
    className={S.toggle}
    aria-expanded={isOpen}
    aria-controls="eva-menu"
    aria-label={isOpen ? C.aria.close : C.aria.open}
    onClick={onClick}
  >
    <span className={S.icon} aria-hidden="true" />
    {isOpen ? "Fechar" : "Menu"}
  </button>
);
