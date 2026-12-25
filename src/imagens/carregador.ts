/**
 * Monta o endereço da imagem no tamanho que o navegador pediu, sem passar do
 * maior que existe. Exemplo: "celular-ate-720.webp" vira "celular-360.webp"
 * para a largura 360, e "celular-720.webp" para 720 ou mais.
 */
export default function carregador({ src, width }: { src: string; width: number }) {
  return src.replace(/-ate-(\d+)\.webp$/, (_, maior) => `-${Math.min(width, Number(maior))}.webp`);
}
