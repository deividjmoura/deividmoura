import type { Metadata, Viewport } from "next";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const metadataBase = siteUrl ? new URL(siteUrl) : undefined;

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: "Deivid Moura — Vibe Coder & Desenvolvedor Web",
  description:
    "Portfólio de Deivid Moura, Vibe Coder e desenvolvedor web. Projetos, cursos e formas de contato.",
  applicationName: "Deivid Moura Portfolio",
  authors: [{ name: "Deivid Moura" }],
  creator: "Deivid Moura",
  robots: { index: true, follow: true },
  keywords: [
    "Deivid Moura",
    "desenvolvedor web",
    "vibe coder",
    "freelancer",
    "React",
    "Next.js",
    "produtos digitais",
  ],
  openGraph: {
    title: "Deivid Moura — Vibe Coder e Desenvolvedor Web",
    description: "Projetos, cursos e contato de Deivid Moura.",
    type: "website",
    locale: "pt_BR",
    siteName: "Deivid Moura",
    ...(metadataBase
      ? {
          images: [
            {
              url: "/og-card.svg",
              width: 1200,
              height: 630,
              alt: "Deivid Moura — Vibe Coder & Desenvolvedor Web",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: metadataBase ? "summary_large_image" : "summary",
    title: "Deivid Moura — Vibe Coder & Desenvolvedor Web",
    description: "Projetos, cursos e contato de Deivid Moura.",
    ...(metadataBase ? { images: ["/og-card.svg"] } : {}),
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#111412",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
