import capturas from "@/imagens/capturas.json";
import { destaque, type Projeto } from "./projetos";

type Imagem = { src: string; width: number; height: number };

export type Tela = Imagem & {
  alt: string;
  /** Troca a imagem no celular, onde uma tela de computador ficaria ilegível. */
  celular?: Imagem;
};

export type Decisao = {
  titulo: string;
  texto: string;
  /** Lista numerada, para o que acontece em ordem. */
  etapas?: string[];
  /** Um endereço do site, mostrado em letra grande. */
  endereco?: string;
  /**
   * Como as telas aparecem:
   *   "paginas"    páginas inteiras lado a lado, que rolam juntas
   *   "celulares"  dois aparelhos ao lado do texto
   *   "larga"      uma tela só, embaixo do texto
   *   "ao-lado"    uma tela só, ao lado do texto
   */
  formato: "paginas" | "celulares" | "larga" | "ao-lado";
  telas: Tela[];
};

export type Caso = {
  projeto: Projeto;
  resumo: string;
  /** Texto para buscadores e para o link compartilhado. */
  descricao: string;
  ficha: { nome: string; valor: string }[];
  contexto: string[];
  necessidades: { quem: string; oQue: string }[];
  decisoes: Decisao[];
  resultado: string[];
};

const sindpetshop = capturas.sindpetshop;

/** Cada caso vira uma página em /projetos/<pasta>. */
export const casos: Caso[] = [
  {
    projeto: destaque,
    resumo: "O site institucional do sindicato de quem trabalha no setor pet em São Paulo. Fiz sozinho, do layout ao código.",
    descricao:
      "Como fiz o site institucional do SindPetshop-SP, do layout ao código, em C#, ASP.NET MVC 5, Razor e JavaScript.",
    ficha: [
      { nome: "O que fiz", valor: "Layout e código" },
      { nome: "Com o quê", valor: destaque.tecnologias.join(", ") },
      { nome: "Situação", valor: "No ar" },
    ],
    contexto: [
      "O SindPetshop-SP representa quem trabalha em pet shops, clínicas e hospitais veterinários no estado de São Paulo. Trabalho lá como Desenvolvedor Web desde outubro de 2024.",
      "O site anterior era em WordPress, com visual antigo e difícil de usar no celular. Fiz o novo em contato direto com comunicação, marketing e conteúdo.",
    ],
    necessidades: [
      { quem: "Quem trabalha no setor", oQue: "Fazer uma denúncia, se associar e tirar dúvidas sobre os seus direitos." },
      { quem: "Empresas", oQue: "Fazer o cadastro e pedir a convenção coletiva que vale para elas." },
      { quem: "Quem procura informação", oQue: "Ler notícias, artigos e textos jurídicos." },
    ],
    decisoes: [
      {
        titulo: "As mesmas peças em mais de 20 páginas",
        texto:
          "O servidor monta as páginas com Razor e componentes reutilizáveis. Nestas, o cabeçalho, a faixa de título e o rodapé são os mesmos. Mudam o assunto e os campos.",
        formato: "paginas",
        telas: [
          { ...sindpetshop["pagina-denuncia"], alt: "Página de denúncia, com formulário em quatro etapas" },
          { ...sindpetshop["pagina-empresas"], alt: "Página de cadastro de empresas, com formulário em quatro etapas" },
          { ...sindpetshop["pagina-contato"], alt: "Página de contato, com formulário, mapa e canais de atendimento" },
        ],
      },
      {
        titulo: "Do formulário ao sistema interno",
        texto:
          "São cinco formulários: contato, denúncia, convenção coletiva, cadastro de empresas e cadastro de funcionários.",
        etapas: [
          "A pessoa preenche. Os formulários maiores são divididos em etapas.",
          "O servidor valida os dados, com proteção antiforgery e reCAPTCHA.",
          "Os dados seguem para o sistema interno por API.",
        ],
        formato: "celulares",
        telas: [
          { ...sindpetshop["celular-denuncia"], alt: "Formulário de denúncia no celular, na primeira de quatro etapas" },
          { ...sindpetshop["celular-convencao"], alt: "Pedido de convenção coletiva no celular, na primeira de três etapas" },
        ],
      },
      {
        titulo: "Endereços que dá para ler",
        texto:
          "Notícias, artigos, textos jurídicos e guias têm endereços amigáveis. O sitemap lista as páginas para os buscadores, e a URL canônica indica o endereço principal de cada uma. Com Open Graph, o link compartilhado leva título, descrição e imagem. Os dados estruturados informam ao buscador o tipo de conteúdo, como um artigo.",
        endereco: "sindpetshop.org.br/informacoes/o-que-e-data-base",
        formato: "larga",
        telas: [
          {
            ...sindpetshop.conteudo,
            alt: "Guias sobre direitos do trabalho no site do sindicato",
            celular: sindpetshop["celular-artigo"],
          },
        ],
      },
      {
        titulo: "O visitante escolhe os cookies",
        texto:
          "Dá para aceitar, recusar ou personalizar. Na página de contato, o mapa do Google só carrega depois da permissão. O uso dos dados está explicado nos avisos de privacidade.",
        formato: "ao-lado",
        telas: [
          {
            ...sindpetshop.privacidade,
            alt: "Página de contato com o aviso de cookies aberto e o mapa bloqueado até a permissão",
            celular: sindpetshop["celular-privacidade"],
          },
        ],
      },
    ],
    resultado: [
      "O que chega pelos formulários entra direto no sistema interno, sem ninguém digitar de novo. E quem acessa pelo celular consegue usar o site inteiro.",
      "O site está no ar, e continuo cuidando dele.",
    ],
  },
];

/** O endereço da página de caso, se o projeto tiver uma. */
export function enderecoDoCaso(pasta: Projeto["pasta"]) {
  return casos.some(({ projeto }) => projeto.pasta === pasta) ? `/projetos/${pasta}` : undefined;
}
