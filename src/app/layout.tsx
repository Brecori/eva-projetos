import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { CustomCursor } from "@/components/atoms/custom-cursor";
import { SmoothScroll } from "@/components/atoms/smooth-scroll";
import "./globals.css";

const bodoni = Bodoni_Moda({
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EVA Projetos | Arquitetura e Engenharia",
  description:
    "Projetos de arquitetura e engenharia civil com atendimento online para todo o Brasil.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${bodoni.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full font-manrope">
        <SmoothScroll />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
