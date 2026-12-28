import { architects, contacts } from "@/components/organisms/contact/const";
import { C as FAQ } from "@/components/organisms/faq/const";
import { C } from "@/components/organisms/services/const";
import { PROJECTS } from "@/constants/projects";
import { description, siteName, siteUrl } from "../site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${siteName}`,
    "",
    `> ${description}`,
    "",
    "## Serviços",
    "",
    ...C.services.map(
      ({ title, details }) =>
        `- [${title}](${siteUrl}#services): ${details.join(" ")}`,
    ),
    "",
    "## Portfólio",
    "",
    `- [Projetos da EVA](${siteUrl}#projects): ${PROJECTS.map(({ title }) => title).join(", ")}.`,
    `- [Etapas do projeto](${siteUrl}#process)`,
    "",
    "## Dúvidas frequentes",
    "",
    ...FAQ.items.map(
      ({ question, answer }) => `- **${question}** ${answer}`,
    ),
    "",
    "## Contato",
    "",
    ...architects.map(({ name, href }) => `- [WhatsApp de ${name}](${href})`),
    ...contacts.map(
      ({ label, value, href }) => `- [${label} · ${value}](${href})`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
