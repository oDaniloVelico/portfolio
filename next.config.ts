import type { NextConfig } from "next";
import larguras from "./imagens/larguras.json";

const nextConfig: NextConfig = {
  // Gera HTML, CSS e JS prontos na pasta "out": o site não precisa de servidor.
  output: "export",
  images: {
    // Sem servidor não há otimização na hora do acesso. Os tamanhos são gerados
    // antes, por "npm run imagens", e o carregador só escolhe o arquivo certo.
    loader: "custom",
    loaderFile: "./src/imagens/carregador.ts",
    deviceSizes: larguras,
    imageSizes: [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
