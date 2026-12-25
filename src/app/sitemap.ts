import type { MetadataRoute } from "next";
import { casos, enderecoDoCaso } from "@/conteudo/casos";
import { enderecoDoSite } from "@/conteudo/perfil";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: enderecoDoSite }, ...casos.map(({ projeto }) => ({ url: `${enderecoDoSite}${enderecoDoCaso(projeto.pasta)}` }))];
}
