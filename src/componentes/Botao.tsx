import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-13 items-center rounded-full px-5 leading-none font-[650] no-underline transition-transform duration-200 ease-out hover:scale-104 active:scale-98 largo:px-6.5";

/** As cores vêm das variáveis --botao e --botao-texto de quem está em volta. */
export const estiloDoBotao = {
  cheio: `${base} bg-(--botao,var(--color-branco)) text-(--botao-texto,var(--color-preto))`,
  contorno: `${base} inset-ring-2 inset-ring-current`,
};

type Props = ComponentProps<"a"> & { contorno?: boolean };

export function Botao({ contorno = false, ...link }: Props) {
  return <a className={contorno ? estiloDoBotao.contorno : estiloDoBotao.cheio} {...link} />;
}
