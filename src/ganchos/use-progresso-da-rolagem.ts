import { useEffect, useRef } from "react";

/** Prende um valor entre 0 e 1. */
export const limitar = (valor: number) => Math.min(1, Math.max(0, valor));

/** Quanto `valor` já andou de `inicio` até `fim`, de 0 a 1. */
export const fracao = (valor: number, inicio: number, fim: number) => limitar((valor - inicio) / (fim - inicio));

/** Começa e termina devagar. */
export const suave = (t: number) => t * t * (3 - 2 * t);

/**
 * Transforma a rolagem dentro de um elemento em um número de 0 a 1 e chama
 * `desenhar` com ele, no máximo uma vez por quadro da tela.
 *
 * `desenhar` escreve direto no elemento, sem passar por estado do React:
 * renderizar de novo a cada pixel rolado seria trabalho à toa.
 * Declare a função fora do componente, para ela não mudar a cada renderização.
 */
export function useProgressoDaRolagem<Elemento extends HTMLElement>(
  desenhar: (elemento: Elemento, progresso: number) => void,
) {
  const ref = useRef<Elemento>(null);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;

    let quadro = 0;
    const atualizar = () => {
      quadro = 0;
      const { top, height } = elemento.getBoundingClientRect();
      desenhar(elemento, limitar(-top / Math.max(1, height - window.innerHeight)));
    };
    const pedirQuadro = () => {
      quadro ||= requestAnimationFrame(atualizar);
    };

    pedirQuadro();
    window.addEventListener("scroll", pedirQuadro, { passive: true });
    window.addEventListener("resize", pedirQuadro);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", pedirQuadro);
      window.removeEventListener("resize", pedirQuadro);
    };
  }, [desenhar]);

  return ref;
}
