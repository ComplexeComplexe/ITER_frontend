import { notFound } from "next/navigation";
import { findMetric, metrics, metricSlug } from "@/lib/content/metric-routes";
import MetricGuide, { metricMetadata } from "@/components/pages/MetricGuide";

type Props = {params:Promise<{slug:string}>};
export function generateStaticParams() {
  return metrics.map(id=>({slug:metricSlug(id,"es")}));
}
export async function generateMetadata({params}:Props) {
  const id = findMetric((await params).slug,"es");
  if (!id) notFound();
  return metricMetadata(id,"es");
}
export default async function Page({params}:Props) {
  const id = findMetric((await params).slug,"es");
  if (!id) notFound();
  return <MetricGuide id={id} locale="es"/>;
}
