import Image, { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { Botao } from "@/componentes/Botao";
import { LinksDoProjeto } from "@/componentes/LinksDoProjeto";
import { perfil } from "@/conteudo/perfil";
import { destaque, projetos } from "@/conteudo/projetos";
import capturas from "@/imagens/capturas.json";
import { AoComecarARolar } from "./AoComecarARolar";
import { PalcoAnimado } from "./PalcoAnimado";
import estilos from "./palco.module.css";

const central = capturas[destaque.pasta];

const projetosNaParede = projetos.filter((projeto) => projeto.lugarNaParede !== undefined);

/** Mostra a versão de celular ou a de computador, conforme a largura da tela. */
function PaginaCentral({ versao }: { versao: "topo" | "inteira" }) {
  const topo = versao === "topo";
  const comum = {
    alt: "",
    // Na abertura a página aparece pequena. Aberta, ocupa metade da tela larga.
    sizes: topo ? "(min-width: 56.25rem) 25vw, 60vw" : "(min-width: 56.25rem) 50vw, 72vw",
    loading: "eager",
    fetchPriority: topo ? "high" : "low",
  } as const;
  const { props: computador } = getImageProps({ ...comum, ...central[topo ? "computador-topo" : "computador"] });
  const { props: celular } = getImageProps({ ...comum, ...central[topo ? "celular-topo" : "celular"] });

  return (
    <picture>
      <source media="(min-width: 56.25rem)" srcSet={computador.srcSet} sizes={computador.sizes} />
      <img {...celular} alt="" />
    </picture>
  );
}

export function Palco() {
  const cores = { "--fundo": destaque.cores.fundo, "--texto": destaque.cores.texto } as CSSProperties;
  const proporcoes = {
    "--proporcao-computador": central.computador.width / central.computador.height,
    "--proporcao-celular": central.celular.width / central.celular.height,
  } as CSSProperties;

  return (
    <PalcoAnimado>
      <span className={estilos.ancora} id="projetos" />
      <div className={estilos.cena} style={cores}>
        <div className={estilos.espaco}>
          <div
            className={estilos.arco}
            role="img"
            aria-label={`Páginas de projetos em pé e em curva, com ${destaque.nome} no centro`}
          >
            <div className={estilos.folha} style={{ "--posicao": 0 } as CSSProperties}>
              <div>
                <div className={estilos.pagina} style={proporcoes}>
                  <PaginaCentral versao="topo" />
                  <AoComecarARolar>
                    <PaginaCentral versao="inteira" />
                  </AoComecarARolar>
                </div>
              </div>
            </div>
            {projetosNaParede.map(({ pasta, lugarNaParede }) => (
              <div
                key={pasta}
                className={`${estilos.folha} ${estilos.lateral}`}
                style={{ "--posicao": lugarNaParede } as CSSProperties}
              >
                <div>
                  <Image
                    {...capturas[pasta]["computador-topo"]}
                    alt=""
                    sizes="(min-width: 56.25rem) 32vw, 40vw"
                    loading="eager"
                    fetchPriority="low"
                  />
                </div>
              </div>
            ))}
          </div>

          <header className={estilos.nome}>
            <h1>
              <span>{perfil.nome}</span> <span>{perfil.sobrenome}</span>
            </h1>
            <p className="mx-auto mt-[clamp(0.875rem,2.6vh,1.625rem)] max-w-[40ch] text-[clamp(1.1875rem,1rem+0.75vw,1.625rem)] leading-[1.28] font-[480] text-balance">
              {perfil.abertura}
            </p>
            <div className="mt-[clamp(1rem,2.8vh,1.75rem)] flex flex-wrap justify-center gap-2.5">
              <Botao href="#projetos">Ver projetos</Botao>
              <Botao href="#contato" contorno>
                Falar comigo
              </Botao>
            </div>
          </header>
        </div>

        <section className={estilos.projeto} data-projeto aria-labelledby="titulo-projeto">
          <p className="mb-2 font-[650]">{destaque.tipo}</p>
          <h2 id="titulo-projeto">{destaque.nome}</h2>
          <ul className={estilos.passos}>
            {destaque.passos.map((passo, indice) => (
              <li key={passo} data-passo data-atual={indice === 0 ? "" : undefined}>
                {passo}
              </li>
            ))}
          </ul>
          <LinksDoProjeto projeto={destaque} />
          <Image
            {...central["computador-topo"]}
            className={estilos.parada}
            alt={`Página inicial do projeto ${destaque.nome}`}
            sizes="92vw"
          />
        </section>
      </div>
    </PalcoAnimado>
  );
}
