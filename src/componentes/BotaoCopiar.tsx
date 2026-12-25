"use client";

import { useEffect, useState } from "react";
import { estiloDoBotao } from "./Botao";

const textos = {
  parado: "Copiar e-mail",
  copiado: "E-mail copiado",
  erro: "Não foi possível copiar",
};

export function BotaoCopiar({ texto }: { texto: string }) {
  const [estado, setEstado] = useState<keyof typeof textos>("parado");

  // Volta ao texto original depois de um tempo.
  useEffect(() => {
    if (estado === "parado") return;
    const espera = setTimeout(() => setEstado("parado"), 2500);
    return () => clearTimeout(espera);
  }, [estado]);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado("copiado");
    } catch {
      setEstado("erro");
    }
  }

  return (
    <button type="button" className={`${estiloDoBotao.contorno} cursor-pointer`} onClick={copiar} aria-live="polite">
      {textos[estado]}
    </button>
  );
}
