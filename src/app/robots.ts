import type { MetadataRoute } from "next";
import { enderecoDoSite } from "@/conteudo/perfil";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${enderecoDoSite}/sitemap.xml` };
}
