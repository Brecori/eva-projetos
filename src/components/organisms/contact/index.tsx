"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { architects, buildWhatsAppHref, contacts } from "./const";
import S from "./styles.module.css";

export const Contact = () => {
  const footer = useRef<HTMLElement>(null);
  const [interest, setInterest] = useState<string | null>(null);

  useEffect(() => {
    const onInterest = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (typeof detail === "string" && detail.trim()) {
        setInterest(detail.trim());
      }
    };
    window.addEventListener("eva:interest", onInterest);
    return () => window.removeEventListener("eva:interest", onInterest);
  }, []);

  useEffect(() => {
    const element = footer.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      element.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.visible = "true";
      observer.disconnect();
    });
    element.dataset.visible = "false";
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <footer id="contact" ref={footer} className={S.contact}>
      <section className={S.content} aria-labelledby="contact-title">
        <div>
          <p className={S.label}>Contato</p>
          <h2 id="contact-title">
            Vamos{" "}
            <br />
            conversar?
          </h2>
          <p className={S.description}>
            Fale diretamente com uma das arquitetas da EVA — ambas atendem
            qualquer tipo de projeto. Conte o que deseja fazer e a cidade do
            imóvel para agilizarmos seu orçamento.
          </p>
        </div>
        <address>
          <div className={S.people}>
            {architects.map(({ name, firstName, portrait, href }) => (
              <a
                key={href}
                href={buildWhatsAppHref(href, firstName, interest)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={S.portrait}>
                  <Image
                    src={portrait}
                    alt=""
                    width={320}
                    height={400}
                    sizes="(max-width: 600px) 46vw, 24vw"
                  />
                </span>
                <span className={S.name}>{name}</span>
                Arquiteta
                <span className={S.whatsapp}>
                  WhatsApp <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
                  <span className="sr-only"> (abre em nova aba)</span>
                </span>
              </a>
            ))}
          </div>
          <div className={S.links}>
            {contacts.map(({ label, value, href }) => {
              const external = href.startsWith("https:");
              return (
                <a
                  key={href}
                  href={href}
                  aria-label={
                    external
                      ? `${label} ${value} (abre em nova aba)`
                      : `${label} ${value}`
                  }
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  {value}
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
                </a>
              );
            })}
          </div>
        </address>
      </section>
      <div className={S.credits} data-cursor-theme="dark">
        <span>
          <Image
            src="/logo-eva.png"
            alt=""
            width={278}
            height={347}
            sizes="48px"
          />
          Copyright © 2026 EVA Projetos. Todos os direitos reservados.
        </span>
        <span>Desenvolvido por Breno Tosi</span>
      </div>
    </footer>
  );
};
