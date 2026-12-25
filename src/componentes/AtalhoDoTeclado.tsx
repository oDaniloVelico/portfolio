import type { ReactNode } from "react";

/** Só aparece para quem navega por Tab: pula o menu e vai direto ao que interessa. */
export function AtalhoDoTeclado({ destino, children }: { destino: string; children: ReactNode }) {
  return (
    <a href={`#${destino}`} className="fixed top-0 -left-[999px] z-30 bg-branco px-5 py-3.5 text-preto focus:left-0">
      {children}
    </a>
  );
}
