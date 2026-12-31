import type { Locale } from '@/lib/i18n';
import { HR_CATALOGUE, HR_SERVICE_CATALOGUE_INDEX } from '@/lib/content/hr-catalogue';
import ServiceSection from '@/components/design/ServiceSection';
import { colon } from '@/lib/quote-marks';

const matrix = {
 fr: {
  title: "Qui fait quoi et quels documents recevez-vous ?",
  headers: ["Besoin", "Qui intervient ?", "Documents remis"],
  owners: ["Le DRH vérifie les variables avec votre prestataire de paie.", "Le manager précise le besoin et le DRH organise la sélection.", "Le DRH prépare les options. La direction valide les rémunérations.", "Les managers mènent les entretiens avec les supports du DRH.", "Le DRH coordonne la revue avec vos conseils juridiques.", "Le DRH définit les indicateurs avec les responsables métiers."],
 },
 en: {
  title: "Who does the work and what will you receive?",
  headers: ["Need", "Who is involved?", "What you receive"],
  owners: ["The HR director checks payroll inputs with your provider.", "The manager defines the role and the HR director coordinates selection.", "The HR director prepares options. Management approves pay decisions.", "Managers run reviews using templates from the HR director.", "The HR director coordinates the review with your legal advisers.", "The HR director agrees metrics with department heads."],
 },
 es: {
  title: "¿Quién se encarga de cada tarea y qué documentos recibe?",
  headers: ["Necesidad", "Responsables", "Documentos que recibe"],
  owners: ["La dirección de RR. HH. revisa las variables con su gestoría.", "El responsable define el puesto y RR. HH. organiza la selección.", "RR. HH. propone opciones y la dirección aprueba las remuneraciones.", "Cada responsable realiza las entrevistas con las plantillas de RR. HH.", "RR. HH. coordina la revisión con sus asesores jurídicos.", "RR. HH. acuerda los indicadores con los responsables de cada área."],
 },
};

export default function HrCatalogue({ locale, service }: { locale: Locale; service?: string }) {
 const c = HR_CATALOGUE[locale];
 const index = service ? HR_SERVICE_CATALOGUE_INDEX[service] : undefined;
 const m = matrix[locale];
 if (!service) return <ServiceSection id="livrables" title={m.title} tinted>
  <div id="catalogue-rh" className="scroll-mt-28">
   <p className="site-copy text-muted-foreground max-w-4xl">{c.intro}</p>
   <table className="w-full my-6 text-left text-sm sm:text-base">
    <thead className="max-md:sr-only"><tr>{m.headers.map(label => <th key={label} scope="col" className="p-3">{label}</th>)}</tr></thead>
    <tbody>{c.items.map(([title, , output], i) => <tr key={title} className="border-t border-border align-top max-md:flex max-md:flex-col max-md:py-4">
     <th scope="row" className="text-iter-violet md:w-1/4 md:p-3">{title}</th>
     <td className="py-2 md:w-1/3 md:p-3">{m.owners[i]}</td>
     <td className="text-muted-foreground md:p-3"><strong className="md:hidden">{m.headers[2]}{colon(locale)}</strong>{output}</td>
    </tr>)}</tbody>
   </table>
   <h3 className="text-xl font-semibold mb-3">{c.separate}</h3>
   <p className="site-copy max-w-4xl">{c.projects}</p>
   <p className="mt-4 text-sm text-muted-foreground">{c.limits}</p>
  </div>
 </ServiceSection>;
 const items = index === undefined ? c.items : [c.items[index]];
 return <ServiceSection id="catalogue-rh" title={c.title} tinted>
  <p className="site-copy text-muted-foreground max-w-4xl mt-5">{c.intro}</p>
  <div className="grid gap-5 mt-8">
   {items.map(([title, work, output]) => <article key={title} className="site-card p-6">
    <h3 className="text-xl font-semibold mb-4">{title}</h3>
    <p className="text-muted-foreground leading-relaxed"><strong>{c.scope}{colon(locale)}</strong>{work}</p>
    <p className="border-t border-border pt-4 mt-4 leading-relaxed"><strong>{c.output}{colon(locale)}</strong>{output}</p>
   </article>)}
  </div>
  <p className="text-sm text-muted-foreground leading-relaxed max-w-4xl mt-6">{c.limits}</p>
 </ServiceSection>;
}
