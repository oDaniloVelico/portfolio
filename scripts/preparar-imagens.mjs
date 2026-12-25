// Lê as capturas em imagens/<projeto>/ e gera, em public/capturas/, cada uma
// em vários tamanhos. Também anota as medidas em src/imagens/capturas.json,
// para o HTML reservar o espaço certo e nada pular durante o carregamento.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";

const larguras = JSON.parse(await readFile("imagens/larguras.json", "utf8"));

// "topo" é só o começo da página: basta para a parede 3D e para o celular, e pesa bem menos.
const topos = { computador: 3, celular: 2.4 };

const pastas = await readdir("imagens", { withFileTypes: true });
const projetos = pastas.filter((item) => item.isDirectory()).map((item) => item.name);
const capturas = {};

await rm("public/capturas", { recursive: true, force: true });

for (const projeto of projetos) {
  const destino = `public/capturas/${projeto}`;
  await mkdir(destino, { recursive: true });
  capturas[projeto] = {};

  // Além de "computador" e "celular", a pasta pode ter as telas da página de caso.
  const origens = (await readdir(`imagens/${projeto}`)).map((arquivo) => parse(arquivo).name);
  const versoes = origens.flatMap((origem) => [
    { nome: origem, origem },
    ...(topos[origem] ? [{ nome: `${origem}-topo`, origem, proporcao: topos[origem] }] : []),
  ]);

  for (const { nome, origem, proporcao } of versoes) {
    const arquivo = `imagens/${projeto}/${origem}.webp`;
    const { width, height } = await sharp(arquivo).metadata();
    const altura = proporcao ? Math.min(height, Math.round(width * proporcao)) : height;

    // Vai até o primeiro tamanho que cobre a captura inteira, sem ampliar.
    const cobre = larguras.findIndex((largura) => largura >= width);
    const usadas = cobre === -1 ? larguras : larguras.slice(0, cobre + 1);

    await Promise.all(
      usadas.map((largura) =>
        sharp(arquivo)
          .extract({ left: 0, top: 0, width, height: altura })
          .resize({ width: largura, withoutEnlargement: true })
          .webp({ quality: 78, effort: 5 })
          .toFile(`${destino}/${nome}-${largura}.webp`),
      ),
    );

    capturas[projeto][nome] = { src: `/capturas/${projeto}/${nome}-ate-${usadas.at(-1)}.webp`, width, height: altura };
  }

  // A imagem que aparece quando alguém compartilha a página de caso.
  await sharp(`imagens/${projeto}/computador.webp`)
    .resize({ width: 1200, height: 630, position: "top" })
    .jpeg({ quality: 82 })
    .toFile(`${destino}/compartilhar.jpg`);
}

await writeFile("src/imagens/capturas.json", JSON.stringify(capturas, null, 2) + "\n");
console.log(`${projetos.length} projetos preparados.`);
