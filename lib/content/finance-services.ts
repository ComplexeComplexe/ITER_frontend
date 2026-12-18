import { PRIORITY_FINANCE_SERVICES } from "./priority-finance-services";
import type { EditorialAuthor } from "../schemas/editorial";
import { FORMULES, MISSIONS_PONCTUELLES, VOLUME_DAF_JOURS_MOIS, ENGAGEMENT, DELAIS } from "./facts";
import { COMPANY } from "@/lib/company-facts";

const euros = (amount: number) => new Intl.NumberFormat("fr-FR").format(amount);
const recurringRange = `${euros(Math.min(...FORMULES.map(item => item.prixMin)))} à ${euros(Math.max(...FORMULES.map(item => item.prixMax)))}`;
const transition = MISSIONS_PONCTUELLES.find(item => item.nom === "DAF de transition")!;
const transitionRange = `${euros(transition.min)} à ${euros(transition.max)}`;
const volume = `${VOLUME_DAF_JOURS_MOIS.min} à ${VOLUME_DAF_JOURS_MOIS.max}`;

export interface FinanceService {
  path: string; label: string; title: string; description: string;
  headline: string; promise: string; intro: string; context: string; category: string;
  summary: [string, string][]; signals: string[]; definition: string;
  deliverables: [string, string, string][]; exampleTitle: string; example: string;
  steps: [string, string][]; scopeTitle: string; scope: string[]; budget: string;
  case?: string; proofNote?: string; author?: EditorialAuthor; areaServed?: string; faq: [string, string][]; resources: [string, string][]; related: string[];
  headings?: { need: string; deliverables: string; method: string };
  budgetHeading?: string;
  calendar?: { heading?: string; caption: string; headers: [string, string, string]; rows: [string, string, string][]; note: string };
  budgetResource?: { href: string; label: string };
  /** Sections propres à une page, rendues après « besoin » et avant « tarifs ». */
  extraSections?: { afterNeed?: FinanceExtraSection[]; beforeBudget?: FinanceExtraSection[] };
}

export interface FinanceExtraSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: [string, string][];
  table?: { caption: string; headers: string[]; rows: string[][] };
  links?: [string, string][];
}

export const FINANCE_REVIEW_DATE = "2026-09-30";
export const FINANCE_SERVICES: Record<string, FinanceService> = {
  ...PRIORITY_FINANCE_SERVICES,
  "temps-partage": {
    "path": "/daf-externalise/temps-partage",
    "label": "DAF à temps partagé",
    // Audit GSC 2026-10-17 — la refonte #153 (30 sept.) avait réduit la page de
    // 2 112 à 1 198 mots ; toutes ses requêtes ont perdu 20 à 40 places la
    // semaine du 5 oct. On rétablit title, H1 et sections, faits de facts.ts.
    "title": "DAF à temps partagé : missions et tarifs 2026",
    "description": `Un DAF à temps partagé pour piloter votre trésorerie, votre budget et vos décisions. Accompagnement de ${recurringRange} € HT/mois, selon le périmètre convenu.`,
    "headline": "DAF à temps partagé : un directeur financier dédié à votre PME",
    extraSections: {
      afterNeed: [
        {
          id: "missions",
          title: "Les missions d’un DAF à temps partagé",
          paragraphs: ["Le périmètre est choisi au cadrage parmi ces missions, puis ajusté lorsque vos priorités évoluent."],
          items: [
            ["Pilotage et tableaux de bord", "Reporting mensuel du résultat, des marges, de la trésorerie et des indicateurs propres à votre activité, avec l’analyse des écarts au budget."],
            ["Trésorerie", "Prévisionnel de trésorerie à 13 semaines, suivi des encaissements et des échéances, préparation des arbitrages de dépenses."],
            ["Budget et prévisions", "Processus budgétaire, scénarios de revenus, de charges et de recrutements, business plan à 3 à 5 ans lorsque la situation le demande."],
            ["Organisation de la fonction finance", "Calendrier de clôture avec le cabinet comptable, outils, contrôles et circuits de validation. Le DAF structure ces travaux ; il ne tient pas la comptabilité."],
            ["Financement et relations bancaires", "Dossiers bancaires, dette non dilutive, préparation d’une levée de fonds et reporting investisseurs."],
            ["Gouvernance et opérations", "Préparation des comités et des conseils ; pour les structures plus avancées, M&A et due diligence."],
          ],
        },
        {
          id: "fractional-cfo",
          title: "DAF à temps partagé ou fractional CFO : même métier ?",
          paragraphs: [
            "Oui. « DAF à temps partagé » est le terme employé dans les PME françaises ; « fractional CFO » ou « part-time CFO » est son équivalent dans les startups et les équipes internationales. Les deux désignent un directeur financier senior qui suit plusieurs entreprises, chacune de façon récurrente.",
            "La mission est la même : structurer la fonction finance, piloter la trésorerie et préparer les décisions. Le DAF de transition répond, lui, à un mandat temporaire de remplacement ou de transformation.",
          ],
          links: [["Le CFO expliqué dans le glossaire", "/ressources/glossaire/cfo"], ["Fractional CFO pour startups", "/fractional-cfo-startups"]],
        },
      ],
      beforeBudget: [
        {
          id: "limites",
          title: "Ce qu’un DAF à temps partagé ne fait pas",
          items: [
            ["Il ne remplace pas votre cabinet comptable.", "Le cabinet produit les comptes et les déclarations selon sa lettre de mission. Le DAF organise le pilotage, utilise ces informations et coordonne le calendrier ; il ne saisit pas les écritures."],
            ["Il n’est pas présent en continu.", "Les interventions sont planifiées et la disponibilité est convenue au cadrage. Un besoin de présence quotidienne relève d’un recrutement ou d’une mission de transition."],
            ["Il n’exécute pas l’opérationnel du quotidien.", "Relances clients, saisie des factures et paie restent portées par vos équipes ou vos prestataires. Le DAF les structure et les contrôle."],
          ],
          links: [["Externalisation comptable", "/services/comptabilite-externalisation"], ["DAF de transition", "/daf-externalise/transition"]],
        },
        {
          id: "cout",
          title: "Combien coûte un DAF à temps partagé en 2026 ?",
          paragraphs: [`Chez Iter, les missions récurrentes se situent entre ${recurringRange} € HT par mois, selon le périmètre et le profil mobilisé. Les volumes de jours sont des moyennes observées, pas des forfaits : le devis porte sur un périmètre de travail.`],
          table: {
            caption: "Grille Iter 2026 : budget mensuel HT et volume moyen observé",
            headers: ["Formule", "Budget mensuel HT", "Volume moyen observé", "Périmètre"],
            rows: FORMULES.map(item => [item.nom, `${euros(item.prixMin)} à ${euros(item.prixMax)} €`, item.volumeIndicatif, item.inclus]),
          },
        },
        {
          id: "demarrage",
          title: "Délais de démarrage et engagement",
          paragraphs: [
            `Votre besoin est qualifié sous ${DELAIS.qualification}, un profil vous est présenté sous ${DELAIS.profilPresente} et la mission démarre ${COMPANY.startDelayDays} jours après le premier échange. Les premiers livrables arrivent ${DELAIS.premiersLivrables}.`,
            ENGAGEMENT.formulation,
          ],
        },
      ],
    },
    headings: { need: "Quand choisir un DAF à temps partagé ?", deliverables: "DAF part time : les livrables pour piloter", method: "Comment intervient un directeur financier à temps partagé ?" },
    "promise": "Un DAF à temps partagé (ou DAF part-time) est un directeur financier qui suit une PME de façon récurrente, sans poste à temps plein.",
    "intro": `Chez Iter, ${volume} jours par mois sont un volume indicatif observé, pas un engagement de présence ni un forfait de jours. Le périmètre et la disponibilité sont convenus au devis. Le temps partagé répond à un besoin récurrent ; la transition à un mandat temporaire.`,
    "context": "temps-partage",
    "category": "Piloter dans la durée",
    "summary": [
      [
        "Pour qui",
        "PME, startups et filiales avec un besoin récurrent"
      ],
      [
        "Rythme",
        "Interventions planifiées et points de suivi"
      ],
      [
        "Budget",
        `De ${recurringRange} € HT / mois selon le périmètre`
      ]
    ],
    "signals": [
      "Le dirigeant assemble lui-même les chiffres avant chaque décision.",
      "La comptabilité est disponible, mais les prévisions et le reporting restent irréguliers.",
      "La croissance, les investisseurs ou plusieurs entités rendent le pilotage plus complexe."
    ],
    "definition": "Le temps partagé est la forme récurrente du DAF externalisé. Il associe un interlocuteur financier senior, des travaux convenus et des rendez-vous de décision. Le niveau d’intervention dépend des sujets à traiter, de la qualité des données et des compétences déjà présentes.",
    "deliverables": [
      [
        "Trésorerie",
        "Un prévisionnel, des hypothèses identifiées et un suivi des écarts.",
        "Voir les échéances et arbitrer les dépenses."
      ],
      [
        "Reporting de direction",
        "Un tableau de bord des résultats, marges et indicateurs utiles à votre activité.",
        "Comprendre ce qui évolue et pourquoi."
      ],
      [
        "Budget et décisions",
        "Des scénarios de revenus, de charges et de recrutements, documentés avec les équipes.",
        "Comparer les options avant de vous engager."
      ]
    ],
    "exampleTitle": "Ce que peut contenir votre rendez-vous finance",
    "example": "Un point sur la trésorerie à venir, une lecture du réalisé face au budget et une liste de décisions avec leurs responsables. Le reporting prépare la discussion ; la réunion se termine par des actions suivies au rendez-vous suivant.",
    calendar: {
      "heading": "Comment se passe le premier mois avec un DAF à temps partagé ?",
      "caption": "Exemple pour une PME qui hésite à verser un acompte à un fournisseur",
      "headers": [
        "Quand",
        "Travail du binôme finance",
        "Décision du dirigeant"
      ],
      "rows": [
        [
          "Semaine 1",
          "Le responsable financier rapproche les relevés bancaires des factures et recense les échéances de paie et les dettes fournisseurs.",
          "Quel solde minimum faut-il préserver pour assurer la paie ?"
        ],
        [
          "Semaine 2",
          "Le DAF examine le prévisionnel à 13 semaines avec le responsable financier. Ils repèrent le point bas de trésorerie.",
          "À quelle date peut-on verser l’acompte ?"
        ],
        [
          "Semaine 3",
          "Un client annonce un retard. Le binôme recalcule la trésorerie avec et sans cet encaissement.",
          "Faut-il fractionner le paiement ou renégocier la date avec le fournisseur ?"
        ],
        [
          "Semaine 4",
          "Le DAF présente le résultat du mois, les mouvements bancaires et les écarts avec le budget.",
          "Qui confirme les conditions au fournisseur et quand vérifier à nouveau le solde ?"
        ]
      ],
      "note": "Entre les rendez-vous, le responsable financier met à jour la trésorerie chaque semaine. Le DAF vérifie les hypothèses. Cet exemple suppose que les comptes et les relevés sont disponibles dès le départ. Le calendrier dépend de la mission."
    },
    "steps": [
      [
        "Cadrer les priorités",
        "Identifier les décisions à venir, les interlocuteurs et les sources : balances, grands livres, relevés bancaires, factures ouvertes, contrats de financement et budget. Convenir des accès, des validations et du calendrier avec le cabinet comptable."
      ],
      [
        "Installer le pilotage",
        "Rapprocher les données et documenter les informations manquantes. Selon le besoin, préparer un prévisionnel de trésorerie à treize semaines, une lecture des résultats et un suivi des anomalies. Aucun délai de mise en place n’est garanti avant d’avoir examiné les données."
      ],
      [
        "Suivre et ajuster",
        "Analyser les écarts, préparer les arbitrages et revoir le périmètre lorsque votre situation évolue."
      ]
    ],
    "scopeTitle": "Un rôle de direction, articulé avec votre équipe",
    "scope": [
      "Le DAF travaille avec le dirigeant, les responsables opérationnels et le cabinet comptable. Il organise le pilotage ; les tâches quotidiennes et les décisions restent attribuées explicitement. Un besoin de présence permanente appelle une autre organisation.",
      "Le dirigeant fixe les priorités et valide les engagements. Le DAF construit les scénarios et analyse les écarts. Le cabinet comptable produit les comptes selon sa lettre de mission ; les responsables opérationnels expliquent les commandes, stocks et échéances. Une délégation de signature ou un accès bancaire ne découle pas automatiquement de la mission.",
      "Une levée de fonds, une acquisition ou une transformation importante peut nécessiter une mission complémentaire. Les travaux inclus, le relais en cas d’absence et le traitement des urgences sont précisés au contrat."
    ],
    "budget": `Les missions récurrentes Iter se situent entre 3 000 et 8 000 € HT par mois. Les ${volume} jours mensuels sont un volume indicatif observé, pas un forfait contractuel : le devis porte sur le périmètre et le profil mobilisé. La grille détaillée permet de situer votre besoin.`,
    "case": "opti-digital-structuration-financement",
    "faq": [
      ["Qu’est-ce qu’un DAF à temps partagé ?", "Un DAF à temps partagé, ou DAF part-time, est un directeur financier qui suit une PME de façon récurrente, sans poste à temps plein."],
      ["Combien de jours par mois ?", `Chez Iter, le volume observé va de ${volume} jours par mois. Il est indicatif, pas un forfait ni un crédit de jours ; le périmètre et la disponibilité sont convenus au devis.`],
      ["DAF à temps partagé ou DAF de transition ?", "Le temps partagé répond à un besoin récurrent avec une disponibilité convenue. La transition répond à un mandat temporaire de remplacement ou de transformation, avec une sortie et une passation prévues."],
      ["Quelle différence avec un DAF externalisé ?", "DAF externalisé désigne le recours à une direction financière extérieure. Le temps partagé en est le format récurrent, avec des interventions planifiées. Une mission temporaire de transition constitue un autre format."],
      ["Faut-il changer d’expert-comptable ?", "Pas nécessairement. Le cadrage identifie les travaux du cabinet comptable, les données attendues et le rôle du DAF. Une coordination claire évite les doubles travaux."],
      ["Peut-on ensuite recruter un DAF ?", "Oui. La mission peut préparer la transmission des outils, des hypothèses et du calendrier à une personne recrutée en interne. Cette passation est à prévoir dans le périmètre."],
      ["Quel engagement est prévu ?", "La grille Iter prévoit un accompagnement mensuel sans durée minimale, résiliable avec un préavis de 30 jours. Les prestations et toute évolution de périmètre sont formalisées dans le contrat."]
    ],
    "resources": [
      [
        "Comparer les formules et tarifs",
        "/daf-externalise/tarifs"
      ],
      [
        "Comprendre les formes de DAF externalisé",
        "/daf-externalise"
      ],
      [
        "DAF externalisé ou salarié : les critères de choix",
        "/ressources/blog/daf-externalise-vs-daf-salarie"
      ]
    ],
    "related": [
      "transition",
      "controle",
      "organisation"
    ]
  },
  "transition": {
    "path": "/daf-externalise/transition",
    "label": "DAF de transition",
    "title": "DAF de transition pour PME | Iter Advisors",
    "description": `DAF de transition pour PME : remplacement, clôture et passation. Fourchette indicative : ${transitionRange} € HT/mois. Démarrage selon disponibilité.`,
    "headline": "DAF de transition pour PME",
    "promise": "Un DAF de transition, ou directeur financier de transition, prend temporairement la direction financière d’une PME pour un remplacement, une clôture ou une cession.",
    "intro": `Les priorités, les responsabilités et la passation sont prévues dès le cadrage. Un démarrage sous ${DELAIS.transitionUrgent} peut être envisagé après qualification, sous réserve de disponibilité du profil et d’accès aux informations.`,
    "context": "transition",
    "category": "Prendre le relais",
    "summary": [
      [
        "Pour qui",
        "PME et ETI face à un besoin temporaire"
      ],
      [
        "Priorité",
        "Continuité, échéances et transmission"
      ],
      [
        "Budget",
        `De ${transitionRange} € HT / mois selon le mandat`
      ]
    ],
    "signals": [
      "Votre DAF quitte l’entreprise ou s’absente pendant une période sensible.",
      "Une clôture, un financement ou un changement d’outil nécessite un pilotage renforcé.",
      "Vous recrutez une direction financière et devez organiser le relais."
    ],
    "definition": "Le management de transition finance consiste à confier temporairement le pilotage à un directeur administratif et financier de transition. Le DAF intervient sur une période et un mandat définis. Sa mission associe la prise en charge des priorités immédiates et la préparation d’une organisation durable. Le temps partagé répond, lui, à un besoin régulier de direction financière.",
    "deliverables": [
      [
        "État des lieux priorisé",
        "Un calendrier des échéances, une liste des risques et des accès à obtenir.",
        "Savoir ce qui doit être traité en premier."
      ],
      [
        "Feuille de route",
        "Des chantiers, des responsables et des points de décision suivis avec la direction.",
        "Organiser la continuité et les changements."
      ],
      [
        "Dossier de passation",
        "Les outils, procédures, hypothèses et sujets ouverts à transmettre.",
        "Permettre au successeur de reprendre le pilotage."
      ]
    ],
    headings: { need: "Quand envisager un management de transition finance ?", deliverables: "Les livrables du directeur financier de transition", method: "Directeur administratif et financier de transition : du mandat à la passation" },
    calendar: {
      heading: "Préparer la sortie dès le début du mandat",
      caption: "Jalons à définir pour une mission temporaire",
      headers: ["Jalon", "Travail à formaliser", "Validation attendue"],
      rows: [
        ["Avant la prise de fonction", "Priorités, accès, calendrier et délégations écrites", "Mandat et responsabilités approuvés par la direction"],
        ["Pendant la mission", "Échéances tenues, risques ouverts et décisions documentées", "Revue de l’avancement et ajustement du périmètre"],
        ["Avant le départ", "Dossier de passation, procédures et personnes de relais", "Reprise des outils et sujets ouverts par le successeur"],
      ],
      note: "La durée dépend du remplacement ou du chantier. Le devis fixe les jalons et les conditions d’une éventuelle prolongation ; aucun calendrier standard ne remplace l’examen de votre situation.",
    },
    "exampleTitle": "Les premiers sujets à mettre sur la table",
    "example": "Solde de trésorerie, paie, paiements sensibles, clôture, engagements bancaires et décisions en attente : la première revue situe les échéances et les responsabilités. Elle ne remplace pas un diagnostic complet lorsque des données manquent.",
    "steps": [
      [
        "Qualifier le mandat",
        "Préciser le motif, la durée envisagée, le niveau de présence et les délégations nécessaires."
      ],
      [
        "Prendre le relais",
        "Sécuriser les accès et le calendrier, prioriser les travaux et organiser les échanges avec l’équipe."
      ],
      [
        "Organiser la transmission",
        "Préparer les procédures, documenter les décisions et transmettre les points ouverts au successeur."
      ]
    ],
    "scopeTitle": "Une présence adaptée au mandat",
    "scope": [
      "Le niveau de présence et les pouvoirs de décision sont convenus avec la direction. L’intervention ne suppose pas automatiquement une délégation de signature ou un pouvoir sur les comptes bancaires.",
      "Le DAF coordonne les équipes et conseils dans son périmètre. Le traitement d’une difficulté juridique, fiscale ou d’une procédure collective relève aussi des professionnels compétents. La préparation de la sortie commence dès le cadrage."
    ],
    "budget": `Chez Iter Advisors, la fourchette indicative d’un DAF de transition est de ${transitionRange} € HT par mois, sur devis, selon la disponibilité demandée et le mandat.`,
    "faq": [
      ["DAF de transition et intérim désignent-ils la même chose ?", "La transition décrit une mission temporaire de direction financière. L’intérim, au sens du travail temporaire, désigne un cadre d’emploi avec une entreprise de travail temporaire. Le terme transition ne suffit pas à déterminer le statut contractuel : le contrat précise le cadre d’intervention, les responsabilités et la passation."],
      ["Combien de temps dure une mission de transition ?", "La durée dépend du motif du remplacement, des échéances et de la disponibilité du successeur. Elle est convenue au cadrage, avec les objectifs de sortie, les modalités de prolongation et le temps nécessaire à la passation. Aucune durée standard ne s’applique à toutes les missions."],
      [
        "Quand choisir la transition plutôt que le temps partagé ?",
        "La transition répond à une situation temporaire : remplacement, continuité ou transformation. Le temps partagé correspond à un besoin récurrent avec des interventions planifiées dans la durée."
      ],
      [
        "Pouvez-vous intervenir en urgence ?",
        "Le besoin et les disponibilités sont examinés au premier échange. Un démarrage sous 7 à 10 jours peut être envisagé selon le contexte ; aucun délai n’est garanti avant cadrage."
      ],
      [
        "Comment préparez-vous la passation ?",
        "La mission prévoit les documents, accès, procédures, hypothèses et points ouverts à transmettre. Le calendrier de passation est convenu avec le dirigeant et le successeur."
      ],
      [
        "Que préparer pour vous contacter ?",
        "Le motif du remplacement, les échéances proches, l’organisation actuelle, les outils utilisés et le niveau de présence souhaité. Les modalités de partage des documents sont convenues ensuite."
      ]
    ],
    "resources": [
      ["DAF externalisé ou DAF intérimaire : le comparatif", "/ressources/blog/daf-externalise-vs-daf-interimaire"],
      [
        "Le rôle du directeur administratif et financier",
        "/daf-externalise/metier"
      ],
      [
        "Préparer une organisation financière durable",
        "/ressources/blog/organiser-sa-direction-financiere"
      ],
      [
        "Les tarifs des missions DAF",
        "/daf-externalise/tarifs"
      ]
    ],
    "related": [
      "temps-partage",
      "tresorerie",
      "organisation"
    ]
  },
  "controle": {
    "path": "/services/controle-de-gestion-externalise",
    "label": "Contrôle de gestion externalisé",
    "title": "Contrôle de gestion externalisé pour PME : budget et marges",
    "description": "Suivez la marge par activité et comparez vos résultats au budget avec un contrôleur de gestion externalisé. Découvrez un exemple de tableau de bord mensuel.",
    "headline": "Contrôle de gestion externalisé",
    "promise": "Comprendre vos marges. Donner une suite à vos chiffres.",
    "intro": "Vos comptes disent ce qui s’est passé. Le contrôle de gestion rapproche ces résultats de vos objectifs et de l’activité réelle, pour identifier les écarts et préparer les décisions avec les responsables.",
    "context": "reporting",
    "category": "Piloter la performance",
    "headings": {
      "need": "Quand externaliser le contrôle de gestion ?",
      "deliverables": "Budget, marges et reporting : les livrables",
      "method": "Le suivi avec votre contrôleur de gestion"
    },
    "summary": [
      [
        "Votre besoin",
        "Budget, marges, coûts et indicateurs"
      ],
      [
        "Votre support",
        "Un reporting expliqué, relié aux décisions"
      ],
      [
        "Périmètre",
        "Mise en place ou suivi récurrent, sur devis"
      ]
    ],
    "signals": [
      "Vous connaissez le chiffre d’affaires, mais pas la marge par activité ou canal.",
      "Les reportings demandent beaucoup de manipulations et arrivent après les décisions.",
      "Les écarts au budget sont constatés sans explication ni responsable identifié."
    ],
    "definition": "En contrôle de gestion externalisé, votre contrôleur rapproche les ventes et les coûts pour calculer la marge par activité. En revue mensuelle, vous examinez les écarts au budget et décidez quelles dépenses ou prévisions ajuster.",
    "deliverables": [
      [
        "Tableau de bord",
        "Des indicateurs définis, une source par indicateur et une fréquence de mise à jour.",
        "Lire les résultats sans multiplier les fichiers."
      ],
      [
        "Analyse des marges",
        "Un compte de résultat par activité, produit ou canal, avec les règles de répartition.",
        "Identifier les contributions et les coûts à examiner."
      ],
      [
        "Budget et écarts",
        "Un budget, un réalisé comparable et des commentaires sur les écarts significatifs.",
        "Ajuster les actions et réviser les prévisions."
      ]
    ],
    "exampleTitle": "Exemple de trame pour une revue mensuelle",
    "example": "Résultat et marge face au budget, évolution des volumes et des prix, dépenses à analyser, décisions attendues. Chaque indicateur précise sa définition, sa source et son responsable. Cette trame est illustrative : le tableau de bord doit rester adapté à votre modèle économique.",
    "steps": [
      [
        "Choisir les questions utiles",
        "Définir les décisions, les dimensions d’analyse et les indicateurs réellement nécessaires."
      ],
      [
        "Fiabiliser le reporting",
        "Rapprocher les sources, expliciter les règles de calcul et documenter les retraitements."
      ],
      [
        "Animer la revue",
        "Expliquer les écarts avec les opérationnels et suivre les décisions jusqu’au point suivant."
      ]
    ],
    "scopeTitle": "Le lien entre comptabilité, opérations et direction",
    "scope": [
      "La comptabilité produit une base indispensable. Le contrôle de gestion organise sa lecture économique, par exemple une marge par canal ou un budget par responsable. Les deux fonctions coordonnent leur calendrier et leurs règles.",
      "L’automatisation est utile lorsque les sources et les définitions sont stables. Un tableau de bord mis à jour automatiquement conserve des contrôles, un responsable et des commentaires sur les anomalies. Un outil ne remplace pas l’analyse."
    ],
    "budget": "Le devis distingue la construction initiale du reporting et son suivi. Le nombre d’entités, les sources, les axes analytiques et la fréquence des revues déterminent le périmètre. Si le besoin inclut aussi le financement et les décisions de direction, une mission de DAF à temps partagé peut être plus adaptée.",
    "case": "seasonly-marge-par-canal-bfr",
    "faq": [
      [
        "Quels indicateurs faut-il suivre ?",
        "Ceux qui répondent à vos décisions : revenus, marge, coûts, trésorerie ou indicateurs opérationnels selon l’activité. Les définitions et les sources doivent être partagées avant de construire le tableau de bord."
      ],
      [
        "Pouvez-vous travailler avec nos outils actuels ?",
        "Le cadrage examine les exports, les accès et les limites de vos outils. Une migration n’est pas systématique ; elle se justifie par les besoins, les coûts et la capacité de l’équipe à maintenir le dispositif."
      ],
      [
        "Faut-il un reporting en temps réel ?",
        "La fréquence dépend de la décision et de la disponibilité des données. Un suivi hebdomadaire du cash ou une revue mensuelle des marges peuvent être plus pertinents qu’un affichage permanent incomplet."
      ],
      [
        "Quelle différence avec un DAF à temps partagé ?",
        "Le contrôle de gestion se concentre sur le budget, les coûts, les marges et le reporting. Le DAF couvre aussi les décisions financières transversales, la trésorerie, le financement et la coordination de la fonction finance."
      ]
    ],
    "resources": [
      [
        "Choisir les indicateurs d’un tableau de bord",
        "/ressources/blog/tableau-de-bord-financier-startup-12-kpis"
      ],
      [
        "Automatiser le reporting avec des contrôles",
        "/ressources/ia-finance/automatiser-reporting-financier"
      ],
      [
        "Suivre les échéances de trésorerie",
        "/services/previsionnel-tresorerie"
      ]
    ],
    "related": [
      "temps-partage",
      "organisation",
      "tresorerie"
    ]
  },
  "comptabilite": {
    "path": "/services/comptabilite-externalisation",
    "label": "Comptabilité externalisée",
    "title": "Comptabilité externalisée pour PME | Iter Advisors",
    "description": "Organisez votre comptabilité externalisée : collecte des pièces, clôture, outils et coordination avec votre expert-comptable. Périmètre et devis adaptés.",
    "headline": "Comptabilité externalisée",
    "promise": "Des comptes exploitables, une organisation claire.",
    "intro": "Pièces dispersées, clôture tardive, responsabilités floues : externaliser demande d’abord d’organiser les échanges. Nous vous aidons à structurer le fonctionnement comptable et son articulation avec le pilotage financier.",
    "context": "comptabilite",
    "category": "Organiser la production comptable",
    "summary": [
      [
        "Votre besoin",
        "Pièces, processus et calendrier de clôture"
      ],
      [
        "Interlocuteurs",
        "Votre équipe, Iter et le cabinet comptable"
      ],
      [
        "Budget",
        "Sur devis, selon les travaux confiés"
      ]
    ],
    "signals": [
      "Les pièces manquantes bloquent la clôture et mobilisent le dirigeant.",
      "Vous ne savez pas qui contrôle les données ni qui valide les échéances.",
      "Vos outils comptables et votre reporting ne partagent pas les mêmes informations."
    ],
    "definition": "L’externalisation comptable peut couvrir des périmètres différents. Avant de comparer les offres, il faut distinguer la collecte et la préparation des pièces, la tenue et les déclarations, la clôture, puis l’analyse des chiffres. La lettre de mission précise les travaux et le professionnel responsable de chacun.",
    "deliverables": [
      [
        "Organisation des pièces",
        "Un circuit de collecte, des accès définis et une liste de pièces manquantes.",
        "Réduire les allers-retours et suivre les points bloquants."
      ],
      [
        "Calendrier de clôture",
        "Les tâches, échéances et validations réparties entre les intervenants.",
        "Savoir quand les comptes sont disponibles et contrôlés."
      ],
      [
        "Passage au reporting",
        "Des exports rapprochés et des règles de lecture convenues avec la finance.",
        "Utiliser les comptes pour suivre l’activité."
      ]
    ],
    "exampleTitle": "Qui fait quoi dans le circuit comptable ?",
    "example": "L’équipe transmet les pièces et valide les éléments opérationnels. Le cabinet comptable réalise les travaux relevant de sa lettre de mission. Iter peut coordonner le calendrier, les contrôles de gestion et l’exploitation des chiffres. Cette répartition se précise avant le démarrage.",
    "steps": [
      [
        "Définir les responsabilités",
        "Inventorier les travaux existants, les échéances et les engagements du cabinet comptable."
      ],
      [
        "Organiser les échanges",
        "Convenir des outils, des accès, du circuit de validation et des pièces nécessaires."
      ],
      [
        "Suivre la clôture",
        "Traiter les points ouverts, vérifier la disponibilité des exports et préparer leur utilisation dans le reporting."
      ]
    ],
    "scopeTitle": "Un périmètre explicite avec votre expert-comptable",
    "scope": [
      "Les travaux de tenue, de déclaration, de révision ou d’attestation doivent être attribués au professionnel habilité dans le cadre applicable. Le devis distingue les interventions d’Iter et celles de votre cabinet comptable ou des partenaires concernés.",
      "La paie, la fiscalité particulière, les reprises historiques et la migration d’un outil ne sont pas implicitement incluses. Un changement de cabinet ou de logiciel doit prévoir la reprise des données, la continuité des obligations et les responsabilités de validation."
    ],
    "budget": "Le prix dépend des volumes, du nombre d’entités, des outils, de la qualité des pièces et des travaux confiés à chaque intervenant. Nous cadrons ces éléments avant le devis. Les honoraires du cabinet comptable et les éventuels abonnements doivent être identifiés séparément.",
    budgetResource: { href: "/ressources/blog/externalisation-comptable#grille", label: "Comparer les devis comptables" },
    "faq": [
      [
        "Dois-je changer d’expert-comptable ?",
        "Pas nécessairement. L’accompagnement peut partir de votre cabinet actuel, en clarifiant les échanges, les échéances et le rôle de chacun. Le besoin de changement s’apprécie au cadrage."
      ],
      [
        "La tenue et les déclarations sont-elles incluses ?",
        "Elles ne doivent pas être présumées incluses. La lettre de mission précise les travaux confiés au professionnel habilité et leur coût. L’organisation comptable et le pilotage financier sont des périmètres distincts."
      ],
      [
        "Pouvez-vous nous aider à changer de logiciel ?",
        "Une migration peut faire l’objet d’un chantier défini : historique à reprendre, tests, droits d’accès, validation et calendrier. Le délai dépend notamment de la qualité des données et des intervenants."
      ],
      [
        "Comment relier comptabilité et pilotage ?",
        "En convenant des dates de disponibilité, des exports, des règles analytiques et des contrôles. Le reporting peut alors utiliser une base rapprochée et expliquer les écarts utiles aux décisions."
      ]
    ],
    "resources": [
      [
        "Organiser sa direction financière",
        "/ressources/blog/organiser-sa-direction-financiere"
      ],
      [
        "Structurer les opérations financières",
        "/services/gestion-financiere-externalisee"
      ],
      [
        "Passer des comptes au contrôle de gestion",
        "/services/controle-de-gestion-externalise"
      ],
      [
        "Lettre de mission : les repères de l’Ordre des experts-comptables",
        "https://www.experts-comptables.fr/index.php/faq"
      ]
    ],
    "related": [
      "organisation",
      "controle",
      "temps-partage"
    ]
  },
  "tresorerie": {
    "path": "/services/previsionnel-tresorerie",
    "label": "Prévisionnel de trésorerie",
    "title": "Prévisionnel de trésorerie à 13 semaines | Iter Advisors",
    "description": "Construisez et suivez un prévisionnel de trésorerie à 13 semaines : encaissements, échéances, hypothèses et scénarios pour préparer vos décisions.",
    "headline": "Prévisionnel de trésorerie",
    "promise": "Voir les échéances avant qu’elles deviennent urgentes.",
    "intro": "Un solde bancaire ne dit pas ce qui reste disponible après les prochaines échéances. Un prévisionnel glissant relie les encaissements et les paiements attendus pour préparer les arbitrages avec votre équipe.",
    "context": "tresorerie",
    "category": "Anticiper le cash",
    "summary": [
      [
        "Horizon de travail",
        "13 semaines glissantes, à adapter au besoin"
      ],
      [
        "Votre support",
        "Flux attendus, hypothèses et écarts"
      ],
      [
        "Périmètre",
        "Construction et suivi définis sur devis"
      ]
    ],
    "signals": [
      "La trésorerie varie fortement entre deux points mensuels.",
      "Les dates d’encaissement restent incertaines alors que les charges sont engagées.",
      "Vous devez décider d’un recrutement, d’un achat ou d’un financement."
    ],
    "definition": "Le prévisionnel de trésorerie suit des dates et montants d’encaissement et de décaissement. Il se distingue du compte de résultat : une vente peut être comptabilisée avant son paiement. Un horizon de 13 semaines donne une lecture opérationnelle, complétée si nécessaire par des scénarios plus longs.",
    "deliverables": [
      [
        "Prévisionnel glissant",
        "Un solde de départ rapproché et les flux attendus par semaine.",
        "Identifier les périodes de tension."
      ],
      [
        "Registre des hypothèses",
        "Dates de règlement, paiements sensibles et incertitudes explicites.",
        "Voir ce qui peut modifier le scénario."
      ],
      [
        "Suivi prévu / réalisé",
        "Les écarts et leur explication, avec une actualisation régulière.",
        "Décider à partir des dernières informations."
      ]
    ],
    headings: { need: "Quand construire un prévisionnel de trésorerie ?", deliverables: "Les supports pour suivre les prochaines échéances", method: "Construire, rapprocher et actualiser le prévisionnel" },
    calendar: {
      heading: "Comment le prévisionnel éclaire une décision de paiement",
      caption: "Exemple fictif de prévisionnel glissant à 13 semaines",
      headers: ["Période", "Scénario", "Solde et seuil de sécurité"],
      rows: [
        ["Semaine 3", "Scénario de base", "219 600 €, soit 30 400 € sous le seuil de 250 000 €"],
        ["Semaine 9", "Encaissements −20 %, décaissements +10 %", "Solde négatif"],
      ],
      note: "Dans cette simulation, la direction examine le financement de créances avant d’engager un acompte fournisseur de 85 000 €. Le point bas du scénario de base reste positif, mais le scénario dégradé révèle un risque de manquer de liquidités.",
    },
    "exampleTitle": "Exemple de lecture du prévisionnel",
    "example": "Si une recette change de date, l’équipe actualise l’hypothèse et compare les soldes de chaque semaine. Elle peut tester plusieurs calendriers, puis examiner les décisions possibles avec la direction. Le prévisionnel ne transforme pas une créance incertaine en cash disponible ; le suivi du prévu face au réalisé permet d’expliquer l’écart.",
    "steps": [
      [
        "Rapprocher le point de départ",
        "Recenser les comptes bancaires, les créances, les dettes et les engagements connus."
      ],
      [
        "Construire les scénarios",
        "Sur la base d’éléments écrits, distinguer les encaissements confirmés, les probables (pondérés et décalés selon l’historique de paiement) et les incertains. Ces derniers restent hors du scénario de base."
      ],
      [
        "Actualiser et décider",
        "Le Finance Manager rapproche chaque semaine le prévu du réalisé et ajoute une semaine. Le DAF valide les hypothèses et prépare les décisions à examiner avec le dirigeant."
      ]
    ],
    "scopeTitle": "Une prévision entretenue par les bonnes personnes",
    "scope": [
      "Les équipes commerciales, achats et opérations renseignent les dates attendues. Le Finance Manager tient le modèle à jour et le DAF vérifie les hypothèses. En cas de tension, le suivi peut être rapproché.",
      "L’obtention d’un financement, les négociations avec les tiers et les décisions de paiement restent des démarches distinctes. Les options se comparent en tenant compte de leurs coûts et de leurs contraintes."
    ],
    "budget": "Le devis dépend du nombre d’entités, des banques, de la qualité des échéanciers et de la fréquence de suivi. Le prévisionnel peut être une mission dédiée ou un livrable d’un accompagnement DAF récurrent.",
    "case": "seasonly-marge-par-canal-bfr",
    "faq": [
      [
        "Pourquoi un horizon de 13 semaines ?",
        "Il permet une lecture hebdomadaire des échéances proches. L’horizon peut être complété par un budget de trésorerie plus long lorsqu’une décision d’investissement ou de financement le nécessite."
      ],
      [
        "Quels documents faut-il préparer ?",
        "Soldes bancaires, balances clients et fournisseurs, échéanciers d’emprunts, charges récurrentes, obligations connues et hypothèses commerciales. Les pièces manquantes sont identifiées."
      ],
      [
        "Quel outil faut-il utiliser ?",
        "Un fichier structuré peut suffire à certains besoins. Un outil spécialisé se justifie selon les sources, la fréquence, les contrôles et les personnes chargées de l’actualisation."
      ]
    ],
    "resources": [
      [
        "Réduire le BFR : les leviers à examiner",
        "/ressources/blog/reduire-bfr-7-leviers-actionnables"
      ],
      [
        "Comprendre les flux de trésorerie",
        "/ressources/blog/flux-de-tresorerie"
      ]
    ],
    "related": [
      "temps-partage",
      "controle",
      "organisation"
    ]
  },
  "organisation": {
    "path": "/services/gestion-financiere-externalisee",
    "label": "Organisation financière",
    "title": "Gestion financière opérationnelle pour PME | Iter Advisors",
    "description": "Structurez les opérations financières de votre entreprise : responsabilités, données, clôture et reporting. Un périmètre adapté à votre équipe.",
    "headline": "Gestion financière opérationnelle",
    "promise": "Une fonction finance qui sait qui fait quoi.",
    "intro": "Quand les fichiers, les outils et les responsabilités s’accumulent, produire les chiffres devient un projet en soi. L’accompagnement organise les opérations financières pour que votre équipe dispose d’un fonctionnement partagé.",
    "context": "organisation",
    "category": "Structurer la fonction finance",
    "summary": [
      [
        "Votre besoin",
        "Processus, données et responsabilités"
      ],
      [
        "Votre support",
        "Un calendrier et des procédures utilisables"
      ],
      [
        "Périmètre",
        "Organisation initiale et suivi sur devis"
      ]
    ],
    "signals": [
      "Les mêmes données sont ressaisies dans plusieurs fichiers.",
      "Les validations et les relances reposent sur une seule personne.",
      "La croissance ou une nouvelle entité exige une organisation plus explicite."
    ],
    "definition": "La gestion financière opérationnelle organise la circulation des données, les responsabilités et le calendrier de production des chiffres. Pour les factures, les paiements ou les rapprochements, la mission commence par identifier qui produit, qui contrôle et qui valide. Avant le démarrage, les travaux confiés à Iter et ceux conservés par votre équipe sont précisés au contrat.",
    "deliverables": [
      [
        "Répartition des rôles",
        "Une matrice des tâches, validations et responsabilités.",
        "Réduire les zones sans responsable."
      ],
      [
        "Calendrier finance",
        "Les échéances, dépendances et points de contrôle.",
        "Coordonner la production des chiffres."
      ],
      [
        "Procédures et données",
        "Des règles documentées, des accès définis et des modèles partagés.",
        "Maintenir le fonctionnement dans la durée."
      ]
    ],
    "exampleTitle": "Un processus décrit de bout en bout",
    "example": "Exemple de procédure à adapter : l’équipe transmet les pièces, la comptabilité prépare les rapprochements, le responsable finance examine les exceptions et la personne habilitée valide le reporting. Pour les paiements, les délégations et les contrôles sont documentés séparément. Cette illustration décrit une organisation, pas un cas client ni une prise en charge automatique de toutes les tâches par Iter.",
    "steps": [
      [
        "Cartographier",
        "Examiner les flux, les outils et les tâches avec les personnes qui les réalisent."
      ],
      [
        "Organiser",
        "Convenir des responsabilités, des supports et des contrôles nécessaires."
      ],
      [
        "Transmettre",
        "Tester le fonctionnement avec l’équipe, documenter et suivre les points à corriger."
      ]
    ],
    "scopeTitle": "Partir de l’équipe et des outils existants",
    "scope": [
      "Le projet ne commence pas nécessairement par un nouveau logiciel. Les irritants, la fiabilité des sources et la capacité à maintenir les processus orientent les choix.",
      "Le périmètre distingue l’organisation, la production comptable et les décisions financières. Chaque tâche externalisée doit avoir un responsable, un livrable et un mode de validation."
    ],
    "budget": "La mission est chiffrée selon les processus concernés, le nombre d’entités, les outils et le niveau d’intervention attendu. Les coûts de migration ou d’abonnement éventuels sont explicités.",
    "case": "opti-digital-structuration-financement",
    "faq": [
      [
        "Quelle différence avec le contrôle de gestion ?",
        "L’organisation financière porte sur les opérations, les données et les responsabilités. Le contrôle de gestion utilise ces données pour analyser les coûts, les marges et les écarts au budget."
      ],
      [
        "Faut-il remplacer nos outils ?",
        "Pas automatiquement. La cartographie permet de décider si les outils existants suffisent, s’ils peuvent être mieux articulés ou si un changement se justifie."
      ],
      [
        "Peut-on automatiser certains travaux ?",
        "Oui, après clarification des sources, des règles et des contrôles. Le projet doit prévoir les exceptions, la maintenance et la validation humaine des résultats."
      ]
    ],
    "resources": [
      [
        "Organiser sa direction financière",
        "/ressources/blog/organiser-sa-direction-financiere"
      ],
      [
        "Automatiser le reporting financier",
        "/ressources/ia-finance/automatiser-reporting-financier"
      ]
    ],
    "related": [
      "comptabilite",
      "controle",
      "temps-partage"
    ]
  },
  "levee": {
    "path": "/services/accompagnement-levee-de-fond",
    "label": "Levée de fonds",
    "title": "Accompagnement levée de fonds | Iter Advisors",
    "description": "Préparez les finances de votre levée : modèle financier, data room et réponses aux investisseurs. Livrables et calendrier définis selon votre projet.",
    "headline": "Accompagnement à la levée de fonds",
    "promise": "Des hypothèses expliquées. Un dossier financier cohérent.",
    "intro": "Le DAF traduit votre projet en scénarios financiers et organise les données attendues par les investisseurs. Le dirigeant porte le projet ; la recherche d’investisseurs est un mandat distinct.",
    "context": "levee",
    "category": "Préparer une opération",
    "summary": [
      [
        "Votre besoin",
        "Modèle, besoin de financement et data room"
      ],
      [
        "Votre support",
        "Des chiffres rapprochés et des hypothèses documentées"
      ],
      [
        "Budget",
        "Mission ponctuelle ou complément sur devis"
      ]
    ],
    "signals": [
      "Votre projet doit être traduit en besoin de financement.",
      "Les chiffres du modèle, du reporting et du dossier investisseurs divergent.",
      "Les questions financières mobilisent l’équipe sans coordination."
    ],
    "definition": "L’accompagnement décrit ici porte sur la préparation et le suivi financiers. Le modèle, les scénarios et la data room permettent d’expliquer les chiffres et les incertitudes. La mission ne garantit ni montant levé, ni valorisation, ni date de closing.",
    "deliverables": [
      [
        "Modèle financier",
        "Revenus, charges, recrutements et trésorerie reliés aux hypothèses du projet.",
        "Situer le besoin de financement."
      ],
      [
        "Data room financière",
        "Des pièces organisées et des chiffres rapprochés avec les comptes.",
        "Faciliter la lecture et les vérifications."
      ],
      [
        "Réponses financières",
        "Un suivi des questions et des éléments préparés avec l’équipe.",
        "Garder une information cohérente pendant les échanges."
      ]
    ],
    "exampleTitle": "Rendre une hypothèse discutable",
    "example": "Une accélération commerciale implique des dépenses et des recrutements. Le modèle relie ces choix au cash et teste un décalage des revenus ou du financement, pour que le dirigeant puisse comparer les options.",
    "steps": [
      [
        "Cadrer la préparation",
        "Préciser le stade, les échéances, les données disponibles et les intervenants."
      ],
      [
        "Construire le dossier",
        "Documenter les hypothèses, rapprocher les chiffres et organiser les documents financiers."
      ],
      [
        "Accompagner les échanges",
        "Préparer les réponses et mettre à jour les scénarios ; organiser le reporting après opération si prévu."
      ]
    ],
    "scopeTitle": "DAF, dirigeant et leveur : des rôles complémentaires",
    "scope": [
      "Le dirigeant porte le projet et décide des conditions acceptables. Le DAF prépare et explique les chiffres. Un leveur mandaté peut prendre en charge la recherche et l’approche d’investisseurs selon son contrat.",
      "Les mises en relation éventuelles, les échanges et les responsabilités sont précisés au cadrage. Les aspects juridiques et fiscaux sont examinés avec les conseils compétents dans leurs propres missions."
    ],
    "budget": "Le devis dépend de la maturité du modèle, des données, du nombre d’entités et des échanges attendus. Il précise les livrables et le calendrier de travail. Le calendrier du financement dépend aussi des investisseurs et des négociations.",
    "case": "solarmente-serie-b-cleantech",
    "faq": [
      [
        "Êtes-vous leveurs de fonds ?",
        "Le service décrit ici est la préparation et le suivi financiers. La recherche d’investisseurs relève du dirigeant ou d’un leveur mandaté. Les mises en relation éventuelles sont définies au cadrage."
      ],
      [
        "Que faut-il préparer pour le premier échange ?",
        "Les comptes et reporting disponibles, la trésorerie, les échéanciers de dette et les hypothèses du projet. Les modalités sécurisées de partage sont convenues ensuite."
      ],
      [
        "L’accompagnement continue-t-il après la levée ?",
        "Si le mandat le prévoit, il peut inclure l’actualisation du budget, le suivi du cash et le reporting destiné aux investisseurs."
      ]
    ],
    "resources": [
      ["Préparer les étapes d’une levée", "/ressources/blog/levee-de-fonds-guide"],
      ["Examiner les clauses d’un term sheet", "/ressources/blog/term-sheet-negocier-clauses-cles"],
      ["Comprendre les instruments BSPCE et BSA", "/ressources/glossaire/bspce-bsa"],
      [
        "Préparer les pièces de due diligence",
        "/ressources/blog/checklist-due-diligence-levee-de-fonds"
      ],
      [
        "Suivre le cash burn et le runway",
        "/ressources/blog/cash-burn-calculer-runway-anticiper-levee"
      ]
    ],
    "related": [
      "due-diligence",
      "tresorerie",
      "temps-partage"
    ]
  },
  "due-diligence": {
    "path": "/services/ma-due-diligence",
    "label": "M&A et due diligence",
    "title": "M&A et due diligence financière | Iter Advisors",
    "description": "Préparez une acquisition, une cession ou une levée : résultats, dette, BFR et scénarios. Analyses, livrables et honoraires définis sur devis.",
    "headline": "M&A et due diligence financière",
    "promise": "Éclairer une opération avec des données examinées.",
    "intro": "Acquéreur, dirigeant ou cédant : nous vous aidons à organiser et analyser les informations financières utiles à votre opération. Le mandat distingue la préparation du dossier, la revue financière et les travaux des autres conseils.",
    "context": "due-diligence",
    "category": "Préparer une opération",
    "summary": [
      [
        "Votre besoin",
        "Acquisition, cession ou préparation de dossier"
      ],
      [
        "Votre support",
        "Analyses, questions et points ouverts"
      ],
      [
        "Budget",
        "Selon les travaux et destinataires, sur devis"
      ]
    ],
    "signals": [
      "Vous devez comprendre les résultats et les engagements d’une cible.",
      "Vous préparez une data room et les réponses aux demandes financières.",
      "Une acquisition exige d’organiser le reporting et les responsabilités après l’opération."
    ],
    "definition": "Côté vendeur, la préparation organise les pièces et explique les comptes. Côté acquéreur, la revue financière examine les résultats, la dette, le BFR et les hypothèses. Préparer le dossier ne remplace pas une due diligence indépendante.",
    "deliverables": [
      [
        "Analyse des résultats",
        "Rapprochements, éléments récurrents ou ponctuels et retraitements documentés.",
        "Comprendre les chiffres présentés."
      ],
      [
        "Cash, dette et BFR",
        "Échéanciers, saisonnalité et engagements identifiés.",
        "Examiner les besoins et questions à approfondir."
      ],
      [
        "Synthèse de revue",
        "Questions, hypothèses, données manquantes et points à traiter avec les conseils.",
        "Préparer les arbitrages et la suite des travaux."
      ]
    ],
    "exampleTitle": "Un point ouvert reste visible",
    "example": "Un chiffre non rapproché, une créance ancienne ou une hypothèse non justifiée n’est pas transformé en certitude. La synthèse indique la question, les pièces attendues et l’interlocuteur qui doit la traiter.",
    "steps": [
      [
        "Définir le mandat",
        "Préciser l’opération, les destinataires, les données accessibles et les analyses attendues."
      ],
      [
        "Examiner et documenter",
        "Rapprocher les informations, analyser les points convenus et organiser les questions."
      ],
      [
        "Restituer et transmettre",
        "Présenter les constats et leurs limites, puis organiser les travaux complémentaires ou l’intégration."
      ]
    ],
    "scopeTitle": "Une analyse financière avec des limites explicites",
    "scope": [
      "Les domaines juridiques, fiscaux et sociaux sont traités avec les conseils compétents. Les destinataires, responsabilités et conditions d’usage des livrables sont définis dans le mandat.",
      "Une valorisation repose sur des méthodes et des hypothèses à expliciter. Le prix, la négociation et le succès de l’opération ne sont pas garantis par la revue."
    ],
    "budget": "Les honoraires et le calendrier dépendent du périmètre, des entités, des documents disponibles et des échanges attendus. Une préparation de data room, une revue acquéreur et une intégration sont des travaux distincts à chiffrer.",
    "case": "solarmente-serie-b-cleantech",
    "faq": [
      [
        "Préparation et due diligence sont-elles la même mission ?",
        "Non. Préparer le dossier consiste à organiser et expliquer les informations. Une revue indépendante examine ces informations pour ses destinataires selon un mandat propre."
      ],
      [
        "Pouvez-vous intervenir côté acquéreur ?",
        "Le périmètre peut couvrir la revue financière des données disponibles de la cible, les points de vigilance et les analyses utiles aux négociations. Les conditions d’intervention sont définies au cadrage."
      ],
      [
        "Quels documents sont nécessaires ?",
        "Comptes, reporting, échéanciers, données clients et fournisseurs, prévisions et pièces justifiant les principaux postes. La liste est adaptée à l’opération et au mandat."
      ]
    ],
    "resources": [
      [
        "La checklist de due diligence",
        "/ressources/blog/checklist-due-diligence-levee-de-fonds"
      ],
      [
        "Préparer la finance d’une levée de fonds",
        "/services/accompagnement-levee-de-fond"
      ]
    ],
    "related": [
      "levee",
      "organisation",
      "transition"
    ]
  }
};

export function getFinanceServiceByPath(path: string) {
  return Object.values(FINANCE_SERVICES).find(service => service.path === path);
}
