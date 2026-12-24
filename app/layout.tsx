import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karina França Psicóloga | Novo site em breve",
  description:
    "Estamos preparando o novo site da psicóloga Karina França. Em breve, ele estará pronto para receber você.",
  authors: [{ name: "Karina França" }],
  creator: "Karina França",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Karina França Psicóloga | Novo site em breve",
    description:
      "Estamos preparando o novo site da psicóloga Karina França. Em breve, ele estará pronto para receber você.",
    type: "website",
    locale: "pt_BR",
    siteName: "Karina França Psicóloga",
  },
  twitter: {
    card: "summary",
    title: "Karina França Psicóloga | Novo site em breve",
    description:
      "Estamos preparando o novo site da psicóloga Karina França. Em breve, ele estará pronto para receber você.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8ff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
