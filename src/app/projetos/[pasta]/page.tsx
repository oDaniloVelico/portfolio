import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AtalhoDoTeclado } from "@/componentes/AtalhoDoTeclado";
import { Botao } from "@/componentes/Botao";
import { AberturaDoCaso } from "@/componentes/caso/AberturaDoCaso";
import { BlocoDaDecisao } from "@/componentes/caso/BlocoDaDecisao";
import { branco, Faixa, preto } from "@/componentes/caso/Faixa";
import { Menu } from "@/componentes/Menu";
import { casos } from "@/conteudo/casos";
import { perfil } from "@/conteudo/perfil";

type Props = { params: Promise<{ pasta: string }> };

// Só existem as páginas dos casos cadastrados. Qualquer outro endereço cai na 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return casos.map(({ projeto }) => ({ pasta: projeto.pasta }));
}

async function buscarCaso(params: Props["params"]) {
  const { pasta } = await params;
  return casos.find(({ projeto }) => projeto.pasta === pasta) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { projeto, descricao } = await buscarCaso(params);
  const endereco = `/projetos/${projeto.pasta}`;

  return {
    title: projeto.nome,
    description: descricao,
    alternates: { canonical: endereco },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      siteName: `${perfil.nome} ${perfil.sobrenome}`,
      title: projeto.nome,
      description: descricao,
      url: endereco,
      images: [
        {
          url: `/capturas/${projeto.pasta}/compartilhar.jpg`,
          width: 1200,
          height: 630,
          alt: `Página inicial do projeto ${projeto.nome}`,
        },
      ],
    },
  };
}

export default async function PaginaDoCaso({ params }: Props) {
  const caso = await buscarCaso(params);
  const { projeto, contexto, necessidades, decisoes, resultado } = caso;

  // As cores se revezam a cada faixa, e o resultado segue a mesma ordem.
  const cores = [preto, projeto.cores, branco];

  return (
    <>
      <AtalhoDoTeclado destino="conteudo">Pular para o conteúdo</AtalhoDoTeclado>
      <Menu />
      <main id="conteudo">
        <AberturaDoCaso caso={caso} />

        <Faixa cores={branco} className="space-y-[clamp(5rem,9vw,9rem)]">
          <section aria-labelledby="titulo-contexto" className="grid gap-x-[6vw] gap-y-7 min-[50rem]:grid-cols-2">
            <h2 id="titulo-contexto" className="titulo">
              Contexto
            </h2>
            <div className="texto-grande max-w-[44ch] space-y-5">
              {contexto.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="titulo-necessidades">
            <h2 id="titulo-necessidades" className="titulo max-w-[12ch]">
              O que precisava resolver
            </h2>
            <dl className="mt-[clamp(2.5rem,5vw,5rem)] space-y-10">
              {necessidades.map(({ quem, oQue }) => (
                <div key={quem} className="grid gap-x-[6vw] gap-y-2 min-[50rem]:grid-cols-2">
                  <dt className="text-[clamp(1.75rem,2.9vw,3rem)] leading-[1.05] font-[720] tracking-[-0.02em]">{quem}</dt>
                  <dd className="texto-grande max-w-[40ch]">{oQue}</dd>
                </div>
              ))}
            </dl>
          </section>
        </Faixa>

        <section aria-labelledby="titulo-como-fiz">
          {decisoes.map((decisao, indice) => (
            <Faixa key={decisao.titulo} cores={cores[indice % cores.length]}>
              {indice === 0 && (
                <h2 id="titulo-como-fiz" className="titulo mb-[clamp(3.5rem,7vw,7rem)]">
                  Como fiz
                </h2>
              )}
              <BlocoDaDecisao decisao={decisao} />
            </Faixa>
          ))}
        </section>

        <Faixa cores={cores[decisoes.length % cores.length]}>
          <section aria-labelledby="titulo-resultado">
            <h2 id="titulo-resultado" className="titulo">
              Resultado
            </h2>
            <div className="texto-grande mt-6 max-w-[36ch] space-y-5">
              {resultado.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-2.5">
              <Botao href={projeto.link}>{projeto.textoDoLink}</Botao>
              <Botao href="/#mais-projetos" contorno>
                Ver outros projetos
              </Botao>
              <Botao href="/#contato" contorno>
                Falar comigo
              </Botao>
            </div>
          </section>
        </Faixa>
      </main>
    </>
  );
}
