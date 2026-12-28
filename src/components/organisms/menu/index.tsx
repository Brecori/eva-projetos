import { ArrowUpRight } from "lucide-react";
import { links } from "./const";
import type { MenuProps } from "./props";
import S from "./styles.module.css";

export const Menu = ({ isOpen, closeMenu }: MenuProps) => (
  <div
    className={S.overlay}
    id="eva-menu"
    inert={!isOpen}
    data-open={isOpen}
    onClick={closeMenu}
  >
    <div className={S.panel} onClick={(event) => event.stopPropagation()}>
      <ul>
        {links.map(({ label, href }, index) => (
          <li
            key={href}
            style={{
              transitionDelay: isOpen ? `${170 + index * 48}ms` : "0ms",
            }}
          >
            <a href={href} onClick={closeMenu}>
              <span aria-hidden="true">0{index + 1}</span>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className={S.meta}>
        <p>Atendimento online em todo o Brasil</p>
        <a
          href="https://www.instagram.com/eva.projetos/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          @eva.projetos <ArrowUpRight aria-hidden="true" />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </div>
  </div>
);
