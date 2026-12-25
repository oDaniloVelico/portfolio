import { getImageProps } from "next/image";
import type { Tela } from "@/conteudo/casos";

type Props = {
  tela: Tela;
  sizes: string;
  /** Para a imagem que já aparece ao abrir a página. */
  prioridade?: boolean;
};

export function ImagemDaTela({ tela: { alt, celular, ...computador }, sizes, prioridade = false }: Props) {
  const comum = {
    alt,
    sizes,
    loading: prioridade ? "eager" : "lazy",
    fetchPriority: prioridade ? "high" : "auto",
  } as const;
  const { props: larga } = getImageProps({ ...comum, ...computador });
  const { props: padrao } = getImageProps({ ...comum, ...(celular ?? computador) });

  return (
    <picture>
      {celular && (
        <source
          media="(min-width: 56.25rem)"
          srcSet={larga.srcSet}
          sizes={sizes}
          width={larga.width}
          height={larga.height}
        />
      )}
      <img {...padrao} alt={alt} />
    </picture>
  );
}
