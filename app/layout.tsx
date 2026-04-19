import type { Metadata } from "next";
import { Nunito, Nunito_Sans } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Entrenemos — Moverte cuenta. Aunque sea poco.",
  description:
    "La app de movimiento para gente que nunca se sintió de gimnasio. Trayectos guiados de 10 a 20 minutos, sin culpa, sin rachas que se rompen.",
  metadataBase: new URL("https://entrenemos.app"),
  openGraph: {
    title: "Entrenemos",
    description:
      "Moverte cuenta. Aunque sea poco. El fitness que no te pide ser otra persona.",
    type: "website",
    locale: "es_ES",
  },
  icons: {
    icon: "/logo-mark.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${nunito.variable} ${nunitoSans.variable}`}>
      <body className="bg-crema text-tinta">{children}</body>
    </html>
  );
}
