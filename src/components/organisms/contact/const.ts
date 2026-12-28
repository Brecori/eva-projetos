export const architects = [
  {
    name: "Gabriela Campoy",
    firstName: "Gabriela",
    portrait: "/contact/gabriela-placeholder.jpg",
    href: "https://wa.me/5511966443892",
  },
  {
    name: "Tainá Nakao",
    firstName: "Tainá",
    portrait: "/contact/taina-placeholder.jpg",
    href: "https://wa.me/5512992060030",
  },
];

export function buildWhatsAppHref(
  baseHref: string,
  firstName: string,
  interest?: string | null,
) {
  const message = interest
    ? `Olá, ${firstName}! Conheci a EVA Projetos pelo site e tenho interesse em ${interest}. Gostaria de conversar sobre um orçamento.`
    : `Olá, ${firstName}! Conheci a EVA Projetos pelo site e gostaria de conversar sobre um orçamento.`;

  return `${baseHref}?text=${encodeURIComponent(message)}`;
}

export const contacts = [
  {
    label: "E-mail",
    value: "contato.evaprojetos@gmail.com",
    href: "mailto:contato.evaprojetos@gmail.com",
  },
  {
    label: "Instagram",
    value: "@eva.projetos",
    href: "https://www.instagram.com/eva.projetos/",
  },
];
