import type { Project, ProjectImage } from "./type";

// Portfólio da EVA, páginas 5–12: https://www.canva.com/design/DAG3NY8U-Gw/hYjzEQKphUol4vWhn5rS3g/view
const image = (file: string, alt: string): ProjectImage => ({
  src: `/projects/eva/${file}.webp`,
  alt,
});

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Projeto Júlia",
    description:
      "O layout do apartamento aproveita os móveis que os moradores já tinham. A distribuição dos ambientes combina conforto e praticidade, do quarto ao espaço de trabalho integrado à sala.",
    images: [
      image(
        "julia-jantar",
        "Canto de jantar com banco, mesa redonda e parede terracota",
      ),
      image("julia-estar", "Sala de estar com bancada de trabalho e espelho"),
      image("julia-quarto", "Quarto com cabeceira terracota e armários claros"),
    ],
  },
  {
    id: 2,
    title: "Projeto Marco",
    description:
      "A edícula reúne um quarto de hóspedes, uma sala de jogos e uma área de piscina. As aberturas voltadas para o pátio integram os espaços de lazer e descanso.",
    images: [
      image("marco-piscina", "Edícula com piscina, espreguiçadeiras e jardim"),
      image("marco", "Vista frontal da edícula a partir da piscina"),
    ],
  },
  {
    id: 3,
    title: "Centro de Bem-Estar Animal",
    description:
      "O centro foi projetado para atender animais domésticos de pequeno porte. A escolha das cores e dos elementos arquitetônicos busca criar um ambiente acolhedor.",
    images: [
      image(
        "bem-estar-animal",
        "Vista aérea do centro e de suas áreas externas",
      ),
    ],
  },
  {
    id: 4,
    title: "Projetos Legais",
    description:
      "Elaboramos os desenhos para aprovação em prefeituras e condomínios conforme as exigências de cada um. As pranchas mostram plantas e intervenções propostas, sem identificar os proprietários.",
    images: [
      image("legal-plantas", "Plantas dos pavimentos e da cobertura"),
      image(
        "legal-reforma",
        "Planta da reforma com indicação das intervenções",
      ),
      image("legal-cobertura", "Planta e cobertura em projeto simplificado"),
    ],
  },
  {
    id: 5,
    title: "Projetos Executivos",
    description:
      "Plantas, cortes, medidas e detalhes construtivos orientam a equipe durante a execução da obra.",
    images: [
      image("executivo-edicula", "Planta cotada e perspectiva da edícula"),
      image("executivo-cortes", "Detalhamento executivo com planta e cortes"),
    ],
  },
  {
    id: 6,
    title: "As Built",
    description:
      "Atualizamos a documentação técnica para registrar as mudanças feitas ao longo da obra e representar o que foi construído.",
    images: [image("as-built", "Plantas e vistas atualizadas após a execução")],
  },
  {
    id: 7,
    title: "Projeto Hidrossanitário",
    description:
      "A modelagem em BIM permite visualizar em três dimensões as redes de água fria e esgoto sanitário e ajustar o percurso das tubulações.",
    images: [
      image(
        "hidrossanitario",
        "Modelo tridimensional das redes de água fria e esgoto",
      ),
    ],
  },
  {
    id: 8,
    title: "Projeto Elétrico",
    description:
      "O projeto reúne o dimensionamento técnico e a documentação executiva das instalações elétricas.",
    images: [
      image(
        "eletrico",
        "Plantas com pontos elétricos e traçados dos circuitos",
      ),
    ],
  },
];
