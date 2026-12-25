"use client";

import type { FocusEvent, ReactNode } from "react";
import { fracao, suave, useProgressoDaRolagem } from "@/ganchos/use-progresso-da-rolagem";
import estilos from "./mais-projetos.module.css";

const faixaHorizontal = "(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)";

function desenharFaixa(faixa: HTMLDivElement, progresso: number) {
  if (!matchMedia(faixaHorizontal).matches) return;

  const trilho = faixa.firstElementChild?.firstElementChild as HTMLElement;
  const tela = window.innerWidth;
  const andou = progresso * (trilho.scrollWidth - tela);
  trilho.style.setProperty("--andou", String(progresso));

  trilho.querySelectorAll<HTMLElement>("[data-quadro]").forEach((quadro) => {
    const esquerda = quadro.offsetLeft - andou;
    const travessia = fracao(esquerda, tela, -quadro.offsetWidth);
    // As páginas ficam no topo até o quadro chegar ao centro, e só então rolam.
    quadro.style.setProperty("--rolagem", String(suave(fracao(travessia, 0.48, 1))));
  });
}

/** Quem navega por Tab precisa ver o quadro que recebeu o foco. */
function mostrarFoco({ currentTarget: faixa, target }: FocusEvent<HTMLDivElement>) {
  const quadro = target.closest<HTMLElement>("[data-quadro]");
  if (!quadro || !matchMedia(faixaHorizontal).matches) return;
  const inicio = faixa.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: inicio + quadro.offsetLeft - (window.innerWidth - quadro.offsetWidth) / 2 });
}

export function FaixaAnimada({ children }: { children: ReactNode }) {
  const ref = useProgressoDaRolagem<HTMLDivElement>(desenharFaixa);

  return (
    <div ref={ref} className="h-full" onFocus={mostrarFoco}>
      <div className={estilos.preso}>
        <div className={estilos.trilho}>{children}</div>
      </div>
    </div>
  );
}
