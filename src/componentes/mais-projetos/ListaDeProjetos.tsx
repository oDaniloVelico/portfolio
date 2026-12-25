import type { ProjetoComum } from "@/conteudo/projetos";

export function ListaDeProjetos({ projetos }: { projetos: ProjetoComum[] }) {
  return (
    <section
      id="outros-projetos"
      data-secao="projetos"
      aria-labelledby="titulo-outros-projetos"
      className="px-[clamp(1.25rem,4vw,4rem)] py-[clamp(5.5rem,11vw,11rem)]"
    >
      <h2 id="titulo-outros-projetos" className="titulo">
        Também fiz
      </h2>
      <ul className="mt-[clamp(2.5rem,5vw,5rem)] space-y-12">
        {projetos.map(({ pasta, nome, tipo, resumo, tecnologias, link }) => (
          <li key={pasta} className="grid gap-x-[6vw] gap-y-3 min-[50rem]:grid-cols-2">
            <h3 className="text-[clamp(1.75rem,2.9vw,3rem)] leading-[1.05] font-[720] tracking-[-0.02em]">
              <a
                href={link}
                className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-[0.16em] hover:decoration-4"
              >
                {nome}
              </a>
            </h3>
            <div>
              <p className="font-[650]">{tipo}</p>
              <p className="mt-1 max-w-[46ch]">{resumo}</p>
              <p className="mt-1">{tecnologias.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
