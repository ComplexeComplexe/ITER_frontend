import { Locale } from "../i18n";
import type { StrapiGlossaryTerm } from "../static-content";

export interface GlossaryTerm {
  title: string;
  definition: string;
  slug: string;
  guide?: string;
}

export interface GlossaryContent {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    h1: string;
    intro: string;
  };
  intro: {
    paragraph: string;
  };
  terms: GlossaryTerm[];
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
  };
}

// Helper function to convert our static glossary terms to StrapiGlossaryTerm format
export function convertToStrapiTerms(terms: GlossaryTerm[]): StrapiGlossaryTerm[] {
  return terms.map((term, idx) => ({
    id: idx + 1,
    documentId: `glossary-${idx + 1}`,
    title: term.title,
    slug: term.slug,
    definition: term.definition,
    content: [],
  }));
}

const content: Record<Locale, GlossaryContent> = {
  fr: {
    meta: {
      title: "Glossaire Financier - Iter Advisors",
      description: "Définitions claires de termes financiers essentiels pour les startups et PME.",
    },
    hero: {
      h1: "Glossaire Financier",
      intro:
        "Démystifiez la finance avec nos définitions claires et pratiques. Les termes essentiels pour piloter votre entreprise.",
    },
    intro: {
      paragraph:
        "Comprendre la terminologie financière est essentiel pour prendre des décisions éclairées. Voici les termes que vous rencontrerez en tant que fondateur ou manager.",
    },
    terms: [
      {
        "slug": "bfr",
        "title": "Besoin en fonds de roulement (BFR)",
        "definition": "Le BFR mesure combien l’exploitation immobilise en trésorerie. Dans un exemple simplifié, 40 000 € de stocks et 25 000 € de créances clients, moins 30 000 € de dettes fournisseurs, donnent un besoin de 35 000 €.",
        "guide": "besoin-fonds-roulement-bfr"
      },
      {
        "slug": "burn",
        "title": "Cash burn mensuel",
        "definition": "Le burn net mesure la trésorerie consommée chaque mois hors financement. Avec 80 000 € de décaissements et 50 000 € d’encaissements, l’entreprise consomme 30 000 €. Isolez les paiements exceptionnels avant de projeter ce rythme.",
        "guide": "cash-burn-runway"
      },
      {
        "slug": "cac",
        "title": "Coût d’acquisition client (CAC)",
        "definition": "Le CAC rapporte les coûts commerciaux et marketing aux nouveaux clients acquis. Si 20 000 € de prospection génèrent 100 nouveaux clients, le CAC est de 200 €. Tenez compte du délai entre la campagne et la signature.",
        "guide": "cac-ltv"
      },
      {
        "slug": "ltv",
        "title": "Valeur vie client (LTV)",
        "definition": "La LTV estime la valeur d’un client sur la durée de la relation. Sur une base de marge brute, 50 € de revenu mensuel avec 80 % de marge pendant 15 mois donnent une LTV de 600 €. La durée de rétention reste une hypothèse.",
        "guide": "cac-ltv"
      },
      {
        "slug": "term-sheet",
        "title": "Term sheet",
        "definition": "La lettre d’intention résume les conditions proposées par un investisseur. Pour comparer deux offres au même prix, regardez aussi les droits de vote, les conditions de sortie et les éventuelles clauses d’exclusivité."
      },
      {
        "slug": "cap-table",
        "title": "Table de capitalisation (cap table)",
        "definition": "La table de capitalisation indique qui détient quelles parts de l’entreprise. Avant une levée, comparez le capital actuel à un scénario où les options et les titres convertibles donnent lieu à l’émission d’actions."
      },
      {
        "slug": "runway",
        "title": "Runway de trésorerie",
        "definition": "Le runway estime le nombre de mois que couvre la trésorerie disponible. Avec 180 000 € en banque et un burn net stable de 30 000 € par mois, il reste six mois. Un échéancier de trésorerie permet de repérer une tension plus tôt.",
        "guide": "cash-burn-runway"
      },
      {
        "slug": "mrr",
        "title": "Revenu mensuel récurrent (MRR)",
        "definition": "Le MRR ramène les abonnements actifs à un mois. Un abonnement annuel de 12 000 € représente 1 000 € de MRR, même si le client paie en une fois. Les frais ponctuels de mise en service sont exclus.",
        "guide": "arr-mrr"
      },
      {
        "slug": "nrr",
        "title": "Rétention nette des revenus (NRR)",
        "definition": "La NRR compare les revenus récurrents des mêmes clients en début et en fin de période. Si ces clients passent de 100 000 € à 105 000 € après extensions, réductions et résiliations, la NRR atteint 105 %. Les nouveaux clients sont exclus.",
        "guide": "churn-rate"
      },
      {
        "slug": "ebitda",
        "title": "EBITDA",
        "definition": "L’EBITDA mesure le résultat avant intérêts, impôts sur les bénéfices et amortissements. Une entreprise peut afficher un EBITDA positif et manquer de trésorerie si ses clients tardent à payer. Comparez alors les créances et les délais de règlement.",
        "guide": "ebitda"
      },
      {
        "slug": "dilution",
        "title": "Dilution du capital",
        "definition": "Une émission de titres peut réduire le pourcentage détenu par un actionnaire. S’il conserve 100 actions sur 1 000 et que 250 actions nouvelles sont émises pour d’autres investisseurs, sa part passe de 10 % à 8 %."
      },
      {
        "slug": "vesting",
        "title": "Acquisition progressive de droits (vesting)",
        "definition": "Le vesting fixe le rythme auquel un bénéficiaire acquiert des droits sur des titres. Distinguez la date d’attribution, la première date d’acquisition et les droits déjà acquis à la date étudiée.",
        "guide": "bspce-bsa"
      },
      {
        "slug": "safe",
        "title": "SAFE, BSA et BSPCE",
        "definition": "Un SAFE prévoit un investissement contre des droits à de futures actions selon les conditions de l’accord. En France, les BSA et BSPCE donnent le droit de souscrire des actions sous certaines conditions. Pour simuler la dilution, distinguez la conversion du SAFE et l’exercice des bons.",
        "guide": "bspce-bsa"
      },
      {
        "slug": "due-diligence",
        "title": "Due diligence financière",
        "definition": "La due diligence financière vérifie les chiffres présentés lors d’une levée ou d’une acquisition. Pour contrôler le revenu récurrent, un investisseur peut rapprocher les contrats actifs, les factures et les encaissements."
      },
      {
        "slug": "kicker",
        "title": "Equity kicker",
        "definition": "Dans certains contrats de dette, le prêteur reçoit aussi un droit de participer au capital. Pour comparer deux offres de prêt, estimez les intérêts à payer et la dilution potentielle liée à ce droit."
      },
      {
        "slug": "ltv-cac",
        "title": "Ratio LTV/CAC",
        "definition": "Le ratio LTV/CAC compare la valeur estimée d’un client à son coût d’acquisition. Une LTV de 600 € de marge brute pour un CAC de 200 € donne un ratio de 3. Calculez aussi le temps nécessaire pour récupérer ces 200 €.",
        "guide": "cac-ltv"
      }
    ],
    cta: {
      title: "Besoin d'aide pour interpréter vos chiffres ?",
      description:
        "Consultez un expert Iter Advisors. Nous vous aidons à comprendre vos métriques financières.",
      buttonText: "Demander une consultation",
      buttonHref: "/contact",
    },
  },
  en: {
    meta: {
      title: "Financial Glossary - Iter Advisors",
      description: "Clear definitions of essential financial terms for startups and SMEs.",
    },
    hero: {
      h1: "Financial Glossary",
      intro:
        "Demystify finance with our clear, practical definitions. The essential terms for running your business.",
    },
    intro: {
      paragraph:
        "Understanding financial terminology is essential for making informed decisions. Here are the terms you'll encounter as a founder or manager.",
    },
    terms: [
      {
        "slug": "bfr",
        "title": "Working capital requirement (WCR)",
        "definition": "The working capital requirement measures how much cash operations tie up. In a simple example, €40,000 in stock plus €25,000 in trade receivables less €30,000 in trade payables ties up €35,000.",
        "guide": "besoin-fonds-roulement-bfr"
      },
      {
        "slug": "burn",
        "title": "Monthly cash burn",
        "definition": "Net burn measures how much cash the business uses each month, excluding financing. Paying out €80,000 and collecting €50,000 leaves a net burn of €30,000. Separate one-off payments before using this figure in a forecast.",
        "guide": "cash-burn-runway"
      },
      {
        "slug": "cac",
        "title": "Customer acquisition cost (CAC)",
        "definition": "CAC is the cost of sales and marketing per new customer. If €20,000 in acquisition costs brings in 100 customers, CAC is €200. Allow for the time between the campaign and the sale.",
        "guide": "cac-ltv"
      },
      {
        "slug": "ltv",
        "title": "Customer lifetime value (LTV)",
        "definition": "LTV estimates the value a customer generates over the relationship. On a gross profit basis, €50 a month at an 80% gross margin for 15 months gives an LTV of €600. The estimate depends on how long customers stay.",
        "guide": "cac-ltv"
      },
      {
        "slug": "term-sheet",
        "title": "Term sheet",
        "definition": "A term sheet sets out an investor’s proposed deal terms. When comparing offers at the same valuation, check voting rights, exit terms and any exclusivity clauses."
      },
      {
        "slug": "cap-table",
        "title": "Capitalisation table (cap table)",
        "definition": "A cap table shows who owns shares in a company and in what proportions. Before a funding round, compare current ownership with a scenario in which options are exercised and convertible instruments convert into shares."
      },
      {
        "slug": "runway",
        "title": "Cash runway",
        "definition": "Runway estimates how long available cash will last. With €180,000 in cash and a steady monthly net burn of €30,000, runway is six months. Check payment dates for shortfalls that could arise sooner.",
        "guide": "cash-burn-runway"
      },
      {
        "slug": "mrr",
        "title": "Monthly recurring revenue (MRR)",
        "definition": "MRR expresses active subscriptions as a monthly amount. A €12,000 annual subscription contributes €1,000 to MRR even if the customer pays upfront. Exclude one-off setup fees.",
        "guide": "arr-mrr"
      },
      {
        "slug": "nrr",
        "title": "Net revenue retention (NRR)",
        "definition": "NRR compares recurring revenue from the same customers at the start and end of a period. If revenue moves from €100,000 to €105,000 after upgrades, downgrades and cancellations, NRR is 105%. Exclude new customers.",
        "guide": "churn-rate"
      },
      {
        "slug": "ebitda",
        "title": "EBITDA",
        "definition": "EBITDA measures earnings before interest, taxes, depreciation and amortisation. A business can report positive EBITDA and still run short of cash if customers pay late. Check outstanding invoices and collection times.",
        "guide": "ebitda"
      },
      {
        "slug": "dilution",
        "title": "Equity dilution",
        "definition": "Issuing shares can reduce an existing shareholder’s ownership percentage. A holder of 100 out of 1,000 shares owns 10%. If the company issues another 250 shares to other investors, that stake falls to 8%."
      },
      {
        "slug": "vesting",
        "title": "Vesting",
        "definition": "Vesting sets the schedule for earning rights to shares or options. Distinguish the grant date, the first vesting date and the rights already earned on the date you are reviewing.",
        "guide": "bspce-bsa"
      },
      {
        "slug": "safe",
        "title": "SAFE, BSA and BSPCE",
        "definition": "A SAFE gives an investor rights to future equity under the terms of the agreement. In France, BSA and BSPCE give holders the right to subscribe for shares under specific conditions. Model SAFE conversion and warrant exercise separately when estimating dilution.",
        "guide": "bspce-bsa"
      },
      {
        "slug": "due-diligence",
        "title": "Financial due diligence",
        "definition": "Financial due diligence checks the figures presented in a funding round or acquisition. To verify recurring revenue, an investor can reconcile active contracts with invoices and cash receipts."
      },
      {
        "slug": "kicker",
        "title": "Equity kicker",
        "definition": "Some loan agreements give the lender a right to acquire equity alongside the interest it earns. To compare two offers, estimate both the interest payable and the potential dilution if the lender exercises that right."
      },
      {
        "slug": "ltv-cac",
        "title": "LTV/CAC ratio",
        "definition": "The LTV/CAC ratio compares estimated customer value with acquisition cost. A gross profit LTV of €600 and a CAC of €200 give a ratio of 3. Also check how long it takes to recover that €200.",
        "guide": "cac-ltv"
      }
    ],
    cta: {
      title: "Need help interpreting your numbers?",
      description:
        "Talk to an Iter Advisors expert. We help you understand your financial metrics.",
      buttonText: "Book a free consultation",
      buttonHref: "/en/contact",
    },
  },
  es: {
    meta: {
      title: "Glosario Financiero - Iter Advisors",
      description: "Definiciones claras de términos financieros esenciales para startups y PMEs.",
    },
    hero: {
      h1: "Glosario Financiero",
      intro:
        "Desmitificar las finanzas con nuestras definiciones claras y prácticas. Los términos esenciales para dirigir su negocio.",
    },
    intro: {
      paragraph:
        "Entender la terminología financiera es esencial para tomar decisiones informadas. Aquí están los términos que encontrarás como fundador o gerente.",
    },
    terms: [
      {
        "slug": "bfr",
        "title": "Necesidades operativas de fondos (NOF)",
        "definition": "Las NOF miden cuánto dinero absorbe la actividad diaria. En un ejemplo simplificado, 40.000 € de existencias más 25.000 € pendientes de cobro menos 30.000 € pendientes de pago a proveedores dan unas NOF de 35.000 €.",
        "guide": "besoin-fonds-roulement-bfr"
      },
      {
        "slug": "burn",
        "title": "Cash burn mensual",
        "definition": "El consumo neto de caja mide cuánto efectivo gasta la empresa al mes, sin contar la financiación. Con pagos de 80.000 € y cobros de 50.000 €, consume 30.000 €. Separe los pagos puntuales antes de proyectar ese ritmo.",
        "guide": "cash-burn-runway"
      },
      {
        "slug": "cac",
        "title": "Coste de adquisición de clientes (CAC)",
        "definition": "El CAC divide los costes comerciales y de marketing entre los nuevos clientes captados. Si se invierten 20.000 € para captar 100 clientes, el CAC es de 200 €. Tenga en cuenta el tiempo entre la campaña y la venta.",
        "guide": "cac-ltv"
      },
      {
        "slug": "ltv",
        "title": "Valor del cliente a lo largo del tiempo (LTV)",
        "definition": "El LTV estima el valor que genera un cliente durante la relación comercial. Si factura 50 € al mes con un margen bruto del 80 % durante 15 meses, el LTV basado en el margen es de 600 €. La duración es una estimación.",
        "guide": "cac-ltv"
      },
      {
        "slug": "term-sheet",
        "title": "Term sheet o carta de intenciones",
        "definition": "La carta de intenciones recoge las condiciones que propone el inversor. Si dos ofertas coinciden en la valoración, compare los derechos de voto, las condiciones de salida y las posibles cláusulas de exclusividad."
      },
      {
        "slug": "cap-table",
        "title": "Tabla de capitalización (cap table)",
        "definition": "La tabla de capitalización muestra quién participa en la empresa y en qué proporción. Antes de una ronda, compare el reparto actual con un escenario en el que se ejerzan las opciones y se conviertan los instrumentos convertibles en acciones."
      },
      {
        "slug": "runway",
        "title": "Runway o meses de caja",
        "definition": "El runway indica cuántos meses durará la caja disponible. Con 180.000 € y un consumo neto estable de 30.000 € al mes, quedan seis meses. Revise las fechas de pago para detectar posibles tensiones antes de ese plazo.",
        "guide": "cash-burn-runway"
      },
      {
        "slug": "mrr",
        "title": "Ingresos mensuales recurrentes (MRR)",
        "definition": "El MRR expresa el valor mensual de las suscripciones activas. Una suscripción anual de 12.000 € aporta 1.000 € de MRR aunque se cobre por adelantado. Se excluyen los gastos de alta puntuales.",
        "guide": "arr-mrr"
      },
      {
        "slug": "nrr",
        "title": "Retención neta de ingresos (NRR)",
        "definition": "La NRR compara los ingresos recurrentes de los mismos clientes al principio y al final del periodo. Si pasan de 100.000 € a 105.000 € tras ampliaciones, reducciones y bajas, la NRR es del 105 %. Se excluyen los nuevos clientes.",
        "guide": "churn-rate"
      },
      {
        "slug": "ebitda",
        "title": "EBITDA",
        "definition": "El EBITDA mide el resultado antes de intereses, impuestos sobre beneficios, depreciaciones y amortizaciones. Una empresa con EBITDA positivo puede quedarse sin liquidez si sus clientes pagan tarde. Revise las facturas pendientes y los plazos de cobro.",
        "guide": "ebitda"
      },
      {
        "slug": "dilution",
        "title": "Dilución del capital",
        "definition": "Una emisión de acciones puede reducir el porcentaje de un accionista. Si conserva 100 acciones de un total de 1.000 y la empresa emite otras 250 para nuevos inversores, su participación pasa del 10 % al 8 %."
      },
      {
        "slug": "vesting",
        "title": "Vesting o consolidación de derechos",
        "definition": "El vesting establece cuándo se consolidan los derechos sobre acciones u opciones. Distinga la fecha de concesión, la primera fecha de consolidación y los derechos ya consolidados en la fecha de análisis.",
        "guide": "bspce-bsa"
      },
      {
        "slug": "safe",
        "title": "SAFE, BSA y BSPCE",
        "definition": "Un SAFE otorga al inversor derechos sobre futuras acciones según el acuerdo. En Francia, los BSA y BSPCE permiten suscribir acciones bajo determinadas condiciones. Para estimar la dilución, separe la conversión del SAFE del ejercicio de estos derechos.",
        "guide": "bspce-bsa"
      },
      {
        "slug": "due-diligence",
        "title": "Due diligence financiera",
        "definition": "La revisión financiera contrasta las cifras presentadas en una ronda o una adquisición. Para comprobar los ingresos recurrentes, un inversor puede cotejar los contratos en vigor con las facturas y los cobros."
      },
      {
        "slug": "kicker",
        "title": "Equity kicker en la deuda de riesgo",
        "definition": "Algunos contratos de financiación conceden al prestamista el derecho a participar en el capital además de cobrar intereses. Al comparar dos ofertas, estime tanto los intereses como la posible dilución si se ejerce ese derecho."
      },
      {
        "slug": "ltv-cac",
        "title": "Ratio LTV/CAC",
        "definition": "El ratio LTV/CAC compara el valor estimado de un cliente con su coste de captación. Un LTV de 600 € de margen bruto y un CAC de 200 € dan un ratio de 3. Calcule también cuánto tarda en recuperar esos 200 €.",
        "guide": "cac-ltv"
      }
    ],
    cta: {
      title: "¿Necesita ayuda para interpretar sus cifras?",
      description:
        "Consulte con un experto de Iter Advisors. Le ayudamos a entender sus métricas financieras.",
      buttonText: "Solicitar consulta gratuita",
      buttonHref: "/es/contacto",
    },
  },
};

export function getGlossaryContent(locale: Locale): GlossaryContent {
  return content[locale];
}
