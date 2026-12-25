import { Fragment } from "react";
import type { Decisao } from "@/conteudo/casos";
import estilos from "./caso.module.css";
import { ImagemDaTela } from "./ImagemDaTela";

/** Quanto cada imagem ocupa da tela, para o navegador baixar o tamanho certo. */
const tamanhos: Record<Decisao["formato"], string> = {
  paginas: "(min-width: 56.25rem) 31vw, 46vw",
  celulares: "(min-width: 56.25rem) 21vw, min(74vw, 340px)",
  larga: "92vw",
  "ao-lado": "(min-width: 56.25rem) 56vw, 92vw",
};

/** O endereço pode quebrar depois de cada barra, para caber no celular. */
function Endereco({ children }: { children: string }) {
  return (
    <a href={`https://${children}`} className={estilos.endereco}>
      {children.split("/").map((parte, indice) => (
        <Fragment key={parte}>
          {indice > 0 && (
            <>
              /<wbr />
            </>
          )}
          {parte}
        </Fragment>
      ))}
    </a>
  );
}

export function BlocoDaDecisao({ decisao }: { decisao: Decisao }) {
  const { titulo, texto, etapas, endereco, formato, telas } = decisao;

  return (
    <article className={estilos.decisao} data-formato={formato}>
      <div className={estilos.explicacao}>
        <h3 className="text-[clamp(2.125rem,4.4vw,5rem)] leading-[0.98] font-[760] tracking-[-0.035em] text-balance">
          {titulo}
        </h3>
        <div className="texto-grande max-w-[42ch]">
          <p>{texto}</p>
          {etapas && (
            <ol className="mt-6 list-decimal space-y-3 pl-[1.3em] marker:font-[760]">
              {etapas.map((etapa) => (
                <li key={etapa} className="pl-1.5">
                  {etapa}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
      {endereco && <Endereco>{endereco}</Endereco>}
      <div className={estilos.telas}>
        {telas.map((tela) => (
          <div key={tela.src}>
            <ImagemDaTela tela={tela} sizes={tamanhos[formato]} />
          </div>
        ))}
      </div>
    </article>
  );
}
