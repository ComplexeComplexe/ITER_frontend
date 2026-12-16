import PublishedLocaleLink from "@/components/PublishedLocaleLink";
import type { Locale } from "@/lib/i18n";

const labels = {
  fr: "Comment Happy Scribe est passé d’un DAF à temps partagé à un CFO interne",
  en: "How Happy Scribe moved from a fractional CFO to an in-house CFO",
  es: "Cómo pasó Happy Scribe de un CFO externo a un CFO interno",
};

export default function HappyScribeLink({ locale }: { locale: Locale }) {
  return (
    <PublishedLocaleLink
      locale={locale}
      href="/ressources/blog/cas-etude-happy-scribe"
      className="inline-flex min-h-11 items-center text-iter-violet underline underline-offset-4 font-medium"
    >
      {labels[locale]}
    </PublishedLocaleLink>
  );
}
