import Image, { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { LinksDoProjeto } from "@/componentes/LinksDoProjeto";
import { projetos, type ProjetoComum } from "@/conteudo/projetos";
import capturas from "@/imagens/capturas.json";
import { FaixaAnimada } from "./FaixaAnimada";
import { ListaDeProjetos } from "./ListaDeProjetos";
import estilos from "./mais-projetos.module.css";

const grandes = projetos.filter((projeto) => !projeto.resumido);
const resumidos = projetos.filter((projeto) => projeto.resumido);

/** No celular aparece só o começo da página, então basta o arquivo menor. */
function PaginaNoCelular({ pasta, nome }: Pick<ProjetoComum, "pasta" | "nome">) {
  const comum = { alt: `Página ${nome} no celular`, sizes: "(min-width: 56.25rem) 20vw, min(74vw, 340px)" };
  const { props: inteira } = getImageProps({ ...comum, ...capturas[pasta].celular });
  const { props: topo } = getImageProps({ ...comum, ...capturas[pasta]["celular-topo"] });

  return (
    <picture>
      <source
        media="(min-width: 56.25rem)"
        srcSet={inteira.srcSet}
        sizes={inteira.sizes}
        width={inteira.width}
        height={inteira.height}
      />
      <img {...topo} alt={comum.alt} />
    </picture>
  );
}

function Quadro({ projeto }: { projeto: ProjetoComum }) {
  const { pasta, nome, tipo, resumo, tecnologias, cores, letra } = projeto;

  return (
    <article
      className={estilos.quadro}
      data-quadro
      data-letra={letra}
      style={{ "--fundo": cores.fundo, "--texto": cores.texto } as CSSProperties}
    >
      <div className={estilos.texto}>
        <p className="mb-2 text-[1.0625rem] font-[650]">{tipo}</p>
        <h3>{nome}</h3>
        <p className="mt-4.5 max-w-[32ch] text-[clamp(1.125rem,1rem+0.45vw,1.375rem)] leading-[1.36] font-[480]">
          {resumo}
        </p>
        <p className="mt-2 mb-6 text-[1.0625rem] font-[650]">{tecnologias.join(", ")}</p>
        <LinksDoProjeto projeto={projeto} />
      </div>
      <div className={estilos.tela}>
        <Image
          {...capturas[pasta].computador}
          alt={`Página ${nome} no computador`}
          sizes="(min-width: 56.25rem) 46vw, 1px"
        />
      </div>
      <div className={estilos.fone}>
        <PaginaNoCelular pasta={pasta} nome={nome} />
      </div>
    </article>
  );
}

export function MaisProjetos() {
  return (
    <>
      <section
        id="mais-projetos"
        data-secao="projetos"
        className={estilos.secao}
        style={{ "--quantidade": grandes.length } as CSSProperties}
        aria-labelledby="titulo-mais-projetos"
      >
        <FaixaAnimada>
          <header className={estilos.entrada}>
            <h2 id="titulo-mais-projetos" className="titulo">
              Mais projetos
            </h2>
            <p className="mt-6 max-w-[30ch] text-[clamp(1.1875rem,1rem+0.7vw,1.5rem)] leading-[1.35]">
              Landing pages, formulários, uma pesquisa, uma petição e o site em que você está.
            </p>
          </header>
          {grandes.map((projeto) => (
            <Quadro key={projeto.pasta} projeto={projeto} />
          ))}
        </FaixaAnimada>
      </section>
      <ListaDeProjetos projetos={resumidos} />
    </>
  );
}
