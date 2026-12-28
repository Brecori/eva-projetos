export type ServicePin = {
  x: number;
  y: number;
};

export type ServiceItem = {
  id: string;
  title: string;
  details: string[];
  pin: ServicePin;
};

export const SERVICES_ZOOM = 2.3;

export const C: {
  subtitle: string;
  emphasis: string;
  touchHint: string;
  resetLabel: string;
  resetAriaLabel: string;
  services: ServiceItem[];
} = {
  subtitle: "Nossas Áreas",
  emphasis: "de Atuação",
  touchHint: "Toque em um ponto da planta ou em um serviço",
  resetLabel: "Visão geral",
  resetAriaLabel: "Voltar à planta completa",
  services: [
    {
      id: "layout",
      title: "Projetos de Layout",
      details: [
        "Máximo aproveitamento de espaço;",
        "Integração com móveis existentes.",
      ],
      pin: { x: 15.3125, y: 27.439024 },
    },
    {
      id: "architectural",
      title: "Projetos Arquitetônicos",
      details: [
        "Para construções novas e reformas;",
        "Executivo detalhado com imagens renderizadas.",
      ],
      pin: { x: 44.8125, y: 51.219512 },
    },
    {
      id: "complementary",
      title: "Projetos Complementares",
      details: [
        "Projeto hidrossanitário e Projeto elétrico;",
        "Quantitativo de materiais.",
      ],
      pin: { x: 51.5625, y: 16.585366 },
    },
    {
      id: "legal",
      title: "Projetos Legais",
      details: [
        "Aprovação de projetos nas prefeituras;",
        "Desmembramento e regularização;",
        "+ de 15 projetos aprovados em 5 municípios.",
      ],
      pin: { x: 62.5, y: 84.756098 },
    },
    {
      id: "as-built",
      title: "As Built",
      details: [
        "Levantamento conforme executado;",
        "Atualização das plantas técnicas.",
      ],
      pin: { x: 84.375, y: 59.756098 },
    },
  ],
};
