import { perfil } from "@/conteudo/perfil";
import { Botao } from "./Botao";
import { BotaoCopiar } from "./BotaoCopiar";

// O WhatsApp abre com esta mensagem já escrita, e a pessoa pode mudar antes de enviar.
const linkDoWhatsApp = `https://wa.me/${perfil.telefoneInternacional}?text=${encodeURIComponent("Olá, Danilo! Vi seu portfólio e quero conversar.")}`;

export function Contato() {
  return (
    <section
      id="contato"
      data-secao="contato"
      aria-labelledby="titulo-contato"
      className="flex min-h-svh flex-col justify-center px-[clamp(1.25rem,4vw,4rem)] pt-24 pb-32"
    >
      <h2 id="titulo-contato" className="titulo">
        Contato
      </h2>
      <p className="mt-6 max-w-[36ch] text-[clamp(1.1875rem,1rem+0.7vw,1.5rem)] leading-[1.4]">
        Quer conversar sobre um projeto? Estou em São Paulo e também trabalho à distância.
      </p>
      <a
        href={`mailto:${perfil.email}`}
        className="mt-[7vh] w-fit py-3 text-[7.6vw] leading-[1.05] font-bold tracking-[-0.035em] whitespace-nowrap underline decoration-[0.05em] underline-offset-[0.14em] largo:text-[8vw]"
      >
        {perfil.email}
      </a>
      <a
        href={`tel:+${perfil.telefoneInternacional}`}
        className="mt-2.5 w-fit py-2.5 text-[clamp(1.5rem,1.1rem+2vw,2.75rem)] leading-[1.1] font-bold tracking-[-0.025em] whitespace-nowrap underline decoration-[0.05em] underline-offset-[0.16em]"
      >
        {perfil.telefone}
      </a>
      <div className="mt-8 flex flex-wrap gap-2.5">
        <Botao href={linkDoWhatsApp}>Chamar no WhatsApp</Botao>
        <BotaoCopiar texto={perfil.email} />
        <Botao href={perfil.linkedin} contorno>
          LinkedIn
        </Botao>
        <Botao href={perfil.github} contorno>
          GitHub
        </Botao>
        <Botao href={perfil.curriculo} contorno download>
          Baixar currículo (PDF)
        </Botao>
      </div>
    </section>
  );
}
