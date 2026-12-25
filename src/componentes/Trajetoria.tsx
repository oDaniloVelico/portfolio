import { experiencias, habilidades, sobre } from "@/conteudo/perfil";

const colunas = "grid gap-x-[6vw] min-[50rem]:grid-cols-2";

export function Trajetoria() {
  return (
    <div className="bg-branco px-[clamp(1.25rem,4vw,4rem)] text-preto">
      <div
        id="experiencia"
        data-secao="experiencia"
        data-claro=""
        className="space-y-[clamp(6rem,11vw,11rem)] pt-[clamp(5.5rem,11vw,11rem)]"
      >
        <section aria-labelledby="titulo-experiencia">
          <h2 id="titulo-experiencia" className="titulo">
            Experiência
          </h2>
          <div className={`${colunas} mt-[clamp(2.5rem,5vw,5rem)] gap-y-14`}>
            {experiencias.map(({ empresa, periodo, descricao }) => (
              <article key={empresa}>
                <h3 className="text-[clamp(1.75rem,2.9vw,3rem)] leading-[1.05] font-[720] tracking-[-0.02em]">
                  {empresa}
                </h3>
                <p className="mt-2.5 font-[650]">{periodo}</p>
                <p className="mt-4 max-w-[46ch]">{descricao}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="titulo-habilidades">
          <h2 id="titulo-habilidades" className="titulo">
            Habilidades
          </h2>
          <dl className={`${colunas} mt-[clamp(2.25rem,4.5vw,4.5rem)] gap-y-7`}>
            {habilidades.map(({ grupo, itens }) => (
              <div key={grupo}>
                <dt className="text-[1.0625rem] font-[650]">{grupo}</dt>
                <dd className="mt-1 text-[clamp(1.375rem,2.1vw,2.125rem)] leading-[1.2] font-[520] tracking-[-0.012em] text-balance">
                  {itens.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section
        id="sobre"
        data-secao="sobre"
        data-claro=""
        aria-labelledby="titulo-sobre"
        className={`${colunas} min-h-[60svh] content-start gap-y-7 py-[clamp(6rem,11vw,11rem)]`}
      >
        <h2 id="titulo-sobre" className="titulo">
          Sobre
        </h2>
        <div className="max-w-[44ch] space-y-5 text-[clamp(1.1875rem,1rem+0.7vw,1.5rem)] leading-[1.42]">
          {sobre.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
