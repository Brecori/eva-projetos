import { architects, contacts } from "@/components/organisms/contact/const";
import { C as FAQ } from "@/components/organisms/faq/const";
import { C } from "@/components/organisms/services/const";
import { description, shareImage, siteName, siteUrl } from "./site";

const organizationId = new URL("#empresa", siteUrl).href;
const brazil = { "@type": "Country", name: "Brasil" };

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: siteName,
      url: siteUrl.href,
      inLanguage: "pt-BR",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteName,
      url: siteUrl.href,
      logo: new URL("/icon.png", siteUrl).href,
      image: shareImage.url,
      description,
      areaServed: brazil,
      email: contacts.find(({ label }) => label === "E-mail")?.value,
      sameAs: contacts
        .filter(({ label }) => label === "Instagram")
        .map(({ href }) => href),
      member: architects.map(({ name, href }) => ({
        "@type": "Person",
        name,
        jobTitle: "Arquiteta",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Orçamentos via WhatsApp",
          url: href,
          availableLanguage: "pt-BR",
        },
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços de arquitetura e engenharia civil",
        itemListElement: C.services.map(({ title, details }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: title,
            description: details.join(" "),
            areaServed: brazil,
            provider: { "@id": organizationId },
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.items.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};
