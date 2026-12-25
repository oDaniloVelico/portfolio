import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { enderecoDoSite, perfil } from "@/conteudo/perfil";
import "./globals.css";

// Baixada durante o build e servida pelo próprio site. O eixo "wdth" é o que
// permite usar a letra larga e a estreita com um arquivo só.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--fonte-archivo" });

const nomeCompleto = `${perfil.nome} ${perfil.sobrenome}`;
const titulo = `${nomeCompleto}, ${perfil.cargo}`;

export const metadata: Metadata = {
  metadataBase: new URL(enderecoDoSite),
  title: { default: titulo, template: `%s | ${nomeCompleto}` },
  description: perfil.descricao,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: nomeCompleto, title: titulo, description: perfil.descricao, url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b0c0f" };

export default function LayoutRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
