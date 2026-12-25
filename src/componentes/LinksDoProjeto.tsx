import { enderecoDoCaso } from "@/conteudo/casos";
import type { Projeto } from "@/conteudo/projetos";
import { Botao } from "./Botao";

/** O site no ar e, quando existe, a página que conta como ele foi feito. */
export function LinksDoProjeto({ projeto }: { projeto: Projeto }) {
  const caso = enderecoDoCaso(projeto.pasta);

  return (
    <div className="flex flex-wrap gap-2.5">
      {caso && <Botao href={caso}>Ver como fiz</Botao>}
      <Botao href={projeto.link} contorno={caso !== undefined}>
        {projeto.textoDoLink}
      </Botao>
    </div>
  );
}
