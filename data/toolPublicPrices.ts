/** Public prices read on official publisher pages on 28 November 2026. Nothing estimated; "Sur devis" when no price is published. */
export interface PublicPlan { name: string; price: string; scope: string; }
export interface PublicPricing { entry: string; summary: string; plans: PublicPlan[]; }
export const PUBLIC_PRICES_CHECKED_AT = "2026-11-28";
export const TOOL_PUBLIC_PRICES: Record<string, PublicPricing> = {
  "pennylane": {
    "entry": "Dès 7 € HT/mois (1 utilisateur)",
    "summary": "Au 28 novembre 2026, Pennylane affiche quatre formules pour un utilisateur : Starter à 7 €, Basique à 14 €, Essentiel à 24 € et Premium à 79 € HT par mois, avec 15 jours d’essai gratuit. Le prix augmente avec le nombre d’utilisateurs ; la formule Collaboratif est facturée par le cabinet comptable.",
    "plans": [
      {
        "name": "Starter",
        "price": "7 € HT/mois",
        "scope": "Facturation, cartes, paiements fournisseurs et synchronisation bancaire ; compte pro Pennylane requis"
      },
      {
        "name": "Basique",
        "price": "14 € HT/mois",
        "scope": "Starter, plus acomptes et facturation avancée"
      },
      {
        "name": "Essentiel",
        "price": "24 € HT/mois",
        "scope": "Basique, plus relances automatiques, notes de frais, prévisionnel de trésorerie et API"
      },
      {
        "name": "Premium",
        "price": "79 € HT/mois",
        "scope": "Essentiel, plus module comptable, tableaux de bord personnalisés et télédéclarations EDI"
      }
    ]
  },
  "qonto": {
    "entry": "Dès 9 € HT/mois (indépendants), 49 € HT/mois (PME)",
    "summary": "Au 28 novembre 2026, Qonto affiche trois forfaits pour indépendants (9 €, 19 € et 39 € HT par mois) et trois pour les TPE et PME (49 €, 109 € et 199 € HT par mois), sur la base d’un abonnement annuel, avec un mois d’essai gratuit. La facturation mensuelle est disponible.",
    "plans": [
      {
        "name": "Basic (indépendants)",
        "price": "9 € HT/mois",
        "scope": "Facturé 108 € par an ; 30 virements par mois"
      },
      {
        "name": "Smart (indépendants)",
        "price": "19 € HT/mois",
        "scope": "Facturé 228 € par an ; accès comptable, 100 virements par mois"
      },
      {
        "name": "Premium (indépendants)",
        "price": "39 € HT/mois",
        "scope": "Facturé 468 € par an ; support prioritaire, 200 virements par mois"
      },
      {
        "name": "Essential (TPE et PME)",
        "price": "49 € HT/mois",
        "scope": "Facturé 588 € par an"
      },
      {
        "name": "Business (TPE et PME)",
        "price": "109 € HT/mois",
        "scope": "Facturé 1 308 € par an"
      },
      {
        "name": "Enterprise (TPE et PME)",
        "price": "199 € HT/mois",
        "scope": "Facturé 2 388 € par an"
      }
    ]
  },
  "revolut-business": {
    "entry": "Dès 10 €/mois",
    "summary": "Au 28 novembre 2026, Revolut Business affiche trois abonnements : Basique à 10 €, Grow à 35 € et Scale à 125 € par mois, puis Enterprise sur demande. L’outil de gestion des dépenses est facturé 8 € par personne et par mois, et des frais s’appliquent au-delà des quotas de virements et de change.",
    "plans": [
      {
        "name": "Basique",
        "price": "10 €/mois",
        "scope": "10 virements domestiques sans frais par mois ; change au taux interbancaire jusqu’à 1 000 €"
      },
      {
        "name": "Grow",
        "price": "35 €/mois",
        "scope": "100 virements domestiques et 5 internationaux sans frais ; factures et approbations personnalisées"
      },
      {
        "name": "Scale",
        "price": "125 €/mois",
        "scope": "1 000 virements domestiques et 25 internationaux sans frais ; change jusqu’à 60 000 €"
      },
      {
        "name": "Enterprise",
        "price": "Sur demande",
        "scope": "Abonnement personnalisé"
      }
    ]
  },
  "pleo": {
    "entry": "Dès 8 € par utilisateur/mois",
    "summary": "Au 28 novembre 2026, Pleo affiche trois formules facturées par utilisateur et par mois : Start à 8 €, Build à 14 € et Optimise à 18 €. Build et Optimise sont facturées annuellement, avec trois utilisateurs minimum. La page ne précise pas si ces prix sont hors taxes.",
    "plans": [
      {
        "name": "Start",
        "price": "8 € par utilisateur/mois",
        "scope": "Facturation mensuelle, un administrateur ; cartes, factures et notes de frais"
      },
      {
        "name": "Build",
        "price": "14 € par utilisateur/mois",
        "scope": "Facturation annuelle, trois utilisateurs minimum ; remboursements, indemnités kilométriques et workflows d’approbation"
      },
      {
        "name": "Optimise",
        "price": "18 € par utilisateur/mois",
        "scope": "Facturation annuelle, trois utilisateurs minimum ; budgets, cashback et gestion avancée des fournisseurs"
      }
    ]
  },
  "payfit": {
    "entry": "Dès 20 € par collaborateur/mois + abonnement",
    "summary": "Au 28 novembre 2026, PayFit affiche trois offres à 20 €, 27 € et 32 € par collaborateur et par mois, auxquelles s’ajoute un abonnement mensuel HT qui dépend de l’effectif (49 € de 1 à 3 collaborateurs, 129 € de 16 à 24). Pour trois collaborateurs, la page affiche un total de 109 € par mois sur l’offre Paie.",
    "plans": [
      {
        "name": "Paie",
        "price": "20 € par collaborateur/mois",
        "scope": "Paie produite par les experts PayFit, déclarations sociales et écritures comptables"
      },
      {
        "name": "Paie avancée",
        "price": "27 € par collaborateur/mois",
        "scope": "Paie, plus planning, gestion avancée des absences, temps et activités"
      },
      {
        "name": "RH+",
        "price": "32 € par collaborateur/mois",
        "scope": "Paie avancée, plus documents RH, signature électronique et API"
      },
      {
        "name": "Abonnement mensuel",
        "price": "De 29 € à 129 € HT/mois",
        "scope": "Selon l’effectif : 49 € de 1 à 3 collaborateurs, 79 € de 4 à 9, 99 € de 10 à 15, 129 € de 16 à 24 ; 29 € par établissement supplémentaire"
      }
    ]
  },
  "lucca": {
    "entry": "Par module, dès 3,11 € HT par collaborateur/mois",
    "summary": "Au 28 novembre 2026, Lucca publie un estimateur par module pour plus de 100 collaborateurs : par exemple 3,11 € HT par collaborateur et par mois pour les absences, 3,21 € pour le socle RH et 5,81 € par déclarant pour les frais professionnels. Lucca précise que cette estimation n’est pas un devis et n’inclut pas les frais de mise en place.",
    "plans": [
      {
        "name": "Absences",
        "price": "3,11 € HT par collaborateur/mois",
        "scope": "Estimation éditeur pour plus de 100 collaborateurs, hors mise en place"
      },
      {
        "name": "Socle RH",
        "price": "3,21 € HT par collaborateur/mois",
        "scope": "Estimation éditeur pour plus de 100 collaborateurs, hors mise en place"
      },
      {
        "name": "Performance",
        "price": "3,97 € HT par collaborateur/mois",
        "scope": "Estimation éditeur pour plus de 100 collaborateurs, hors mise en place"
      },
      {
        "name": "Frais professionnels",
        "price": "5,81 € HT par déclarant/mois",
        "scope": "Estimation éditeur pour plus de 100 collaborateurs, hors mise en place"
      }
    ]
  },
  "factorial": {
    "entry": "Dès 2,9 € par utilisateur/mois, sur mesure",
    "summary": "Au 28 novembre 2026, Factorial affiche un prix d’appel à partir de 2,9 € par mois et par utilisateur, tandis que le titre de la même page mentionne 6,5 €. Les formules sont construites sur mesure après démonstration : demandez un devis écrit par module.",
    "plans": [
      {
        "name": "Plan sur mesure",
        "price": "À partir de 2,9 € par utilisateur/mois",
        "scope": "Prix d’appel affiché ; le titre de la même page indique 6,5 € par utilisateur/mois"
      }
    ]
  },
  "equify": {
    "entry": "Dès 500 € par an (20 titulaires)",
    "summary": "Au 28 novembre 2026, Equify affiche une formule Starter à 500 € par an pour 20 titulaires actifs au maximum ; les formules Essential, Business et Enterprise sont sur devis. Ces tarifs annuels sont indiqués en vigueur au 1er juin 2026.",
    "plans": [
      {
        "name": "Starter",
        "price": "500 € par an",
        "scope": "Jusqu’à 20 titulaires actifs, 200 opérations et 10 signatures électroniques par an"
      },
      {
        "name": "Essential",
        "price": "Sur devis",
        "scope": "Jusqu’à 50 titulaires actifs"
      },
      {
        "name": "Business",
        "price": "Sur devis",
        "scope": "Jusqu’à 100 titulaires actifs"
      },
      {
        "name": "Enterprise",
        "price": "Sur devis",
        "scope": "Plus de 100 titulaires actifs"
      }
    ]
  },
  "okimia": {
    "entry": "Dès 69 € HT/mois",
    "summary": "Au 28 novembre 2026, Okimia (ex-Fygr) affiche deux formules : Starter à 69 € HT par mois, jusqu’à 2 M€ de chiffre d’affaires, et Pro à 104 € HT par mois, jusqu’à 5 M€ ; l’offre Entreprise est sur devis. La page propose une facturation mensuelle ou annuelle et 7 jours d’essai gratuit.",
    "plans": [
      {
        "name": "Starter",
        "price": "69 € HT/mois",
        "scope": "TPE et start-up jusqu’à 2 M€ de chiffre d’affaires ; 356 € d’économie annuelle indiquée"
      },
      {
        "name": "Pro",
        "price": "104 € HT/mois",
        "scope": "PME mono-entité jusqu’à 5 M€ de chiffre d’affaires ; 536 € d’économie annuelle indiquée"
      },
      {
        "name": "Entreprise",
        "price": "Sur devis",
        "scope": "PME multi-entités ou à partir de 5 M€ de chiffre d’affaires"
      }
    ]
  },
  "payhawk": {
    "entry": "Sur devis ; Growth Program à 149 €/mois",
    "summary": "Au 28 novembre 2026, Payhawk construit son prix à partir d’un socle de modules, d’une part variable selon l’usage et d’options. Seul le Growth Program affiche un montant : 149 € par mois pendant 24 mois.",
    "plans": [
      {
        "name": "Growth Program",
        "price": "149 €/mois pendant 24 mois",
        "scope": "Offre affichée par l’éditeur ; conditions d’éligibilité à vérifier"
      },
      {
        "name": "Socle, usage et modules",
        "price": "Sur devis",
        "scope": "Modules Travel, Cards & Expenses, Accounts Payable et Procurement ; part variable selon l’usage"
      }
    ]
  },
  "power-bi": {
    "entry": "Pro à 12,10 € HT par utilisateur/mois",
    "summary": "Au 28 novembre 2026, Microsoft affiche Power BI Pro à 12,10 € HT et Premium par utilisateur à 20,80 € HT par utilisateur et par mois, en paiement annuel, avec un compte gratuit sans partage. Microsoft précise que ces prix sont indicatifs.",
    "plans": [
      {
        "name": "Compte gratuit",
        "price": "Gratuit",
        "scope": "Sans publication ni partage des rapports"
      },
      {
        "name": "Power BI Pro",
        "price": "12,10 € HT par utilisateur/mois",
        "scope": "Paiement annuel"
      },
      {
        "name": "Premium par utilisateur",
        "price": "20,80 € HT par utilisateur/mois",
        "scope": "Paiement annuel"
      },
      {
        "name": "Embedded et capacité Fabric",
        "price": "Variable",
        "scope": "Selon la capacité réservée ou consommée"
      }
    ]
  },
  "carta": {
    "entry": "Gratuit jusqu’à 25 parties prenantes, puis sur devis",
    "summary": "Au 28 novembre 2026, Carta propose une formule Launch gratuite jusqu’à 25 parties prenantes et 1 M$ levés ; les formules Build, Grow et Scale ne publient pas de prix.",
    "plans": [
      {
        "name": "Launch",
        "price": "Gratuit",
        "scope": "Jusqu’à 25 parties prenantes et 1 M$ levés"
      },
      {
        "name": "Build, Grow et Scale",
        "price": "Sur devis",
        "scope": "Prix non publiés : contact commercial"
      }
    ]
  },
  "upflow": {
    "entry": "Sur devis ; offre Discover gratuite",
    "summary": "Au 28 novembre 2026, Upflow propose une offre Discover gratuite ; les formules Starter à Entreprise sont sur devis selon le chiffre d’affaires facturé. L’option Upflow Payments affiche 390 $ par mois, hors taxes, plus des frais par transaction.",
    "plans": [
      {
        "name": "Discover",
        "price": "Gratuit",
        "scope": "Tableau de bord et indicateurs"
      },
      {
        "name": "Starter à Entreprise",
        "price": "Sur devis",
        "scope": "Selon le chiffre d’affaires facturé annuel, de 10 M$ à plus de 100 M$"
      },
      {
        "name": "Upflow Payments",
        "price": "390 $ par mois",
        "scope": "Option de paiement, hors taxes, plus frais par transaction"
      }
    ]
  },
  "agicap": {
    "entry": "Sur devis (aucun prix publié)",
    "summary": "Au 28 novembre 2026, Agicap ne publie pas de prix : l’offre est construite sur mesure selon le chiffre d’affaires et les modules retenus.",
    "plans": []
  },
  "spendesk": {
    "entry": "Abonnement fixe + frais variables, sur devis",
    "summary": "Au 28 novembre 2026, Spendesk ne publie pas de montant : sa page tarifs décrit un abonnement mensuel fixe d’accès à la plateforme, des frais variables selon les transactions et des modules complémentaires, avec un nombre d’utilisateurs illimité.",
    "plans": []
  },
  "kyriba": {
    "entry": "Sur devis (aucun prix publié)",
    "summary": "Au 28 novembre 2026, Kyriba ne publie pas de prix sur son site : le tarif se fixe après une démonstration et un cadrage du périmètre.",
    "plans": []
  },
  "leanpay": {
    "entry": "Sur devis, frais d’intégration uniques",
    "summary": "Au 28 novembre 2026, LeanPay ne publie pas de montant : abonnement mensuel sans engagement ou annuel avec jusqu’à deux mois offerts, licences utilisateurs illimitées et frais d’intégration facturés une seule fois.",
    "plans": []
  },
  "silae": {
    "entry": "Via un partenaire (aucun prix publié)",
    "summary": "Au 28 novembre 2026, Silae ne publie pas de prix : la solution est distribuée par des partenaires, qui fixent le tarif de la licence et de la production de paie.",
    "plans": []
  },
  "cegid-loop": {
    "entry": "À confirmer auprès de Cegid (aucun prix publié)",
    "summary": "Au 28 novembre 2026, Cegid ne publie pas de prix pour Cegid Loop sur sa page consacrée aux cabinets comptables.",
    "plans": []
  }
};
export const TOOL_SEO_TITLES: Record<string, string> = {
  "pennylane": "Avis Pennylane 2026 : tarifs et retour d’un CFO",
  "agicap": "Avis Agicap 2026 : tarifs, points forts et limites",
  "spendesk": "Avis Spendesk 2026 : tarifs, points forts et limites",
  "payfit": "Avis PayFit 2026 : tarifs, points forts et limites",
  "sage": "Avis Sage 2026 : tarifs, points forts et limites",
  "cegid-loop": "Avis Cegid Loop 2026 : tarifs, points forts et limites",
  "okimia": "Avis Okimia 2026 : tarifs, points forts et limites",
  "pleo": "Avis Pleo 2026 : tarifs, points forts et limites",
  "silae": "Avis Silae 2026 : tarifs, points forts et limites",
  "lucca": "Avis Lucca 2026 : tarifs, points forts et limites",
  "qonto": "Avis Qonto 2026 : tarifs, points forts et limites",
  "revolut-business": "Avis Revolut Business 2026 : tarifs, points forts et limites",
  "payhawk": "Avis Payhawk 2026 : tarifs, points forts et limites",
  "kyriba": "Avis Kyriba 2026 : tarifs, points forts et limites",
  "power-bi": "Avis Power BI 2026 : tarifs, points forts et limites",
  "upflow": "Avis Upflow 2026 : tarifs, points forts et limites",
  "leanpay": "Avis LeanPay 2026 : tarifs, points forts et limites",
  "factorial": "Avis Factorial 2026 : tarifs, points forts et limites",
  "carta": "Avis Carta 2026 : tarifs, points forts et limites",
  "equify": "Avis Equify 2026 : tarifs, points forts et limites"
};
export const TOOL_SEO_DESCRIPTIONS: Record<string, string> = {
  "pennylane": "Avis et tarifs Pennylane 2026 : dès 7 € HT/mois. Retour de Florent Greth, utilisateur depuis février 2024 : clôture, reporting sur Excel, stocks. Iter est partenaire.",
  "agicap": "Avis Agicap par un DAF : tarifs au 28 novembre 2026 (sur devis (aucun prix publié)), points forts, limites, intégrations et alternatives pour PME et startups.",
  "spendesk": "Avis Spendesk par un DAF : tarifs au 28 novembre 2026 (abonnement fixe + frais variables, sur devis), points forts, limites, intégrations et alternatives pour PME et startups.",
  "payfit": "Avis PayFit par un DAF : tarifs au 28 novembre 2026 (dès 20 € par collaborateur/mois + abonnement), points forts, limites, intégrations et alternatives pour PME et startups.",
  "cegid-loop": "Avis Cegid Loop par un DAF : tarifs au 28 novembre 2026 (à confirmer auprès de Cegid (aucun prix publié)), points forts, limites, intégrations et alternatives pour PME et startups.",
  "okimia": "Avis Okimia par un DAF : tarifs au 28 novembre 2026 (dès 69 € HT/mois), points forts, limites, intégrations et alternatives pour PME et startups.",
  "pleo": "Avis Pleo par un DAF : tarifs au 28 novembre 2026 (dès 8 € par utilisateur/mois), points forts, limites, intégrations et alternatives pour PME et startups.",
  "silae": "Avis Silae par un DAF : tarifs au 28 novembre 2026 (via un partenaire (aucun prix publié)), points forts, limites, intégrations et alternatives pour PME et startups.",
  "lucca": "Avis Lucca par un DAF : tarifs au 28 novembre 2026 (par module, dès 3,11 € HT par collaborateur/mois), points forts, limites, intégrations et alternatives pour PME et startups.",
  "qonto": "Avis Qonto par un DAF : tarifs au 28 novembre 2026 (dès 9 € HT/mois (indépendants), 49 € HT/mois (PME)), points forts, limites, intégrations et alternatives pour PME et startups.",
  "revolut-business": "Avis Revolut Business par un DAF : tarifs au 28 novembre 2026 (dès 10 €/mois), points forts, limites, intégrations et alternatives pour PME et startups.",
  "payhawk": "Avis Payhawk par un DAF : tarifs au 28 novembre 2026 (sur devis ; Growth Program à 149 €/mois), points forts, limites, intégrations et alternatives pour PME et startups.",
  "kyriba": "Avis Kyriba par un DAF : tarifs au 28 novembre 2026 (sur devis (aucun prix publié)), points forts, limites, intégrations et alternatives pour PME et startups.",
  "power-bi": "Avis Power BI par un DAF : tarifs au 28 novembre 2026 (pro à 12,10 € HT par utilisateur/mois), points forts, limites, intégrations et alternatives pour PME et startups.",
  "upflow": "Avis Upflow par un DAF : tarifs au 28 novembre 2026 (sur devis ; offre Discover gratuite), points forts, limites, intégrations et alternatives pour PME et startups.",
  "leanpay": "Avis LeanPay par un DAF : tarifs au 28 novembre 2026 (sur devis, frais d’intégration uniques), points forts, limites, intégrations et alternatives pour PME et startups.",
  "factorial": "Avis Factorial par un DAF : tarifs au 28 novembre 2026 (dès 2,9 € par utilisateur/mois, sur mesure), points forts, limites, intégrations et alternatives pour PME et startups.",
  "carta": "Avis Carta par un DAF : tarifs au 28 novembre 2026 (gratuit jusqu’à 25 parties prenantes, puis sur devis), points forts, limites, intégrations et alternatives pour PME et startups.",
  "equify": "Avis Equify par un DAF : tarifs au 28 novembre 2026 (dès 500 € par an (20 titulaires)), points forts, limites, intégrations et alternatives pour PME et startups."
};
export const PUBLIC_PRICE_UI = {
  "head_plan": "Formule",
  "head_price": "Prix affiché",
  "head_scope": "Périmètre et conditions",
  "hub_h2": "Combien coûtent les logiciels financiers ? Prix publics au 28 novembre 2026",
  "hub_intro": "Prix relevés sur les pages officielles des éditeurs le 28 novembre 2026, hors promotions. Vérifiez la grille du jour et demandez un devis écrit avant de signer.",
  "hub_caption": "Prix d’entrée publiés par les éditeurs de logiciels financiers",
  "hub_tool": "Outil",
  "hub_cat": "Catégorie",
  "hub_price": "Prix publié par l’éditeur",
  "hub_nav": "Prix publics"
} as const;
