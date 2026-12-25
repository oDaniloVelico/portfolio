import capturas from "@/imagens/capturas.json";

export type Projeto = {
  /** Nome da pasta com as capturas, dentro de "imagens/". */
  pasta: keyof typeof capturas;
  nome: string;
  /** O que foi feito, em poucas palavras: "Landing page", "Loja virtual"... */
  tipo: string;
  tecnologias: string[];
  link: string;
  textoDoLink: string;
  cores: { fundo: string; texto: string };
};

export type ProjetoEmDestaque = Projeto & {
  /** Frases que se alternam enquanto a página do projeto rola. */
  passos: string[];
};

export type ProjetoComum = Projeto & {
  resumo: string;
  /** Largura da letra do título. */
  letra: "estreita" | "normal" | "larga";
  /**
   * Lugar na parede da abertura: 1 é o primeiro à esquerda do centro, -1 o
   * primeiro à direita, até 3 de cada lado. Sem isso, fica fora da parede.
   */
  lugarNaParede?: number;
  /** Aparece só na lista compacta, sem painel de tela cheia. */
  resumido?: boolean;
};

/** O projeto do centro da parede, em que a câmera entra. Para trocar o destaque, troque este. */
export const destaque: ProjetoEmDestaque = {
  pasta: "sindpetshop",
  nome: "SindPetshop-SP",
  tipo: "Site institucional",
  tecnologias: ["C#", "ASP.NET MVC 5", "Razor", "JavaScript"],
  link: "https://sindpetshop.org.br",
  textoDoLink: "Abrir o site",
  cores: { fundo: "#ff7a1f", texto: "#180d04" },
  passos: [
    "Fiz sozinho, do layout ao código, em C#, ASP.NET MVC 5, Razor e JavaScript.",
    "São mais de 20 páginas e modelos de página, montados com componentes reutilizáveis.",
    "Os formulários têm validação no servidor e enviam os dados ao sistema interno por API.",
  ],
};

/** Os demais projetos, na ordem em que aparecem. Quatro painéis grandes bastam: os antigos descem para a lista. */
export const projetos: ProjetoComum[] = [
  {
    pasta: "este-portfolio",
    nome: "Este portfólio",
    tipo: "Site pessoal",
    resumo: "Site estático com uma cena em 3D feita só com CSS e um pouco de TypeScript, sem biblioteca de animação.",
    tecnologias: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "#palco",
    textoDoLink: "Ver a abertura de novo",
    cores: { fundo: "#f6f6f4", texto: "#0b0c0f" },
    letra: "larga",
  },
  {
    pasta: "clt-nao-obriga",
    nome: "A CLT não obriga. A CCT garante.",
    tipo: "Landing page",
    resumo: "Explica os direitos da convenção coletiva para quem trabalha no comércio pet de Guarulhos.",
    tecnologias: ["WordPress", "Elementor"],
    link: "https://lp.sindpetshop.org.br/a-clt-nao-obriga-a-cct-garante/",
    textoDoLink: "Abrir a página",
    cores: { fundo: "#ff6f5b", texto: "#05282b" },
    letra: "estreita",
    lugarNaParede: 2,
  },
  {
    pasta: "escala-5x2",
    nome: "Escala 5x2",
    tipo: "Página temática",
    resumo: "Explica a nova jornada de trabalho, dentro do site institucional.",
    tecnologias: ["ASP.NET MVC 5", "Razor", "JavaScript"],
    link: "https://sindpetshop.org.br/escala-5x2",
    textoDoLink: "Abrir a página",
    cores: { fundo: "#0a2a4a", texto: "#ffffff" },
    letra: "larga",
    lugarNaParede: 1,
  },
  {
    pasta: "sala-de-descanso",
    nome: "Sala de descanso",
    tipo: "Pesquisa online",
    resumo: "Pesquisa e abaixo-assinado por um lugar adequado para a pausa no trabalho.",
    tecnologias: ["WordPress", "Elementor"],
    link: "https://lp.sindpetshop.org.br/sala-de-descanso/",
    textoDoLink: "Abrir a pesquisa",
    cores: { fundo: "#b9e8d8", texto: "#06232b" },
    letra: "normal",
    lugarNaParede: -1,
  },
  {
    pasta: "acordo-coletivo",
    nome: "Acordo Coletivo",
    tipo: "Formulário para empresas",
    resumo: "Recebe os dados e os documentos das empresas sobre a jornada de trabalho.",
    tecnologias: ["WordPress", "Elementor"],
    link: "https://lp.sindpetshop.org.br/solicitacao-de-acordo-coletivo/",
    textoDoLink: "Abrir o formulário",
    cores: { fundo: "#86b4ff", texto: "#0a1f3d" },
    letra: "normal",
    lugarNaParede: -3,
    resumido: true,
  },
  {
    pasta: "peticao-plr",
    nome: "Petição PLR",
    tipo: "Petição online",
    resumo: "Reúne assinaturas pela negociação da participação nos lucros no setor pet.",
    tecnologias: ["WordPress", "Elementor"],
    link: "https://lp.sindpetshop.org.br/peticao-plr/",
    textoDoLink: "Abrir a petição",
    cores: { fundo: "#ffc42e", texto: "#241104" },
    letra: "estreita",
    lugarNaParede: 3,
    resumido: true,
  },
  {
    pasta: "atuacao-do-sindicato",
    nome: "Atuação do sindicato",
    tipo: "Página de confirmação",
    resumo: "O que o trabalhador vê ao concluir um agendamento: o trabalho e os benefícios do sindicato.",
    tecnologias: ["WordPress", "Elementor"],
    link: "https://agendamento.sindpetshop.org.br",
    textoDoLink: "Abrir a página",
    cores: { fundo: "#e4e2de", texto: "#141414" },
    letra: "normal",
    lugarNaParede: -2,
    resumido: true,
  },
];
