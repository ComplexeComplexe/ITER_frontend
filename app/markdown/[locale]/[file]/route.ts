import { locales } from "@/lib/i18n";
import { findMetric } from "@/lib/content/metric-routes";
import { exportMetric } from "@/lib/content/metric-files";

export async function GET(_: Request, {params}: {params:Promise<{locale:string;file:string}>}) {
  const input = await params;
  const locale = locales.find(l=>l===input.locale);
  const id = locale && input.file.endsWith(".md") && findMetric(input.file.slice(0,-3),locale);
  if (!id || !locale) return new Response(null,{status:404});
  return new Response(exportMetric(id,locale),{headers:{
    "Content-Type":"text/markdown; charset=utf-8",
    "Content-Disposition":'attachment; filename="'+input.file+'"',
    "X-Robots-Tag":"noindex",
  }});
}
