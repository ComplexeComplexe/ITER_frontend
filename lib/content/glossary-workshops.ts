import type { Locale } from "../i18n";
import type { WorkshopId } from "../glossary-workshop";
import { metricPaths, type Metric } from "./metric-routes";
import registry from "./editorial-locales/registry.json";

type Copy = { heading: string; example: string; tip: string; more: string; labels: string[] };
type Workshop = Record<Locale, Copy> & { next: Metric; source: string; url: string };

const workshops = {
  "besoin-fonds-roulement-bfr": {
    "next": "cycle",
    "source": "ACCA",
    "url": "https://www.accaglobal.com/an/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html",
    "fr": {
      "heading": "Que change un encaissement de 20 000 € ?",
      "example": "L’atelier détient 60 000 € de stocks, attend 90 000 € de ses clients et doit 80 000 € à ses fournisseurs. Son BFR simplifié atteint 70 000 €. Les autres postes d’exploitation sont supposés nuls.",
      "tip": "Ramenez les créances à 70 000 €. Le BFR tombe à 50 000 € et la banque reçoit 20 000 €. Le résultat de la vente reste inchangé.",
      "more": "Mesurer le cycle de conversion de trésorerie",
      "labels": [
        "Stocks",
        "Créances clients",
        "Dettes fournisseurs",
        "Stocks et créances",
        "Crédit fournisseur",
        "BFR simplifié"
      ]
    },
    "en": {
      "heading": "What happens when a customer pays €20,000?",
      "example": "A workshop holds €60,000 in stock. Customers owe €90,000 and suppliers are due €80,000. With no other operating balances, the business needs €70,000 to fund this cycle.",
      "tip": "Reduce receivables to €70,000. The funding requirement falls to €50,000 and cash rises by €20,000. The profit on the sale stays the same.",
      "more": "Measure the cash conversion cycle",
      "labels": [
        "Inventory",
        "Trade receivables",
        "Trade payables",
        "Inventory and receivables",
        "Supplier credit",
        "Working capital requirement"
      ]
    },
    "es": {
      "heading": "¿Qué cambia al cobrar 20.000 €?",
      "example": "Un taller tiene 60.000 € en existencias, 90.000 € pendientes de cobro y 80.000 € pendientes de pago a proveedores. Si el resto de partidas operativas es cero, necesita financiar 70.000 €.",
      "tip": "Baje el saldo de clientes a 70.000 €. La necesidad de financiación cae a 50.000 € y entran 20.000 € en el banco. El beneficio de la venta sigue igual.",
      "more": "Calcular el ciclo de caja",
      "labels": [
        "Existencias",
        "Saldo de clientes",
        "Deuda con proveedores",
        "Existencias y clientes",
        "Crédito de proveedores",
        "Necesidad de circulante"
      ]
    }
  },
  "ebitda": {
    "next": "fcf",
    "source": "Corporate Finance Institute",
    "url": "https://corporatefinanceinstitute.com/resources/valuation/what-is-ebitda/",
    "fr": {
      "heading": "Comment passer du résultat d’exploitation à l’EBITDA ?",
      "example": "Un atelier dégage 75 000 € de résultat d’exploitation après 25 000 € d’amortissements. Dans cet exemple sans autre écart de périmètre, l’EBITDA atteint 100 000 €.",
      "tip": "Si un client règle 30 000 € en retard, l’EBITDA reste identique mais la trésorerie attendue manque. Vérifiez le solde clients avant de financer une machine.",
      "more": "Calculer le flux de trésorerie disponible",
      "labels": [
        "Résultat d’exploitation",
        "Amortissements déjà déduits",
        "Résultat d’exploitation",
        "Amortissements réintégrés",
        "EBITDA"
      ]
    },
    "en": {
      "heading": "How do you get from operating profit to EBITDA?",
      "example": "A workshop reports €75,000 in operating profit after €25,000 in depreciation and amortisation. With no other differences in scope, EBITDA is €100,000.",
      "tip": "If a customer pays €30,000 late, EBITDA stays the same but the expected cash is missing. Check receivables before ordering a machine.",
      "more": "Calculate free cash flow",
      "labels": [
        "Operating profit",
        "Depreciation and amortisation deducted",
        "Operating profit",
        "Add-back",
        "EBITDA"
      ]
    },
    "es": {
      "heading": "¿Cómo se pasa del resultado de explotación al EBITDA?",
      "example": "Un taller obtiene 75.000 € de resultado de explotación tras deducir 25.000 € de amortizaciones. Sin otros ajustes, el EBITDA asciende a 100.000 €.",
      "tip": "Si un cliente se retrasa en un pago de 30.000 €, el EBITDA sigue igual, pero falta ese dinero en el banco. Revise los cobros antes de comprar maquinaria.",
      "more": "Calcular el flujo de caja libre",
      "labels": [
        "Resultado de explotación",
        "Amortizaciones ya deducidas",
        "Resultado de explotación",
        "Amortizaciones que se suman",
        "EBITDA"
      ]
    }
  },
  "cac-ltv": {
    "next": "arpu",
    "source": "ChartMogul",
    "url": "https://chartmogul.com/saas-metrics/ltv/",
    "fr": {
      "heading": "Que vaut un client si les départs doublent ?",
      "example": "Une campagne de 18 000 € apporte 30 clients. Chacun dégage 60 € de marge brute mensuelle. Avec 2 % de départs par mois, la LTV estimée atteint 3 000 € pour un CAC de 600 €.",
      "tip": "À 4 % de départs, le ratio passe de 5 à 2,5. Le modèle suppose une marge et un taux de départ constants. À 0 %, utilisez une durée observée au lieu de diviser par zéro.",
      "more": "Vérifier le revenu par client",
      "labels": [
        "Coût total d’acquisition",
        "Nouveaux clients",
        "Marge mensuelle par client",
        "Départs mensuels",
        "CAC",
        "LTV estimée sur marge",
        "LTV / CAC"
      ]
    },
    "en": {
      "heading": "What if twice as many customers leave?",
      "example": "An €18,000 campaign wins 30 customers. Each contributes €60 in monthly gross profit. At 2% monthly churn, estimated lifetime gross profit is €3,000 per customer against a €600 CAC.",
      "tip": "At 4% churn the ratio falls from 5 to 2.5. This model assumes constant margin and churn. At zero churn, use an observed lifetime instead of dividing by zero.",
      "more": "Check revenue per customer",
      "labels": [
        "Total acquisition spend",
        "New customers",
        "Monthly gross profit per customer",
        "Monthly customer churn",
        "CAC",
        "Estimated gross profit LTV",
        "LTV / CAC"
      ]
    },
    "es": {
      "heading": "¿Qué pasa si se duplica la tasa de bajas?",
      "example": "Una campaña de 18.000 € capta 30 clientes. Cada uno aporta 60 € de margen bruto mensual. Con un 2 % de bajas al mes, el margen estimado por cliente durante toda la relación es de 3.000 € y el CAC de 600 €.",
      "tip": "Al subir las bajas al 4 %, el ratio pasa de 5 a 2,5. El modelo supone margen y tasa de bajas constantes. Si la tasa es cero, use la duración observada de los contratos.",
      "more": "Revisar el ingreso por cliente",
      "labels": [
        "Coste total de captación",
        "Clientes nuevos",
        "Margen mensual por cliente",
        "Bajas mensuales",
        "CAC",
        "LTV estimado sobre margen",
        "LTV / CAC"
      ]
    }
  },
  "cash-burn-runway": {
    "next": "netcash",
    "source": "Corporate Finance Institute",
    "url": "https://corporatefinanceinstitute.com/resources/accounting/burn-rate/",
    "fr": {
      "heading": "Combien de mois reste-t-il si les encaissements baissent ?",
      "example": "Avec 760 000 € disponibles, 140 000 € décaissés et 45 000 € encaissés chaque mois, l’entreprise consomme 95 000 € par mois. Elle dispose de huit mois à ce rythme, hors nouveaux financements.",
      "tip": "Ramenez les encaissements mensuels à 20 000 €. L’horizon tombe à 6,33 mois. Si les entrées couvrent les sorties, aucune date d’épuisement ne se déduit de ce rythme constant.",
      "more": "Vérifier la trésorerie nette",
      "labels": [
        "Trésorerie disponible",
        "Sorties mensuelles",
        "Entrées mensuelles",
        "Décaissements",
        "Encaissements",
        "Autonomie"
      ]
    },
    "en": {
      "heading": "How long will cash last if collections fall?",
      "example": "With €760,000 available, €140,000 paid out and €45,000 collected each month, the business uses €95,000 a month. That gives it eight months at the current pace without fresh funding.",
      "tip": "Cut monthly collections to €20,000 and runway falls to 6.33 months. When receipts cover payments, this constant-rate model has no cash exhaustion date.",
      "more": "Check net cash",
      "labels": [
        "Available cash",
        "Monthly payments",
        "Monthly collections",
        "Cash out",
        "Cash in",
        "Runway"
      ]
    },
    "es": {
      "heading": "¿Cuántos meses quedan si bajan los cobros?",
      "example": "Con 760.000 € disponibles, pagos mensuales de 140.000 € y cobros de 45.000 €, la empresa consume 95.000 € al mes. A este ritmo dispone de ocho meses sin financiación adicional.",
      "tip": "Reduzca los cobros a 20.000 € al mes. La autonomía cae a 6,33 meses. Si los cobros cubren los pagos, este modelo constante no permite fijar una fecha de agotamiento.",
      "more": "Revisar la tesorería neta",
      "labels": [
        "Caja disponible",
        "Pagos mensuales",
        "Cobros mensuales",
        "Salidas de caja",
        "Entradas de caja",
        "Autonomía"
      ]
    }
  },
  "arr-mrr": {
    "next": "deferred",
    "source": "Stripe Billing",
    "url": "https://docs.stripe.com/billing/subscriptions/analytics",
    "fr": {
      "heading": "Comment compter un contrat payé d’avance ?",
      "example": "Aux 8 000 € d’abonnements mensuels s’ajoutent 24 000 € de contrats annuels actifs. Ces contrats apportent 2 000 € de MRR. Le MRR total atteint 10 000 € et l’ARR 120 000 €.",
      "tip": "Si les 24 000 € incluent 1 200 € de formation ponctuelle, saisissez 22 800 €. L’ARR baisse de 1 200 €, même si le client a déjà payé toute la facture.",
      "more": "Comprendre les produits constatés d’avance",
      "labels": [
        "Abonnements mensuels",
        "Contrats annuels nets",
        "MRR des forfaits mensuels",
        "MRR des forfaits annuels",
        "ARR total"
      ]
    },
    "en": {
      "heading": "How should you count an upfront payment?",
      "example": "Monthly plans bring in €8,000 and active annual subscriptions total €24,000. Annual plans add €2,000 to MRR, taking total MRR to €10,000 and ARR to €120,000.",
      "tip": "If the €24,000 includes €1,200 of one-off training, enter €22,800. ARR falls by €1,200 even if the customer paid the invoice in full.",
      "more": "Understand deferred revenue",
      "labels": [
        "Monthly subscriptions",
        "Net annual contracts",
        "Monthly plan MRR",
        "Annual plan MRR",
        "Total ARR"
      ]
    },
    "es": {
      "heading": "¿Cómo se contabiliza un contrato cobrado por adelantado en el MRR?",
      "example": "Los planes mensuales aportan 8.000 € y los contratos anuales activos suman 24.000 €. Los planes anuales añaden 2.000 € al MRR. El MRR total es de 10.000 € y el ARR de 120.000 €.",
      "tip": "Si los 24.000 € incluyen 1.200 € de formación puntual, introduzca 22.800 €. El ARR baja 1.200 € aunque el cliente ya haya pagado toda la factura.",
      "more": "Entender los ingresos anticipados",
      "labels": [
        "Suscripciones mensuales",
        "Contratos anuales netos",
        "MRR de planes mensuales",
        "MRR de planes anuales",
        "ARR total"
      ]
    }
  },
  "churn-rate": {
    "next": "nrr",
    "source": "Stripe Billing",
    "url": "https://docs.stripe.com/billing/subscriptions/analytics",
    "fr": {
      "heading": "Pourquoi le portefeuille grandit-il malgré 4 % de départs ?",
      "example": "Sur 200 clients actifs au 1er avril, huit partent. Douze nouveaux clients arrivent et restent. Le mois se termine à 204 clients, avec un churn de 8 ÷ 200, soit 4 %.",
      "tip": "Ne comptez dans les départs que les clients présents au début. Si les huit représentaient la moitié du revenu, la perte économique serait bien supérieure à 4 %.",
      "more": "Mesurer la rétention nette du revenu",
      "labels": [
        "Clients au début du mois",
        "Départs parmi ces clients",
        "Clients au départ",
        "Clients perdus",
        "Taux de départ"
      ]
    },
    "en": {
      "heading": "How can the customer base grow with 4% churn?",
      "example": "Of 200 active customers on 1 April, eight leave. Twelve new customers join and stay. The month closes with 204 customers and churn of 8 ÷ 200, or 4%.",
      "tip": "Only count losses from the opening cohort. If those eight customers accounted for half of revenue, the financial loss would far exceed 4%.",
      "more": "Measure net revenue retention",
      "labels": [
        "Opening customers",
        "Losses from that group",
        "Opening base",
        "Lost customers",
        "Customer churn"
      ]
    },
    "es": {
      "heading": "¿Cómo crece la cartera con un 4 % de bajas?",
      "example": "De los 200 clientes activos el 1 de abril, ocho se dan de baja. Se incorporan doce y todos siguen al cierre. Abril termina con 204 clientes y una tasa de bajas del 4 % (8 ÷ 200).",
      "tip": "Cuente solo las bajas del grupo inicial. Si esos ocho clientes aportaban la mitad de los ingresos, la pérdida económica sería mucho mayor que el 4 %.",
      "more": "Medir la retención neta de ingresos",
      "labels": [
        "Clientes al inicio del mes",
        "Bajas de ese grupo",
        "Cartera inicial",
        "Clientes perdidos",
        "Tasa de bajas"
      ]
    }
  },
  "run-rate": {
    "next": "rolling",
    "source": "Stripe",
    "url": "https://stripe.com/resources/more/what-is-annualized-run-rate-arr-how-to-calculate-arr-and-use-it-strategically",
    "fr": {
      "heading": "Faut-il annualiser les frais d’installation ?",
      "example": "Sur 85 000 € de ventes en mars, 15 000 € proviennent d’une installation unique. Multiplier le total par douze donne 1 020 000 €. Sans cette installation, le rythme annuel tombe à 840 000 €.",
      "tip": "La différence de 180 000 € correspond à douze fois la prestation ponctuelle. Pour le budget annuel, conservez la vente de mars une seule fois et prévoyez les autres mois séparément.",
      "more": "Construire une prévision glissante",
      "labels": [
        "Ventes du mois",
        "Dont ventes ponctuelles",
        "Montant annualisé brut",
        "Part ponctuelle annualisée",
        "Rythme annuel corrigé"
      ]
    },
    "en": {
      "heading": "Should you annualise a one-off installation fee?",
      "example": "March sales of €85,000 include a single €15,000 installation. Multiplying the full month by twelve gives €1,020,000. Excluding that job brings the annual pace down to €840,000.",
      "tip": "The €180,000 difference is twelve times the one-off job. For a full-year budget, keep the March sale once and forecast the other months separately.",
      "more": "Build a rolling forecast",
      "labels": [
        "Monthly sales",
        "Of which one-off sales",
        "Annualised sales",
        "Annualised one-offs",
        "Adjusted run rate"
      ]
    },
    "es": {
      "heading": "¿Conviene anualizar una instalación puntual?",
      "example": "Marzo suma 85.000 € de ventas, incluidos 15.000 € por una instalación puntual. Multiplicar todo por doce da 1.020.000 €. Sin esa operación, el ritmo anual baja a 840.000 €.",
      "tip": "La diferencia de 180.000 € equivale a doce instalaciones. En el presupuesto anual cuente una sola vez la venta de marzo y estime por separado los demás meses.",
      "more": "Preparar una previsión continua",
      "labels": [
        "Ventas del mes",
        "De ellas, ventas puntuales",
        "Ventas anualizadas",
        "Parte puntual anualizada",
        "Ritmo anual ajustado"
      ]
    }
  },
  "bspce-bsa": {
    "next": "cap-table",
    "source": "BOFiP",
    "url": "https://bofip.impots.gouv.fr/bofip/13155-PGP.html/identifiant%3DBOI-RSA-ES-20-40-10-20260528",
    "fr": {
      "heading": "Combien d’actions après exercice ?",
      "example": "Le capital compte 100 000 actions. Si l’exercice des bons crée 10 000 actions, le total passe à 110 000. Les actions nouvelles représentent 9,09 % de ce total.",
      "tip": "Entrez les actions effectivement créées selon la parité prévue au contrat. Deux bons pour une action donnent 5 000 actions pour 10 000 bons. Le calcul exclut les autres instruments et la fiscalité.",
      "more": "Construire la table de capitalisation",
      "labels": [
        "Actions avant exercice",
        "Actions nouvelles",
        "Avant exercice",
        "Après exercice",
        "Part des nouvelles actions"
      ]
    },
    "en": {
      "heading": "How many shares after exercise?",
      "example": "There are 100,000 shares outstanding. If exercising warrants creates 10,000 shares, the total rises to 110,000. New shares account for 9.09% of that total.",
      "tip": "Enter the shares issued under the plan’s conversion terms. At two warrants per share, 10,000 warrants create 5,000 shares. This example excludes other instruments and tax.",
      "more": "Build a cap table",
      "labels": [
        "Shares before exercise",
        "New shares",
        "Before exercise",
        "After exercise",
        "New shares as a percentage"
      ]
    },
    "es": {
      "heading": "¿Cuántas acciones hay tras el ejercicio?",
      "example": "Hay 100.000 acciones en circulación. Si al ejercer los derechos se crean otras 10.000, el total sube a 110.000. Las nuevas representan el 9,09 % del total.",
      "tip": "Introduzca las acciones que se emiten según el contrato. Si hacen falta dos derechos por acción, 10.000 derechos dan 5.000 acciones. El cálculo excluye otros instrumentos e impuestos.",
      "more": "Preparar la tabla de capitalización",
      "labels": [
        "Acciones antes del ejercicio",
        "Acciones nuevas",
        "Antes del ejercicio",
        "Tras el ejercicio",
        "Peso de las nuevas acciones"
      ]
    }
  },
  "controle-de-gestion": {
    "next": "variance",
    "source": "ACCA",
    "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/budgeting1.html",
    "fr": {
      "heading": "La baisse des ventes vient-elle du prix ou du volume ?",
      "example": "Le budget prévoyait 1 000 pièces à 50 €. L’équipe en vend 900 à 54 €. Les 100 pièces manquantes coûtent 5 000 € de ventes au prix prévu. Le prix supérieur rapporte 3 600 € sur les pièces vendues.",
      "tip": "Le chiffre d’affaires finit 1 400 € sous le budget. Vérifiez les commandes décalées avant de baisser les prix. Pour mesurer la marge, il faudra aussi examiner les coûts.",
      "more": "Analyser un écart budgétaire",
      "labels": [
        "Quantité prévue",
        "Prix prévu",
        "Quantité vendue",
        "Prix réel",
        "Effet volume",
        "Effet prix",
        "Écart de chiffre d’affaires"
      ]
    },
    "en": {
      "heading": "Did price or volume cause the sales shortfall?",
      "example": "The budget called for 1,000 units at €50. The team sold 900 at €54. The 100 missing units cost €5,000 at the budget price. The higher price added €3,600 on actual sales.",
      "tip": "Revenue closed €1,400 below budget. Check delayed orders before cutting prices. A margin review would also need cost data.",
      "more": "Analyse a budget variance",
      "labels": [
        "Budget units",
        "Budget price",
        "Units sold",
        "Actual price",
        "Volume effect",
        "Price effect",
        "Revenue variance"
      ]
    },
    "es": {
      "heading": "¿Ha caído la facturación por el precio o por el volumen?",
      "example": "El presupuesto preveía 1.000 unidades a 50 €. Se vendieron 900 a 54 €. Las 100 unidades de menos restan 5.000 € al precio previsto. El mayor precio aporta 3.600 € sobre las ventas reales.",
      "tip": "La facturación queda 1.400 € por debajo del presupuesto. Compruebe los pedidos aplazados antes de bajar precios. Para analizar el margen también hacen falta los costes.",
      "more": "Analizar una desviación presupuestaria",
      "labels": [
        "Unidades previstas",
        "Precio previsto",
        "Unidades vendidas",
        "Precio real",
        "Efecto volumen",
        "Efecto precio",
        "Desviación de ventas"
      ]
    }
  },
  "cfo": {
    "next": "dscr",
    "source": "ACCA",
    "url": "https://careernavigator.accaglobal.com/gb/en/job-profiles/expert/finance-business-partner.selector.Proficient.html",
    "fr": {
      "heading": "Quelle décision confier au CFO ?",
      "example": "Une PME doit arbitrer entre trois demandes cette semaine. Sélectionnez celle que vous préparez pour le comité de direction.",
      "tip": "Pour chaque décision, fixez qui signe, le montant maximal et la date de réexamen.",
      "more": "Tester la couverture des échéances de dette",
      "labels": [
        "Acheter une machine",
        "Comparez achat et location en tenant compte du premier acompte. Présentez le point bas de trésorerie de chaque option au dirigeant.",
        "Accorder un délai à un client",
        "Le commercial précise les commandes attendues. Le CFO chiffre le pic d’encours et propose un plafond avant de prolonger les délais.",
        "Recruter une équipe",
        "Décalez les arrivées d’un trimestre dans le budget. Comparez les économies de salaires avec la marge que l’équipe aurait dégagée."
      ]
    },
    "en": {
      "heading": "What should the CFO bring to the decision?",
      "example": "An SME has three requests to consider this week. Choose the one going to the management meeting.",
      "tip": "For each decision, record who signs, the spending limit and the review date.",
      "more": "Test debt service coverage",
      "labels": [
        "Buy equipment",
        "Compare buying and leasing including the initial deposit. Show the managing director the lowest cash balance under each option.",
        "Extend a customer’s terms",
        "Sales confirms expected orders. The CFO calculates peak exposure and suggests a credit limit before extending terms.",
        "Hire a team",
        "Move start dates back one quarter. Compare payroll savings with the gross profit the team could have generated."
      ]
    },
    "es": {
      "heading": "¿Qué decisión debe preparar el CFO?",
      "example": "Una pyme tiene tres propuestas esta semana. Elija la que llevará al comité de dirección.",
      "tip": "Para cada decisión, anote quién firma, el importe máximo y la fecha de revisión.",
      "more": "Calcular la cobertura de la deuda",
      "labels": [
        "Comprar maquinaria",
        "Compare compra y alquiler con el desembolso inicial incluido. Presente a dirección el saldo mínimo de caja de cada opción.",
        "Ampliar el plazo de cobro",
        "Ventas confirma los pedidos previstos. El CFO calcula el riesgo máximo acumulado y propone un límite antes de ampliar el plazo.",
        "Contratar un equipo",
        "Retrase las incorporaciones un trimestre en el presupuesto. Compare el ahorro de nóminas con el margen que habría aportado el equipo."
      ]
    }
  },
  "fractional-cfo": {
    "next": "committed",
    "source": "ACCA",
    "url": "https://studentaccountant.accaglobal.com/2026/02/26/careers-finance-business-partners/content.html",
    "fr": {
      "heading": "Que demander au DAF pour sa première intervention ?",
      "example": "Un dirigeant réserve deux journées ce mois-ci. Selon la priorité, quel document doit-il pouvoir réutiliser dès le lendemain ?",
      "tip": "Désignez la personne qui mettra le document à jour entre les interventions et le seuil qui déclenchera un appel.",
      "more": "Recenser les dépenses déjà engagées",
      "labels": [
        "Une paie à couvrir",
        "Jour 1, pointez les soldes et les échéances. Jour 2, livrez un calendrier de trésorerie hebdomadaire avec un responsable par relance.",
        "Un rendez-vous bancaire",
        "Rapprochez le tableau des emprunts du bilan. Préparez une note qui chiffre le besoin, le calendrier des tirages et la source du remboursement.",
        "Une clôture en retard",
        "Listez les pièces qui bloquent la clôture. Affectez chaque pièce à un responsable et testez le calendrier sur un mois déjà clos."
      ]
    },
    "en": {
      "heading": "What should a fractional CFO deliver first?",
      "example": "A founder has booked two days this month. Choose the priority to see what the team should be able to use the next day.",
      "tip": "Name the person who will update the document between visits and agree when to call the CFO.",
      "more": "Identify committed spend",
      "labels": [
        "Cover payroll",
        "On day one, match balances to due dates. On day two, hand over a weekly cash schedule with a named owner for each collection.",
        "Meet the bank",
        "Reconcile the debt schedule with the balance sheet. Draft a note showing the amount needed, drawdown dates and repayment source.",
        "Catch up on a late close",
        "List the missing records holding up the close. Assign each one to an owner and test the schedule on a month already closed."
      ]
    },
    "es": {
      "heading": "¿Qué debe entregar primero un CFO a tiempo parcial?",
      "example": "La dirección ha reservado dos días este mes. Elija la prioridad para ver qué documento podrá usar el equipo al día siguiente.",
      "tip": "Acuerde quién actualizará el documento entre visitas y en qué momento deberá llamar al CFO.",
      "more": "Identificar gastos comprometidos",
      "labels": [
        "Cubrir las nóminas",
        "El primer día, cuadre los saldos y vencimientos. El segundo, entregue un calendario semanal de tesorería con un responsable por cada cobro pendiente.",
        "Reunirse con el banco",
        "Concilie el cuadro de préstamos con el balance. Prepare una nota con la cantidad solicitada, las fechas de disposición y el origen de los fondos para devolverla.",
        "Recuperar un cierre atrasado",
        "Liste los justificantes que faltan. Asigne cada uno a una persona y pruebe el calendario con un mes ya cerrado."
      ]
    }
  },
  "drh-externalise": {
    "next": "fte",
    "source": "Health and Safety Executive",
    "url": "https://www.hse.gov.uk/stress/standards/role.htm",
    "fr": {
      "heading": "Que déléguer au DRH externalisé ?",
      "example": "Deux managers donnent des consignes différentes à la même équipe. Choisissez la situation à clarifier avant la prochaine réunion.",
      "tip": "Consignez les responsabilités retenues et vérifiez avec l’équipe, un mois plus tard, que chacun sait à qui s’adresser.",
      "more": "Comparer effectif et équivalents temps plein",
      "labels": [
        "Valider un recrutement",
        "Le manager décrit les missions. Le DRH prépare la fiche de poste et la grille d’entretien. La direction valide l’enveloppe avant publication.",
        "Accueillir une recrue",
        "Le DRH prépare le parcours et les points de suivi. Le manager désigne un référent et montre le premier livrable attendu dès la première semaine.",
        "Résoudre une surcharge",
        "Le DRH rapproche les tâches des heures disponibles. Le manager propose les travaux à décaler et la direction tranche les priorités incompatibles."
      ]
    },
    "en": {
      "heading": "What can an external HR director take on?",
      "example": "Two managers are giving one team conflicting instructions. Choose what to clarify before the next meeting.",
      "tip": "Record who owns each task. Check a month later that the team knows whom to contact.",
      "more": "Compare headcount with full-time equivalents",
      "labels": [
        "Approve a hire",
        "The manager describes the work. HR drafts the job description and interview scorecard. Management signs off the budget before posting.",
        "Onboard a new starter",
        "HR sets out the induction plan and check-ins. The manager names a buddy and shows the new starter what to deliver in the first week.",
        "Resolve overload",
        "HR compares assignments with available hours. The manager proposes what to defer and leadership resolves competing priorities."
      ]
    },
    "es": {
      "heading": "¿Qué se puede delegar en una dirección externa de RR. HH.?",
      "example": "Dos responsables dan instrucciones contradictorias al mismo equipo. Elija la situación que quiere aclarar antes de la próxima reunión.",
      "tip": "Deje constancia del reparto de tareas. Al cabo de un mes, compruebe que el equipo sabe a quién acudir.",
      "more": "Comparar plantilla y equivalentes a jornada completa",
      "labels": [
        "Aprobar una contratación",
        "El responsable describe las tareas. RR. HH. prepara la descripción del puesto y la guía de entrevista. Dirección aprueba el presupuesto antes de publicar la oferta.",
        "Acoger a una nueva incorporación",
        "RR. HH. organiza la acogida y las reuniones de seguimiento. El responsable asigna una persona de referencia y explica qué espera durante la primera semana.",
        "Resolver una sobrecarga",
        "RR. HH. contrasta las tareas con las horas disponibles. El responsable propone qué aplazar y dirección decide entre prioridades incompatibles."
      ]
    }
  }
} satisfies Record<WorkshopId, Workshop>;

export function hasWorkshop(slug?: string): slug is WorkshopId {
  return !!slug && Object.hasOwn(workshops, slug);
}

export function workshopPath(id: WorkshopId, locale: Locale) {
  return registry[`/ressources/glossaire/${id}`].paths[locale];
}

export function findWorkshop(slug: string, locale: Locale) {
  return (Object.keys(workshops) as WorkshopId[]).find(id => workshopPath(id, locale).split("/").at(-1) === slug);
}

export function workshopCopy(id: WorkshopId, locale: Locale) {
  const item = workshops[id];
  const region = locale === "en" ? "gb" : locale;
  return {
    ...item[locale],
    source: item.source,
    url: item.url.replace("stripe.com/resources/", "stripe.com/" + region + "/resources/"),
    related: metricPaths[item.next][locale],
  };
}

export const workshopLabels = {
  fr: { download:"Télécharger la fiche en Markdown", reset:"Rétablir l’exemple", case:"Exemple fictif", choice:"Votre priorité", result:"Résultat", action:"Prochaine action", settings:"Hypothèses", value:"Valeur" },
  en: { download:"Download the guide in Markdown", reset:"Reset example", case:"Illustrative example", choice:"Your priority", result:"Result", action:"Next step", settings:"Assumptions", value:"Value" },
  es: { download:"Descargar la ficha en Markdown", reset:"Restablecer ejemplo", case:"Ejemplo ficticio", choice:"Su prioridad", result:"Resultado", action:"Siguiente paso", settings:"Supuestos", value:"Valor" },
};
