export const perfil = {
  nome: "Danilo",
  sobrenome: "Velico",
  cargo: "Desenvolvedor Web",
  abertura: "Sou desenvolvedor web. Desenho, programo e mantenho sites. Pode entrar.",
  descricao:
    "Portfólio de Danilo Velico, desenvolvedor web em São Paulo. Sites institucionais, landing pages e formulários com C#, ASP.NET MVC, JavaScript e WordPress.",
  email: "danilovelico2@gmail.com",
  telefone: "(11) 98337-6322",
  telefoneInternacional: "5511983376322",
  linkedin: "https://www.linkedin.com/in/danilo-velico/",
  github: "https://github.com/oDaniloVelico",
  curriculo: "/curriculo-danilo-velico.pdf",
};

// Na publicação, defina NEXT_PUBLIC_ENDERECO com o domínio final. Ele entra no
// sitemap, no Open Graph e nos dados estruturados.
export const enderecoDoSite = process.env.NEXT_PUBLIC_ENDERECO ?? "http://localhost:3000";

export const experiencias = [
  {
    empresa: "SindPetshop-SP",
    periodo: "Desenvolvedor Web, outubro de 2024 até hoje",
    descricao:
      "Fiz o novo site institucional, crio landing pages com Elementor e mantenho sites em WordPress. Trabalho direto com comunicação, marketing e conteúdo.",
  },
  {
    empresa: "Yaslip Teleinformática",
    periodo: "Desenvolvedor Web, setembro de 2021 a maio de 2024",
    descricao:
      "Fiz sites em PHP e JavaScript do zero e renovei o layout de sites de clientes. Também trabalhei com WordPress, otimizei páginas para performance, conversão e SEO e participei de reuniões com clientes.",
  },
];

export const habilidades = [
  { grupo: "Front-end", itens: ["HTML5", "CSS3", "JavaScript", "Razor", "design responsivo", "acessibilidade"] },
  { grupo: "Back-end", itens: ["C#", ".NET Framework (ASP.NET MVC 5)", "PHP", "consumo de APIs"] },
  { grupo: "CMS", itens: ["WordPress", "Elementor", "WooCommerce"] },
  { grupo: "Banco de dados", itens: ["SQL", "MySQL"] },
  { grupo: "Design", itens: ["Figma", "Photoshop", "Canva", "UX/UI", "wireframes", "protótipos"] },
  { grupo: "Ferramentas", itens: ["Git", "GitHub", "Claude Code", "Codex"] },
];

export const sobre = [
  "Trabalho com web desde 2021. Comecei na Yaslip, com sites em PHP e WordPress para clientes, e hoje cuido dos sites do SindPetshop-SP, do desenho à manutenção.",
  "Moro em São Paulo, sou técnico em Informática para Internet pela Etec Parque Belém e tenho inglês intermediário. Uso Claude Code e Codex todos os dias.",
];
