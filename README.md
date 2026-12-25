# Portfólio de Danilo Velico

**Site no ar:** [danilovelico.dev](https://danilovelico.dev)

![Abertura do site: meu nome e páginas de projetos em pé, dispostas em curva](src/app/opengraph-image.jpg)

Meu site de portfólio, feito com Next.js, TypeScript e Tailwind CSS. A ideia é que, em menos de um minuto, dê para ver o que eu já publiquei e como trabalho.

- **Página inicial:** os projetos já aparecem na abertura, em uma parede 3D. Ao rolar, a câmera entra no projeto principal.
- **Página de caso** (`/projetos/sindpetshop`): o contexto, o que precisava ser resolvido e como fiz o site do SindPetshop-SP.

## Decisões

**Site estático.** O conteúdo só muda quando eu edito o projeto. Por isso o Next.js gera HTML, CSS e JavaScript prontos (`output: "export"`), e o site não depende de servidor nem de banco de dados.

**3D só com CSS.** A parede é HTML comum com `perspective` e `transform`. Uma biblioteca 3D pesaria mais do que o efeito pede, e assim os textos e os links continuam sendo elementos normais da página.

**A rolagem não passa pelo estado do React.** O gancho `useProgressoDaRolagem` transforma a rolagem em um número de 0 a 1 e grava o resultado em variáveis de CSS, no máximo uma vez por quadro. Guardar esse número em um `useState` faria o React renderizar tudo de novo a cada pixel rolado.

**Imagens preparadas antes da publicação.** Um site estático não tem servidor para redimensionar imagens na hora do acesso. O script `npm run imagens` gera cada captura em vários tamanhos e anota as medidas. O navegador baixa só o tamanho de que precisa, e nada pula durante o carregamento.

**Links comuns entre as páginas.** A passagem da página inicial para a de caso usa a transição de páginas do próprio CSS (`@view-transition`), que só acontece em uma navegação comum. Por isso os links internos são `<a>`, e não `<Link>`.

**Conteúdo separado do layout.** Textos e projetos ficam em arquivos tipados, em `src/conteudo`. Se eu esquecer um campo obrigatório, o TypeScript avisa antes de o site ir ao ar.

**Acessibilidade.** Tudo funciona pelo teclado. Quando o foco chega a um projeto que ainda não apareceu, a página rola até ele. Para quem prefere menos movimento, as animações são desligadas, e os projetos ficam um abaixo do outro.

**Poucas dependências.** O site usa só Next.js e React. O resto serve para desenvolver: Tailwind CSS, TypeScript, ESLint e sharp, que redimensiona as imagens.

## Medições

Lighthouse no modo celular, com o site gerado e aberto no meu computador, em dezembro de 2026:

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| Inicial | 97 | 100 | 100 | 100 |
| Caso do SindPetshop-SP | 99 | 100 | 100 | 100 |

## Rodar no computador

Precisa do Node.js 24 ou mais novo.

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

- `src/app`: as páginas, o sitemap e os dados para buscadores
- `src/conteudo`: textos, experiência, projetos e casos
- `src/componentes`: partes das páginas
- `src/ganchos`: código que liga a rolagem às animações
- `imagens`: capturas originais, uma pasta por projeto
- `public/capturas`: tamanhos gerados por `npm run imagens`, que não devem ser editados à mão

## Incluir um projeto

1. Crie `imagens/nome-do-projeto/` com `computador.webp` (1440 px de largura) e `celular.webp` (a partir de 702 px).
2. Rode `npm run imagens`.
3. Adicione o projeto na lista `projetos`, em `src/conteudo/projetos.ts`.

Com `resumido: true`, o projeto aparece só na lista compacta, sem painel grande. Para trocar o projeto em que a câmera entra na abertura, edite `destaque` no mesmo arquivo.

## Incluir uma página de caso

1. Coloque as telas extras na pasta do projeto, em `imagens/`, com o nome que quiser, e rode `npm run imagens`.
2. Adicione o caso na lista `casos`, em `src/conteudo/casos.ts`.

A página `/projetos/nome-do-projeto`, o endereço no sitemap e o botão "Ver como fiz" aparecem sozinhos. O botão não existe na lista compacta.

## Publicar

Defina a variável de ambiente `NEXT_PUBLIC_ENDERECO` com o endereço final do site, sem barra no fim. Ela entra no sitemap, nos dados para buscadores e na imagem dos links compartilhados. Sem ela, esses endereços apontam para `http://localhost:3000`.
