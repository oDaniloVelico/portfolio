"use client";

import { useEffect, useState } from "react";

const itens = [
  { nome: "Projetos", secao: "projetos" },
  { nome: "Experiência", secao: "experiencia" },
  { nome: "Sobre", secao: "sobre" },
  { nome: "Contato", secao: "contato" },
];

/**
 * Cada parte da página diz a que item pertence com "data-secao". As de fundo
 * claro também levam "data-claro", e ali o menu inverte para continuar visível.
 */
export function Menu() {
  const [atual, setAtual] = useState({ secao: "projetos", claro: false });

  // A parte atual é a que cruza o meio da tela.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((entrada) => entrada.isIntersecting);
        if (!(visivel?.target instanceof HTMLElement)) return;
        const { secao = "", claro } = visivel.target.dataset;
        setAtual({ secao, claro: claro !== undefined });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-secao]").forEach((elemento) => observador.observe(elemento));
    return () => observador.disconnect();
  }, []);

  const cores = atual.claro
    ? { menu: "bg-preto text-white ring-white/30", atual: "bg-white text-preto", outro: "hover:bg-[#2b2d33]" }
    : { menu: "bg-white text-preto ring-black/10", atual: "bg-preto text-white", outro: "hover:bg-[#e8e8e6]" };

  return (
    <nav
      aria-label="Principal"
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-20 flex -translate-x-1/2 rounded-full p-1.25 shadow-[0_10px_30px_rgb(0_0_0/0.28)] ring-1 ${cores.menu}`}
    >
      {itens.map(({ nome, secao }) => (
        <a
          key={secao}
          href={`/#${secao}`}
          aria-current={secao === atual.secao ? "location" : undefined}
          className={`flex min-h-11 items-center rounded-full px-[clamp(0.75rem,3.4vw,1.25rem)] text-[clamp(0.875rem,0.8rem+0.3vw,1rem)] font-semibold transition-colors duration-200 focus-visible:-outline-offset-5 ${secao === atual.secao ? cores.atual : cores.outro}`}
        >
          {nome}
        </a>
      ))}
    </nav>
  );
}
