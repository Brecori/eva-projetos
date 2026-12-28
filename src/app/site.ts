// Só o build público com domínio configurado deve entrar nos resultados de busca.
const production =
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
const domain = production && process.env.NEXT_PUBLIC_SITE_URL?.trim();
const deployment =
  (production && process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  process.env.VERCEL_URL;

export const siteUrl = new URL(
  domain ||
    (deployment
      ? `https://${deployment}`
      : `http://localhost:${process.env.PORT || 3000}`),
);

if (
  domain &&
  (siteUrl.protocol !== "https:" || siteUrl.href !== siteUrl.origin + "/")
) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL deve ser a origem HTTPS do site, sem caminho ou parâmetros.",
  );
}

export const indexable = Boolean(domain);
export const siteName = "EVA Projetos";
export const title = "EVA Projetos | Arquitetura e Engenharia Civil Online";
export const description =
  "Projetos de arquitetura e engenharia civil para construir, reformar ou regularizar seu imóvel. Peça um orçamento online com a EVA em todo o Brasil.";
export const shareImage = {
  url: new URL("/eva-projetos.jpg", siteUrl).href,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "EVA Projetos — Arquitetura e Engenharia. Atendimento online em todo o Brasil.",
};
