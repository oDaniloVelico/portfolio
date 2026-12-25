import { Botao } from "@/componentes/Botao";
import type { Caso } from "@/conteudo/casos";
import capturas from "@/imagens/capturas.json";
import estilos from "./caso.module.css";
import { Faixa } from "./Faixa";
import { ImagemDaTela } from "./ImagemDaTela";

export function AberturaDoCaso({ caso: { projeto, resumo, ficha } }: { caso: Caso }) {
  const { "computador-topo": computador, "celular-topo": celular } = capturas[projeto.pasta];

  return (
    <Faixa cores={projeto.cores} className={estilos.abertura}>
      {/* Link comum de propósito: a troca de página é o que aciona a transição em CSS (globals.css). */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/#mais-projetos"
        className="inline-flex min-h-11 items-center font-[650] underline decoration-2 underline-offset-4 hover:decoration-4"
      >
        Outros projetos
      </a>
      <p className="mt-[clamp(1.25rem,3.6vh,2.5rem)] font-[650]">{projeto.tipo}</p>
      <h1 className={estilos.nome}>{projeto.nome}</h1>
      <div className="mt-[clamp(1.5rem,3.6vh,2.5rem)] grid gap-x-[6vw] gap-y-8 min-[50rem]:grid-cols-2">
        <div>
          <p className="texto-grande max-w-[36ch] font-[520]">{resumo}</p>
          <div className="mt-6">
            <Botao href={projeto.link}>{projeto.textoDoLink}</Botao>
          </div>
        </div>
        <dl className="space-y-2">
          {ficha.map(({ nome, valor }) => (
            <div key={nome} className="grid grid-cols-[7rem_1fr]">
              <dt>{nome}</dt>
              <dd className="font-[650]">{valor}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={estilos.capa}>
        <ImagemDaTela
          tela={{ ...computador, celular, alt: `Página inicial do projeto ${projeto.nome}` }}
          sizes="92vw"
          prioridade
        />
      </div>
    </Faixa>
  );
}
