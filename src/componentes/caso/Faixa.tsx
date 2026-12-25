import type { ComponentProps, CSSProperties } from "react";
import estilos from "./caso.module.css";

export type Cores = { fundo: string; texto: string; claro?: boolean };

export const preto: Cores = { fundo: "var(--color-preto)", texto: "var(--color-branco)" };
export const branco: Cores = { fundo: "var(--color-branco)", texto: "var(--color-preto)", claro: true };

/** Uma faixa de lado a lado, com as próprias cores. */
export function Faixa({ cores, className = "", ...resto }: ComponentProps<"div"> & { cores: Cores }) {
  return (
    <div
      {...resto}
      data-secao="projetos"
      data-claro={cores.claro ? "" : undefined}
      className={`${estilos.faixa} ${className}`}
      style={{ "--fundo": cores.fundo, "--texto": cores.texto } as CSSProperties}
    />
  );
}
