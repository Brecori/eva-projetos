export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const C: {
  label: string;
  titleLeading: string;
  titleEmphasis: string;
  items: FaqItem[];
} = {
  label: "Dúvidas frequentes",
  titleLeading: "Perguntas",
  titleEmphasis: "frequentes",
  items: [
    {
      id: "projeto-online",
      question: "Como funciona o projeto online e o levantamento de medidas?",
      answer:
        "Orientamos você de forma simples para enviar fotos, vídeos e medidas do espaço — ou trabalhamos a partir da planta da construtora. Todas as reuniões de alinhamento e apresentação acontecem por videochamada.",
    },
    {
      id: "aprovacao-prefeitura",
      question: "Vocês aprovam projetos em prefeituras de qualquer cidade?",
      answer:
        "Sim. Analisamos a legislação urbanística e o código de obras do seu município para preparar as pranchas conforme as exigências locais de prefeitura e condomínio.",
    },
    {
      id: "entrega-final",
      question: "O que está incluso na entrega final?",
      answer:
        "Os arquivos seguem o escopo definido na proposta: plantas executivas, cortes, detalhamentos, imagens renderizadas, projetos complementares e pranchas legais prontas para protocolo.",
    },
    {
      id: "orcamento",
      question: "Quais informações preciso enviar para pedir um orçamento?",
      answer:
        "Basta informar o que deseja fazer (construir, reformar ou regularizar), a cidade do imóvel e a área aproximada. Se tiver planta ou fotos, isso agiliza ainda mais a proposta.",
    },
    {
      id: "tipos-de-projeto",
      question: "Vocês atendem construções novas, reformas e regularizações?",
      answer:
        "Sim. Atuamos em projetos do zero, reformas e layouts de interiores, além de regularizações, desmembramentos e levantamentos As Built de imóveis já construídos.",
    },
  ],
};
