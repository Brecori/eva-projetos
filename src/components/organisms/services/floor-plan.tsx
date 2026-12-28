import S from "./styles.module.css";

export const FloorPlan = () => (
  <svg
    className={S.plan}
    viewBox="0 0 1600 820"
    aria-hidden="true"
    fill="none"
    strokeLinecap="square"
  >
    <rect x="55" y="40" width="1490" height="716" fill="var(--color-cream)" />
    <g stroke="currentColor" strokeWidth="7">
      <path pathLength="1" d="M960 756H55V40H1545V756H1045" />
      <path
        pathLength="1"
        d="M425 40V294 M425 366V432 M425 504V756 M55 400H425
           M525 40V222H549 M617 222H915V178 M915 106V40 M750 40V222
           M920 333V320H525V532H920V519 M525 532V557 M525 629V756 M843 532V756"
      />
    </g>
    <image href="/services/interior.svg" width="1600" height="820" />
  </svg>
);
