import clsx from "clsx";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { C } from "./const";
import S from "./styles.module.css";

const PATH_E = "M40 5H333V81H132V151H307V224H132V299H333V375H40Z";
const PATH_V = "M344 5H444L522 261L605 5H702L574 375H470Z";
const PATH_A =
  "M598 375L730 5H828L965 375H866L842 305H718L696 375ZM741 233H819L780 110Z";

export const Header = () => (
  <header
    className={clsx(
      S.header,
      "relative flex min-h-svh flex-col justify-center gap-[1.78vw] bg-cream pt-[max(8.3vw,96px)] pb-[2.8vw] text-dark-blue",
      "max-desktop1024:min-h-0 max-desktop1024:gap-[5vw] max-desktop1024:pt-[max(15vw,112px)] max-desktop1024:pb-[8vw]",
      "max-mobile:gap-[8vw] max-mobile:pt-[128px] max-mobile:pb-[14vw]",
    )}
  >
    <h1>
      <span className="sr-only">{C.title}</span>
      <span
        aria-hidden="true"
        className={clsx(
          S.wordmark,
          "relative mx-auto block aspect-[1000/380] w-[94.74%] overflow-hidden max-mobile:w-full",
        )}
      >
        <Image
          src="/header/fachada.webp"
          alt=""
          fill
          preload
          sizes="(max-width: 600px) 100vw, 95vw"
          className="object-cover"
        />
        <svg
          viewBox="0 0 1000 380"
          preserveAspectRatio="none"
          className={S.stencil}
        >
          <defs>
            <clipPath id="eva-zone-e">
              <path d="M-4 -4H338V384H-4Z" />
            </clipPath>
            <clipPath id="eva-zone-v">
              <path d="M338 -4H719L583 384H338Z" />
            </clipPath>
            <clipPath id="eva-zone-a">
              <path d="M719 -4H1004V384H583Z" />
            </clipPath>
          </defs>
          <g className={S.curtains} fill="var(--color-cream)">
            <g clipPath="url(#eva-zone-e)">
              <rect x="-4" y="-4" width="346" height="392" />
            </g>
            <g clipPath="url(#eva-zone-v)">
              <rect x="334" y="-4" width="389" height="392" />
            </g>
            <g clipPath="url(#eva-zone-a)">
              <rect x="579" y="-4" width="429" height="392" />
            </g>
          </g>
          <path
            fill="var(--color-cream)"
            fillRule="evenodd"
            d={`M-4 -4H1004V384H-4Z ${PATH_E} ${PATH_V} ${PATH_A}`}
          />
        </svg>
      </span>
    </h1>
    <p
      className={clsx(
        S.description,
        "flex items-center gap-[1.65vw] pl-[var(--gutter)] font-bodoni text-[3.35vw] leading-[1.18] font-normal tracking-[-0.02em]",
        "max-desktop1024:text-[4.8vw] max-mobile:text-[5.95vw]",
      )}
    >
      <span className={S.descriptionLine} aria-hidden="true" />
      <span className={S.descriptionMask}>
        <span className={S.descriptionText}>{C.description}</span>
      </span>
    </p>
    <a href="#about" className={S.scrollCue}>
      <ArrowDown aria-hidden="true" strokeWidth={1.6} />
      <span>{C.scrollCue}</span>
    </a>
  </header>
);
