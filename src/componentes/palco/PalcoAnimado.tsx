"use client";

import { useEffect, type FocusEvent, type ReactNode } from "react";
import { fracao, suave, useProgressoDaRolagem } from "@/ganchos/use-progresso-da-rolagem";
import estilos from "./palco.module.css";

function desenharPalco(palco: HTMLDivElement, progresso: number) {
  // Primeiro quarto da rolagem: a câmera se aproxima. O resto: a página rola.
  const zoom = suave(fracao(progresso, 0, 0.27));
  const leitura = fracao(progresso, 0.31, 0.97);

  // Multiplicar, em vez de somar, faz a aproximação parecer ter velocidade constante.
  const escalaInicial = Number(getComputedStyle(palco).getPropertyValue("--escala-inicial"));
  const escala = escalaInicial ** (1 - zoom);

  palco.style.setProperty("--zoom", String(zoom));
  palco.style.setProperty("--escala", String(escala));
  palco.style.setProperty("--leitura", String(leitura));
  palco.dataset.cena = zoom > 0.62 ? "projeto" : zoom > 0.22 ? "aproximando" : "abertura";

  const passos = palco.querySelectorAll("[data-passo]");
  const atual = Math.min(passos.length - 1, Math.floor(fracao(leitura, 0.1, 1) * (passos.length - 1)) + Number(leitura >= 0.1));
  passos.forEach((passo, indice) => passo.toggleAttribute("data-atual", indice === atual));
}

/** Quem navega por Tab precisa ver o que recebeu o foco: leva a rolagem até lá. */
function mostrarFoco({ currentTarget: palco, target }: FocusEvent<HTMLDivElement>) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const noProjeto = target.closest("[data-projeto]") !== null;
  if (noProjeto && palco.dataset.cena !== "projeto") document.getElementById("projetos")?.scrollIntoView();
  if (!noProjeto && palco.dataset.cena !== "abertura") palco.scrollIntoView();
}

export function PalcoAnimado({ children }: { children: ReactNode }) {
  const ref = useProgressoDaRolagem<HTMLDivElement>(desenharPalco);

  // A parede acompanha o mouse com atraso, só na abertura.
  useEffect(() => {
    const palco = ref.current;
    if (!palco) return;

    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
    let quadro = 0;
    let giro = 0;
    let mira = 0;

    const girar = () => {
      giro += (mira - giro) * 0.07;
      palco.style.setProperty("--giro", giro.toFixed(3));
      quadro = Math.abs(mira - giro) > 0.01 ? requestAnimationFrame(girar) : 0;
    };
    const aoMover = (evento: PointerEvent) => {
      if (evento.pointerType !== "mouse" || semMovimento.matches || palco.dataset.cena === "projeto") return;
      mira = (evento.clientX / window.innerWidth - 0.5) * 9;
      quadro ||= requestAnimationFrame(girar);
    };

    palco.addEventListener("pointermove", aoMover);
    return () => {
      cancelAnimationFrame(quadro);
      palco.removeEventListener("pointermove", aoMover);
    };
  }, [ref]);

  return (
    <div ref={ref} id="palco" data-secao="projetos" className={estilos.palco} data-cena="abertura" onFocus={mostrarFoco}>
      {children}
    </div>
  );
}
