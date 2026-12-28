"use client";

import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HamburguerIcon } from "@/components/atoms/hamburguer-icon";
import { Menu } from "@/components/organisms/menu";
import S from "./styles.module.css";

export const Navbar = () => {
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const darkSections = Array.from(
      document.querySelectorAll("#approvals, #online-service, #faq"),
    );
    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      setCompact(window.scrollY > 40);
      setDark(
        darkSections.some((section) => {
          const { top, bottom } = section.getBoundingClientRect();
          return top <= 36 && bottom > 36;
        }),
      );
    };
    const schedule = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function toggleMenu() {
    // Preserve the gutter only when the browser already reserves it.
    if (!open && window.innerWidth > document.documentElement.clientWidth) {
      document.documentElement.style.scrollbarGutter = "stable";
    }
    setOpen(!open);
  }

  useEffect(() => {
    if (!open) return;
    return () => {
      document.documentElement.style.removeProperty("scrollbar-gutter");
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    nav.current?.querySelector("button")?.focus({ preventScroll: true });
  }

  return (
    <nav
      aria-label="Principal"
      ref={nav}
      className={clsx(
        S.nav,
        compact && S.compact,
        dark && S.dark,
        open && S.open,
      )}
      data-menu-open={open}
      data-cursor-theme={dark || open ? "dark" : "light"}
      onKeyDown={(event) => {
        if (!open) return;
        if (event.key === "Escape") closeMenu();
        if (event.key !== "Tab") return;
        const items =
          event.currentTarget.querySelectorAll<HTMLElement>("button,a");
        const first = items[0],
          last = items[items.length - 1];
        if (event.shiftKey ? event.target === first : event.target === last) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }}
    >
      <div className={S.bar}>
        <HamburguerIcon isOpen={open} onClick={toggleMenu} />
        <a
          href="#"
          aria-label="EVA Projetos — Início"
          className={S.logo}
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo-eva.png"
            alt=""
            width={278}
            height={347}
            sizes="64px"
            loading="eager"
          />
        </a>
        <a
          href="#contact"
          aria-label="Pedir orçamento"
          className={S.cta}
          onClick={() => setOpen(false)}
        >
          <span className={S.ctaFull}>Pedir orçamento</span>
          <span className={S.ctaShort} aria-hidden="true">
            Orçamento
          </span>
          <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
        </a>
      </div>
      <Menu isOpen={open} closeMenu={closeMenu} />
    </nav>
  );
};
