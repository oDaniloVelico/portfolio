"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Só mostra o conteúdo quando a pessoa começa a rolar. Serve para a captura
 * inteira do site, que é pesada: na abertura, o topo dela já basta.
 */
export function AoComecarARolar({ children }: { children: ReactNode }) {
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    // Com menos movimento, a página central não rola, e o topo basta sempre.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mostrar = () => setRolou(true);
    // Quem recarrega no meio da página não dispara a rolagem: confere no próximo quadro.
    const quadro = requestAnimationFrame(() => {
      if (window.scrollY > 0) mostrar();
    });
    window.addEventListener("scroll", mostrar, { once: true, passive: true });

    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", mostrar);
    };
  }, []);

  return rolou ? children : null;
}
