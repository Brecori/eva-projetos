import { C } from "./const";

// Mesma altura das letras da abertura, com hastes mais leves (78 unidades).
const O =
  "M183 0C74 0 0 75 0 190S74 380 183 380 366 305 366 190 292 0 183 0ZM183 67C249 67 286 113 286 190S249 313 183 313 80 267 80 190 117 67 183 67Z";
const S =
  "M309 115H232C229 80 202 61 155 61C115 61 89 78 89 105C89 130 109 141 160 152L202 161C280 178 317 204 317 264C317 334 257 380 159 380C61 380 2 335 0 252H78C81 296 111 318 162 318C208 318 236 300 236 270C236 243 214 232 162 221L120 212C44 196 9 168 9 111C9 45 67 0 157 0C249 0 305 42 309 115Z";

export const ProjectTitle = () => (
  <h2 id="projects-title">
    <span className="sr-only">
      {C.titleLeading} {C.titleEmphasis}
    </span>
    <svg
      aria-hidden="true"
      viewBox="0 0 2725 800"
      fill="currentColor"
      fillRule="evenodd"
    >
      <g>
        <path d="M0 375V5H80L268 256V5H344V375H265L76 124V375Z" />
        <path transform="translate(368)" d={O} />
        <path transform="translate(754)" d={S} />
        <path transform="translate(1093)" d={S} />
        <path transform="translate(1430)" d={O} />
        <path transform="translate(1816)" d={S} />
      </g>
      <g transform="translate(0 420)">
        <path d="M0 375V5H169C259 5 312 50 312 132S259 260 169 260H78V375ZM78 70V195H161C208 195 232 174 232 132S208 70 161 70Z" />
        <path
          transform="translate(334)"
          d="M0 375V5H172C260 5 313 50 313 128C313 182 282 222 233 238L326 375H237L153 242H78V375ZM78 70V178H164C209 178 233 160 233 125S209 70 164 70Z"
        />
        <path transform="translate(675)" d={O} />
        <path
          transform="translate(1055)"
          d="M212 5H290V242C290 334 237 380 143 380C51 380 0 332 0 248V226H76V246C76 291 99 314 143 314C189 314 212 291 212 243Z"
        />
        <path
          transform="translate(1335)"
          d="M40 5H333V70H118V157H307V219H118V310H333V375H40Z"
        />
        <path transform="translate(1688)" d="M0 5H324V70H201V375H123V70H0Z" />
        <path transform="translate(2022)" d={O} />
        <path transform="translate(2408)" d={S} />
      </g>
    </svg>
  </h2>
);
