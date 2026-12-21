import { findWorkshop } from "@/lib/content/glossary-workshops";
import { exportWorkshop } from "@/lib/content/workshop-markdown";
import { locales } from "@/lib/i18n";
import { findMetric } from "@/lib/content/metric-routes";
import { exportMetric } from "@/lib/content/metric-files";

export async function GET(_: Request, {params}: {params:Promise<{locale:string;file:string}>}) {
  const input = await params;
  const locale = locales.find(l=>l===input.locale);
  if (!locale || !input.file.endsWith(".md")) return new Response(null,{status:404});
  const slug = input.file.slice(0, -3);
  const id = findMetric(slug, locale);
  const workshop = !id && findWorkshop(slug, locale);
  const body = id ? exportMetric(id, locale) : workshop ? exportWorkshop(workshop, locale) : null;
  if (!body) return new Response(null,{status:404});
  return new Response(body,{headers:{
    "Content-Type":"text/markdown; charset=utf-8",
    "Content-Disposition":'attachment; filename="'+input.file+'"',
    "X-Robots-Tag":"noindex",
  }});
}
