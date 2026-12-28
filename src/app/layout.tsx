import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { CustomCursor } from "@/components/atoms/custom-cursor";
import { SmoothScroll } from "@/components/atoms/smooth-scroll";
import {
  description,
  indexable,
  shareImage,
  siteName,
  siteUrl,
  title,
} from "./site";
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
  metadataBase: siteUrl,
  title,
  description,
  alternates: indexable ? { canonical: siteUrl } : undefined,
  robots: { index: indexable, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName,
    title,
    description,
    url: siteUrl,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

export const viewport: Viewport = { themeColor: "#071f39" };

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
