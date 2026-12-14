import { getCompanyGeography } from "@/lib/company-facts";
/** French transactional pillar. Commercial facts stay shared with the pricing page. */
import { ANNEE_FONDATION, CLIENTS_ACCOMPAGNES, DELAIS, ENGAGEMENT, FORMULES, VOLUME_DAF_JOURS_MOIS } from "@/lib/content/facts";

export const DAF_PILLAR_PATH = "/daf-externalise";
export const DAF_PILLAR_PUBLISHED = "2026-05-17";
export const DAF_PILLAR_MODIFIED = "2026-12-14";
export const DAF_PILLAR_MODIFIED_LABEL = "14 décembre 2026";
export const DAF_PILLAR_TRANSLATIONS_MODIFIED = "2026-12-03";
const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/ | /g, " ");
const budget = `${fmt(FORMULES[0].prixMin)} à ${fmt(FORMULES[FORMULES.length - 1].prixMax)} € HT`;

export const dafDefinition = {
  heading: "Qu’est-ce qu’un DAF externalisé ?",
  text: "Un DAF externalisé est un directeur administratif et financier qui accompagne une entreprise sans en être salarié. Il intervient à temps partagé ou pour une mission temporaire. Avec le dirigeant, il construit le budget, suit la trésorerie et analyse la rentabilité pour décider quand investir, recruter ou chercher un financement.",
  rows: [
    ["Pour qui ?", "PME, startups et scale-ups qui ont besoin d’un directeur financier à temps partiel."],
    ["Rythme indicatif", `${VOLUME_DAF_JOURS_MOIS.min} à ${VOLUME_DAF_JOURS_MOIS.max} jours par mois selon la mission. Le forfait couvre les travaux convenus.`],
    ["Budget indicatif", `${budget} par mois pour une mission récurrente chez Iter Advisors.`],
    ["Premiers livrables", "Prévisionnel de trésorerie à 13 semaines, tableau de bord mensuel et revue avec le dirigeant."],
    ["Engagement", `Sans durée minimale, avec un préavis de ${ENGAGEMENT.preavisJours} jours.`],
  ],
} as const;

export const dafFormats = [
  ["Suivre chaque mois le budget, les marges et la trésorerie", "DAF à temps partagé", "/daf-externalise/temps-partage"],
  ["Remplacer un DAF ou assurer une passation", "DAF de transition", "/daf-externalise/transition"],
  ["Estimer l’autonomie de trésorerie et préparer une levée", "CFO externalisé pour startups", "/fractional-cfo-startups"],
  ["Analyser les écarts de marge par produit ou par client", "Contrôle de gestion externalisé", "/services/controle-de-gestion-externalise"],
  ["Anticiper les décaissements des prochaines semaines", "Prévisionnel de trésorerie", "/services/previsionnel-tresorerie"],
] as const;

export const dafPillar = {
  meta: {
    title: "DAF externalisé pour PME et startups | Iter Advisors",
    description: `Confiez votre direction financière à un DAF senior. Trésorerie, reporting et financement dès ${fmt(FORMULES[0].prixMin)} € HT/mois. ${CLIENTS_ACCOMPAGNES} entreprises accompagnées par Iter Advisors.`,
  },
  breadcrumbLabel: "DAF externalisé",
  hero: {
    h1: "DAF externalisé pour PME et startups",
    lead: "Un directeur financier senior à vos côtés, sans recruter à temps plein.",
    intro: "Chez Iter Advisors, nous vous aidons à piloter votre trésorerie, à améliorer vos marges et à préparer vos financements.",
    landmarks: [
      { label: "Budget mensuel indicatif", value: budget },
      { label: "Démarrage indicatif", value: DELAIS.missionDemarree },
      { label: "Engagement", value: `Sans durée minimale, préavis de ${ENGAGEMENT.preavisJours} jours` },
    ],
    proofs: [`${CLIENTS_ACCOMPAGNES} entreprises accompagnées depuis ${ANNEE_FONDATION}`, getCompanyGeography("fr").presence],
    cta: "Échanger avec un DAF",
  },
  nav: [
    { id: "definition", label: "Définition" },
    { id: "preuves", label: "Cas clients" },
    { id: "missions", label: "Livrables" },
    { id: "formats", label: "Choisir sa mission" },
    { id: "tarifs", label: "Tarifs" },
    { id: "methode", label: "Premier mois" },
    { id: "faq", label: "Questions" },
  ],
  needs: {
    heading: "Quand externaliser sa direction financière ?",
    intro: "Trois situations reviennent quand un dirigeant envisage de faire appel à un DAF.",
    items: [
      { title: "Les commandes augmentent et la trésorerie baisse", text: "Vous achetez vos stocks avant de livrer et vos clients paient à 60 jours. Le DAF chiffre le décalage et vérifie si vous pouvez financer la prochaine commande." },
      { title: "Le chiffre d’affaires progresse plus vite que la marge", text: "Un nouveau distributeur propose de doubler ses volumes contre une remise. Le DAF calcule ce qu’il vous reste après remises, transport et retours avant de renégocier le contrat." },
      { title: "Une banque vous demande un plan de financement", text: "Vous souhaitez ouvrir un deuxième site. Le DAF teste le montant à emprunter et votre capacité de remboursement si l’ouverture prend trois mois de retard." },
    ],
    note: "Si votre seul besoin est de tenir les comptes, commencez par votre expert-comptable. Si vous avez besoin d’un directeur financier sur place tous les jours dans la durée, envisagez un recrutement.",
  },
  missions: {
    overview: ["Pilotage : le DAF construit le budget, les prévisions et le plan de trésorerie avec le dirigeant.", "Contrôle de gestion : le DAF met en place les tableaux de bord et suit les marges.", "Trésorerie : le DAF suit le BFR et les encaissements, et prépare les échanges bancaires.", "Financement : le DAF prépare les données et les scénarios d’une levée, d’un dossier bancaire ou d’un recrutement.", "Décision : le DAF prépare les arbitrages ; les pouvoirs de signature et de paiement restent définis par les délégations convenues."],
    heading: "Quelles missions confier à un DAF externalisé ?",
    intro: "La mission s’organise autour de trois priorités : la trésorerie, la rentabilité et le financement. Le devis précise les livrables retenus, leur fréquence et les projets complémentaires, comme une levée de fonds ou une acquisition.",
    items: [
      { title: "Anticiper votre trésorerie", deliverable: "Un prévisionnel à 13 semaines qui distingue les flux connus des hypothèses : encaissements, paiements et échéances de dette. Son rythme d’actualisation est défini avec vous.", decision: "Repérer une tension à venir, préparer un échange bancaire ou choisir le calendrier d’une dépense.", href: "/services/previsionnel-tresorerie", linkLabel: "Prévisionnel de trésorerie" },
      { title: "Comprendre vos marges", deliverable: "Un reporting mensuel du résultat et des écarts au budget, avec une analyse par activité, canal, entité ou projet selon votre modèle. Les données provisoires sont identifiées.", decision: "Comprendre ce qui dégrade la rentabilité, discuter d’un prix ou revoir une dépense.", href: "/services/controle-de-gestion-externalise", linkLabel: "Contrôle de gestion externalisé" },
      { title: "Préparer votre budget et vos financements", deliverable: "Un budget ou un business plan avec plusieurs scénarios. Pour une mission de financement, les hypothèses et les pièces sont organisées dans un dossier destiné aux banques ou investisseurs.", decision: "Comparer vos trajectoires de croissance et leurs besoins de trésorerie avant de recruter, d’investir ou de solliciter un financement.", href: "/services/accompagnement-levee-de-fond", linkLabel: "Préparer une levée de fonds" },
    ],
    example: {
      heading: "Une revue mensuelle orientée vers l’action",
      intro: "Exemple de revue mensuelle, sans données client. Chaque constat débouche sur une question à examiner et une action à suivre lors de la revue suivante.",
      rows: [
        ["Encaissements décalés", "Quelles factures nécessitent une relance ?", "Responsable et échéance de relance"],
        ["Marge inférieure au budget", "Quel coût ou canal explique l’écart ?", "Analyse ciblée avant arbitrage"],
        ["Investissement envisagé", "Quel effet sur le solde de trésorerie ?", "Scénario à valider par le dirigeant"],
      ],
    },
  },
  accounting: { heading: "DAF externalisé ou expert-comptable", text: "L’expert-comptable établit les comptes et les déclarations selon sa lettre de mission. À partir de ces comptes et des données commerciales, le DAF prépare les décisions à venir. Les deux conviennent avec vous du calendrier de clôture et des chiffres à partager." },
  cases: {
    heading: "Trois missions de DAF externalisé chez nos clients",
    intro: "Les dirigeants d’Opti Digital, de Seasonly et de SolarMente nous ont confié des missions différentes.",
    items: [
      { company: "Opti Digital", title: "Financer la croissance sans ouvrir le capital", text: "Cette PME de l’adtech devait structurer sa direction financière et changer d’ERP.", takeaway: "Iter a accompagné la migration, organisé le reporting et préparé un financement non dilutif.", href: "/ressources/cas-clients/opti-digital-structuration-financement", linkLabel: "Voir la mission Opti Digital" },
      { company: "Seasonly", title: "Comprendre la marge par canal", text: "Pour cette marque de cosmétiques, la rentabilité dépend du canal de vente et des stocks à financer.", takeaway: "Iter a rapproché le suivi des marges par canal, des stocks et du besoin en fonds de roulement (BFR) pour anticiper les besoins de trésorerie.", href: "/ressources/cas-clients/seasonly-marge-par-canal-bfr", linkLabel: "Voir la mission Seasonly" },
      { company: "SolarMente", title: "Préparer une levée et une acquisition", text: "Cette cleantech préparait une levée de fonds internationale et une opération de croissance externe.", takeaway: "Iter a accompagné la préparation financière des deux opérations, puis l’intégration d’Eltex en 2024 avec les dirigeants et leurs conseils.", href: "/ressources/cas-clients/solarmente-serie-b-cleantech", linkLabel: "Voir la mission SolarMente" },
    ],
    quote: {
      text: "leur capacité à nous challenger et à nous éclairer dans nos prises de décisions stratégiques.",
      author: "Magali Quentel-Reme",
      role: "CEO et co-fondatrice, Opti Digital",
      sourceUrl: "https://trustfolio.co/profil/iter-advisors-q3yNQhXTUNc",
      sourceLabel: "Extrait du témoignage publié sur Trustfolio le 12 novembre 2025",
    },
  },
  method: {
    heading: "Le premier mois avec un DAF externalisé",
    intro: "Voici le déroulé type d’une prise de relais. Le calendrier dépend des priorités convenues, des accès et de l’état de la comptabilité.",
    steps: [
      { title: "Semaine 1. Auditer les flux et organiser la passation", text: "Nous rapprochons les soldes bancaires et faisons le point sur les échéances et les responsabilités avec votre équipe. Préparez les douze derniers mois de grand livre et de balance comptable, les relevés bancaires, les balances âgées clients et fournisseurs, les stocks si vous en avez, les contrats clés, la paie et les financements en cours." },
      { title: "Semaines 2 et 3. Prévoir la trésorerie et cartographier les risques", text: "Nous construisons un prévisionnel à 13 semaines et recensons les retards d’encaissement, les paiements sensibles et les hypothèses à vérifier. Le dirigeant sait quelles échéances surveiller et qui doit confirmer les informations manquantes." },
      { title: "Semaine 4. Présenter un premier reporting", text: "La première revue rapproche le compte de résultat, la trésorerie et quelques indicateurs choisis avec le dirigeant. Elle débouche sur des décisions, des responsables et des échéances." },
    ],
    note: "Lorsque les données demandent des reprises, il faut parfois deux à trois mois pour fiabiliser le reporting. Le budget, la marge par canal, le BFR ou les dossiers de financement viennent ensuite selon les priorités. Si vous recrutez un DAF en interne, la documentation des modèles et des procédures facilite la passation.",
    cities: getCompanyGeography("fr").summary,
  },
  pricing: {
    heading: "Quel est le tarif d’un DAF externalisé ?",
    intro: `Chez Iter Advisors, une mission récurrente coûte généralement de ${budget} par mois. Le devis précise les livrables, la fréquence des échanges et le profil qui vous accompagne.`,
    paragraphs: [
      "La formule Essentiel comprend un reporting mensuel, un prévisionnel de trésorerie et une revue financière. Le nombre d’entités, la qualité des données et la complexité des analyses font varier le budget.",
      "Une mission de transition, une levée ou une acquisition font l’objet d’un chiffrage distinct. Aucun dépassement n’est facturé sans avenant signé.",
      "Pour comparer deux offres à périmètre équivalent, consultez notre [guide pour comparer des devis de DAF externalisé](/ressources/blog/cout-daf-externalise-tarifs-prix-2026).",
    ],
    link: { href: "/daf-externalise/tarifs", label: "Consulter les formules et les tarifs détaillés" },
  },
  experts: {
    heading: "Qui assure votre direction financière chez Iter ?",
    intro: "Sébastien Doat, {{role:sebastien-doat}}, est votre interlocuteur finance. Le premier échange permet de choisir le profil adapté à votre besoin : CFO ou Finance Manager senior, avec l’appui prévu dans la formule.",
    paragraphs: [
      "Les associés supervisent les engagements et interviennent sur les sujets structurants. Le cadrage identifie qui produit le reporting, conduit la revue et relit les livrables sensibles. La connaissance partagée du dossier permet d’organiser le relais entre intervenants.",
      "L’automatisation et l’IA peuvent faciliter la collecte ou la préparation des analyses lorsqu’elles répondent à un besoin identifié. Elles ne remplacent ni le contrôle des chiffres ni la discussion avec le dirigeant. La priorité reste une information compréhensible et utilisable, avec des outils adaptés à votre équipe.",
    ],
    slugs: ["sebastien-doat", "florent-greth"],
  },
  faq: [
    { question: "Comment choisir un cabinet de DAF externalisé ?", answer: "Demandez à rencontrer la personne qui suivra votre dossier. Présentez-lui une décision à prendre ce trimestre et demandez quel livrable elle utiliserait, avec quelles données et dans quel délai. Voici [les critères pour choisir un cabinet de DAF externalisé](/ressources/blog/choisir-cabinet-daf-externalise)." },
    { question: "Dois-je changer d’expert-comptable ?", answer: "Non. Votre cabinet peut continuer à produire les comptes. Le DAF s’accorde avec lui sur les dates de transmission, le détail des écritures et les points à vérifier avant chaque revue. [Comparer les rôles du DAF et de l’expert-comptable](/ressources/blog/daf-externalise-vs-expert-comptable)." },
    { question: "Qui sera mon interlocuteur au quotidien ?", answer: "Le cadrage précise qui prépare les chiffres, anime la revue et répond à vos questions entre deux réunions. Demandez aussi quel associé supervise la mission et qui pourra prendre le relais en cas d’absence." },
    { question: "Mon DAF sera-t-il disponible en cas d’urgence ?", answer: "La disponibilité dépend du rythme convenu. Si une échéance bancaire ou une paie risque de poser problème, signalez-la dès le départ pour convenir d’un interlocuteur, du canal à utiliser et du délai de réponse attendu." },
    { question: "Comment protéger mes données financières ?", answer: "Limitez les accès aux données nécessaires à la mission. Pour suivre les soldes, un accès bancaire en lecture seule suffit. Vous gardez la décision et les autorisations de paiement, sauf délégation explicite. Précisez au contrat les règles de confidentialité et de retrait des accès." },
    { question: "Comment arrêter la mission ou recruter un DAF en interne ?", answer: `Le préavis est de ${ENGAGEMENT.preavisJours} jours. Prévoyez la restitution des fichiers, la documentation des modèles et une revue des échéances avec votre équipe ou votre futur DAF. Vérifiez ensuite que les accès ont été retirés.` },
  ],
  contact: {
    heading: "Échangeons sur votre situation",
    text: "Quelle décision devez-vous prendre et à quelle échéance ? Indiquez-nous votre priorité et l’organisation actuelle de votre équipe. Nous vous recontactons pour convenir d’un échange.",
    href: "/contact#daf",
  },
} as const;
type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? ReadonlyArray<Widen<U>> : T extends object ? { [K in keyof T]: Widen<T[K]> } : T;
export type DafPillarContent = Widen<typeof dafPillar>;
