import { AtalhoDoTeclado } from "@/componentes/AtalhoDoTeclado";
import { Contato } from "@/componentes/Contato";
import { MaisProjetos } from "@/componentes/mais-projetos/MaisProjetos";
import { Menu } from "@/componentes/Menu";
import { Palco } from "@/componentes/palco/Palco";
import { Trajetoria } from "@/componentes/Trajetoria";
import { enderecoDoSite, perfil } from "@/conteudo/perfil";

/** Conta aos buscadores quem é a pessoa por trás da página. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: `${perfil.nome} ${perfil.sobrenome}`,
  jobTitle: perfil.cargo,
  url: enderecoDoSite,
  sameAs: [perfil.linkedin, perfil.github],
  worksFor: { "@type": "Organization", name: "SindPetshop-SP", url: "https://sindpetshop.org.br" },
  alumniOf: { "@type": "EducationalOrganization", name: "Etec Parque Belém" },
  address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
};

export default function PaginaInicial() {
  return (
    <>
      <AtalhoDoTeclado destino="projetos">Pular para os projetos</AtalhoDoTeclado>
      <Menu />
      <main>
        <Palco />
        <MaisProjetos />
        <Trajetoria />
        <Contato />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
