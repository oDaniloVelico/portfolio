# Portfólio de Danilo Velico

Site estático feito com Next.js (App Router), TypeScript e Tailwind CSS.

## Rodar no computador

Precisa do Node.js 20.9 ou mais novo.

```
npm install
npm run dev
```

Depois, abra http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera o site pronto na pasta `out` |
| `npm run lint` | Procura problemas no código |
| `npm run tipos` | Confere os tipos do TypeScript |
| `npm run imagens` | Recria os tamanhos das imagens dos projetos |

## Onde fica cada coisa

- `src/conteudo`: textos, experiência e projetos
- `src/componentes`: partes da página
- `src/ganchos`: código que liga a rolagem às animações
- `imagens`: capturas originais, uma pasta por projeto

## Incluir um projeto

1. Crie `imagens/nome-do-projeto/` com `computador.webp` (1440 px de largura) e `celular.webp` (a partir de 702 px).
2. Rode `npm run imagens`.
3. Adicione o projeto na lista `projetos`, em `src/conteudo/projetos.ts`.

Com `resumido: true`, o projeto aparece só na lista compacta, sem painel grande. Para trocar o projeto em que a câmera entra na abertura, edite `destaque` no mesmo arquivo.

## Incluir uma página de caso

1. Coloque as telas extras na pasta do projeto, em `imagens/`, com o nome que quiser, e rode `npm run imagens`.
2. Adicione o caso na lista `casos`, em `src/conteudo/casos.ts`.

A página `/projetos/nome-do-projeto`, o endereço no sitemap e o botão "Ver como fiz" aparecem sozinhos. O botão não existe na lista compacta.
