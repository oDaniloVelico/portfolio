import type { Metadata } from "next";
import { Botao } from "@/componentes/Botao";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NaoEncontrada() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center gap-8 px-[clamp(1.25rem,4vw,4rem)]">
      <h1 className="titulo max-w-[12ch] text-balance">Esta página não existe</h1>
      <p className="max-w-[36ch] text-[clamp(1.1875rem,1rem+0.7vw,1.5rem)] leading-[1.4]">
        O endereço pode ter mudado ou ter sido digitado errado.
      </p>
      <Botao href="/">Voltar ao início</Botao>
    </main>
  );
}
