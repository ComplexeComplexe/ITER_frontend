import { INTL_LOCALE, type Locale } from "./i18n";
import type { Metric } from "./content/metric-routes";

export const models = {
  quick: {
    defaults: [25000,75000,125000], limits: [[0,250000,1000],[0,350000,1000],[1000,500000,1000]], inputs: "€€€",
    fr: ["Banque disponible","Créances nettes à court terme","Dettes à court terme","Actifs rapides","Dettes à court terme","Ratio de liquidité réduite","Couverture hors stocks"],
    en: ["Available cash","Net short-term receivables","Current liabilities","Quick assets","Current liabilities","Quick ratio","Coverage excluding inventory"],
    es: ["Efectivo disponible","Créditos netos a corto plazo","Pasivo corriente","Activos líquidos","Pasivo corriente","Prueba ácida","Cobertura sin existencias"],
  },
  opmargin: {
    defaults: [500000,300000,140000], limits: [[10000,3000000,10000],[0,2000000,5000],[0,1000000,5000]], inputs: "€€€",
    fr: ["Chiffre d’affaires net","Coût des ventes","Autres charges d’exploitation","Ventes nettes","Résultat d’exploitation","Marge opérationnelle","Des ventes au bénéfice d’exploitation"],
    en: ["Net sales","Cost of sales","Other operating expenses","Net sales","Operating profit","Operating margin","From revenue to operating profit"],
    es: ["Ventas netas","Coste de ventas","Otros gastos de explotación","Ventas netas","Resultado operativo","Margen operativo","De las ventas al resultado operativo"],
  },
  analytic: {
    defaults: [60000,41000,16000], limits: [[0,200000,500],[0,150000,500],[0,150000,500]], inputs: "€€€",
    fr: ["Charges à affecter","Production","Ventes","Total comptable","Total affecté","Écart à justifier","Contrôle des centres de coûts"],
    en: ["Costs to allocate","Production","Sales","Ledger total","Allocated costs","Unreconciled balance","Cost centre reconciliation"],
    es: ["Gastos a imputar","Producción","Ventas","Total contable","Total imputado","Diferencia pendiente","Control de centros de coste"],
  },
  standard: {
    defaults: [1000,12,13], limits: [[100,10000,100],[1,100,1],[1,100,1]], inputs: "n€€",
    fr: ["Unités produites","Coût standard par unité","Coût réel par unité","Coût standard du lot","Coût réel du lot","Écart de coût","Coûts à volume identique"],
    en: ["Units produced","Standard cost per unit","Actual cost per unit","Standard batch cost","Actual batch cost","Cost variance","Costs at actual output"],
    es: ["Unidades fabricadas","Coste estándar unitario","Coste real unitario","Coste estándar del lote","Coste real del lote","Desviación de coste","Costes para el mismo volumen"],
  },
  deposit: {
    defaults: [30000,30,14000], limits: [[1000,200000,1000],[0,100,1],[0,150000,500]], inputs: "€%€",
    fr: ["Prix de la commande hors taxes","Acompte demandé","Dépenses avant le solde","Acompte encaissé","Décaissements initiaux","Excédent ou manque","Trésorerie avant livraison"],
    en: ["Order value before tax","Deposit requested","Costs paid before final payment","Deposit received","Upfront payments","Surplus or shortfall","Cash before delivery"],
    es: ["Pedido sin impuestos","Anticipo solicitado","Pagos previos al cobro final","Anticipo cobrado","Pagos iniciales","Superávit o déficit","Caja antes de la entrega"],
  },
  dilution: {
    defaults: [60,20,25], limits: [[1,100,1],[0,80,1],[0,80,1]], inputs: "%%%",
    fr: ["Part initiale","Part des nouveaux investisseurs au tour 1","Part des nouveaux investisseurs au tour 2","Avant les deux tours","Après les deux tours","Perte en points","Part du fondateur"],
    en: ["Initial ownership","New investors’ share in round one","New investors’ share in round two","Before both rounds","After both rounds","Percentage points lost","Founder ownership"],
    es: ["Participación inicial","Porcentaje de los nuevos socios en la primera ronda","Porcentaje de los nuevos socios en la segunda","Antes de las dos rondas","Después de ambas rondas","Puntos perdidos","Participación del fundador"],
  },
  safe: {
    defaults: [200000,5000000,20], limits: [[10000,500000,10000],[1000000,20000000,100000],[0,80,1]], inputs: "€€%",
    fr: ["Montant investi","Plafond post-money","Part du nouveau tour","Part estimée avant le tour","Part après le tour","Perte en points","Participation du porteur du SAFE"],
    en: ["Investment","Post-money valuation cap","New investors’ ownership","Estimated pre-round stake","Post-round stake","Percentage points lost","SAFE holder ownership"],
    es: ["Inversión","Límite de valoración post-money","Porcentaje de la nueva ronda","Participación previa estimada","Participación posterior","Puntos perdidos","Participación del titular del SAFE"],
  },
  payback: {
    defaults: [900,150,75], limits: [[50,5000,50],[10,2000,5],[5,100,1]], inputs: "€€%",
    fr: ["Coût d’acquisition par client","Revenu mensuel par client","Taux de marge brute","CAC","Marge brute mensuelle","Délai de récupération","Acquisition d’un client payant"],
    en: ["Acquisition cost per customer","Monthly revenue per customer","Gross margin","CAC","Monthly gross profit","Payback period","Acquiring a paying customer"],
    es: ["Coste de adquisición por cliente","Ingreso mensual por cliente","Margen bruto porcentual","CAC","Margen bruto mensual","Plazo de recuperación","Captación de un cliente de pago"],
  },
  closing: {
    defaults: [3,2,4,2], limits: [[1,15,1],[1,15,1],[1,15,1],[1,8,1]], inputs: "nnnn",
    fr: ["Banque (jours ouvrés)","Paie (jours ouvrés)","Fournisseurs (jours ouvrés)","Revue finale (jours ouvrés)","Travaux en parallèle","Revue finale","Délai total","Jours ouvrés après la fin du mois"],
    en: ["Banking (working days)","Payroll (working days)","Payables (working days)","Final review (working days)","Parallel work","Final review","Time to close","Working days after month end"],
    es: ["Bancos (días hábiles)","Nóminas (días hábiles)","Proveedores (días hábiles)","Revisión final (días hábiles)","Tareas en paralelo","Revisión final","Plazo total","Días hábiles tras el fin de mes"],
  },
  matching: {
    defaults: [100,92,100,50], limits: [[1,500,1],[0,500,1],[1,500,1],[1,500,1]], inputs: "nnn€",
    fr: ["Quantité commandée","Quantité reçue et acceptée","Quantité facturée","Prix unitaire HT convenu","Facture HT","Montant rapproché","Montant à vérifier","Contrôle d’une ligne de facture"],
    en: ["Units ordered","Units received and accepted","Units invoiced","Agreed unit price before tax","Invoice before tax","Matched amount","Amount to investigate","Single invoice line"],
    es: ["Unidades pedidas","Unidades recibidas y aceptadas","Unidades facturadas","Precio unitario acordado sin IVA","Factura sin IVA","Importe cotejado","Importe por revisar","Control de una línea de factura"],
  },
  creditline: {
    defaults: [300000,180000,95000], limits: [[10000,1000000,5000],[0,800000,5000],[0,500000,5000]], inputs: "€€€",
    fr: ["Plafond contractuel","Encours tiré","Nouveau tirage demandé","Plafond","Encours après demande","Solde disponible ou manque","Utilisation de la ligne"],
    en: ["Facility limit","Already drawn","Requested drawdown","Limit","Balance after drawdown","Headroom or shortfall","Use of the facility"],
    es: ["Límite contratado","Saldo dispuesto","Nueva disposición","Límite","Saldo tras la disposición","Disponible o déficit","Uso de la póliza"],
  },
  absorption: {
    defaults: [36,48000,2400,2], limits: [[1,250,1],[0,200000,1000],[100,10000,100],[1,10,1]], inputs: "€€nn",
    fr: ["Coût direct et variable par pièce","Frais fixes de production","Heures machine de référence","Heures par pièce","Coût avant frais fixes","Frais fixes par pièce","Coût complet de production","Coûts unitaires"],
    en: ["Direct and variable cost per unit","Fixed production overhead","Budgeted machine hours","Hours per unit","Cost before fixed overhead","Overhead per unit","Full production cost","Cost per unit"],
    es: ["Coste directo y variable por unidad","Costes fijos de producción","Horas máquina previstas","Horas por pieza","Coste antes de fijos","Fijos por pieza","Coste completo de producción","Costes unitarios"],
  },
  flex: {
    defaults: [8000,4,3200,21600], limits: [[0,50000,500],[1,30,1],[100,10000,100],[0,100000,100]], inputs: "€€n€",
    fr: ["Frais fixes mensuels","Coût variable prévu par envoi","Envois réels","Dépense réelle","Budget au volume réel","Dépense constatée","Écart après ajustement","Coût mensuel des expéditions"],
    en: ["Monthly fixed costs","Budgeted cost per shipment","Actual shipments","Actual spend","Flexed budget","Actual cost","Spending variance","Monthly dispatch costs"],
    es: ["Costes fijos mensuales","Coste previsto por envío","Envíos reales","Gasto real","Presupuesto ajustado","Coste real","Desviación tras el ajuste","Coste mensual de envíos"],
  },
  yearend: {
    defaults: [1200000,870000,380000], limits: [[100000,5000000,10000],[0,5000000,10000],[0,2000000,10000]], inputs: "€€€",
    fr: ["Budget annuel de dépenses","Réalisé cumulé","Dépenses restant à prévoir","Budget initial","Atterrissage estimé","Écart au budget","Dépenses à fin décembre"],
    en: ["Annual cost budget","Actuals to date","Forecast remaining costs","Original budget","Year-end forecast","Variance to budget","Expenses to December"],
    es: ["Presupuesto anual de gastos","Gasto real acumulado","Gasto pendiente previsto","Presupuesto inicial","Previsión de cierre","Desviación prevista","Gastos hasta diciembre"],
  },
  cohort: {
    defaults: [120,15,45], limits: [[1,500,1],[0,300,1],[0,500,1]], inputs: "nnn",
    fr: ["Actifs sans interruption","Revenus après une pause","Absents au mois 3","Clients au départ","Actifs au mois 3","Rétention au mois 3","Clients de la cohorte de janvier"],
    en: ["Continuously active","Reactivated after a break","Inactive in month 3","Starting customers","Active in month 3","Month 3 retention","January customer cohort"],
    es: ["Activos sin interrupción","Reactivados tras una pausa","Inactivos en el mes 3","Clientes iniciales","Activos en el mes 3","Retención en el mes 3","Cohorte de enero"],
  },
  equity: {
    defaults: [5000000,1200000,300000], limits: [[500000,20000000,100000],[0,5000000,50000],[0,5000000,50000]], inputs: "€€€",
    fr: ["Valeur d’entreprise","Dette retenue","Trésorerie retenue","Valeur d’entreprise","Dette nette","Valeur des titres","Passage à la valeur de 100 % des titres"],
    en: ["Enterprise value","Agreed debt","Eligible cash","Enterprise value","Net debt","Equity value","Bridge to 100% of equity"],
    es: ["Valor de empresa","Deuda acordada","Caja incluida","Valor de empresa","Deuda neta","Valor de las acciones","Valor del 100 % del capital"],
  },
  adjusted: {
    defaults: [480000,60000,25000], limits: [[-500000,3000000,5000],[0,400000,5000],[0,400000,5000]], inputs: "€€€",
    fr: ["EBITDA de départ","Charges à réintégrer","Produits à retirer","EBITDA initial","Ajustement net","EBITDA retraité","Rapprochement des retraitements"],
    en: ["Starting EBITDA","Expenses added back","Income removed","Original EBITDA","Net adjustment","Adjusted EBITDA","EBITDA reconciliation"],
    es: ["EBITDA de partida","Gastos que se suman","Ingresos que se restan","EBITDA inicial","Ajuste neto","EBITDA ajustado","Conciliación de ajustes"],
  },
  targetwc: {
    defaults: [3600000,45,390000], limits: [[360000,18000000,36000],[-60,180,1],[-300000,2500000,5000]], inputs: "€n€",
    fr: ["Chiffre d’affaires annuel HT","Besoin cible en jours de ventes","BFR observé","BFR normatif","BFR constaté","Écart au niveau cible","BFR sur une base de 360 jours"],
    en: ["Annual sales excluding VAT","Target days of sales","Actual operating working capital","Normalised target","Actual balance","Actual less target","Working capital on a 360-day basis"],
    es: ["Ventas anuales sin IVA","Objetivo en días de ventas","Circulante operativo real","Objetivo normalizado","Saldo observado","Saldo menos objetivo","Circulante con base de 360 días"],
  },
  sod: {
    defaults: [9,4,2], limits: [[1,200,1],[0,200,1],[0,100,1]], inputs: "nnn",
    fr: ["Création fournisseur seule","Validation de paiement seule","Personnes avec les deux droits","Peuvent créer","Peuvent valider","Cumuls à examiner","Habilitations effectives par personne"],
    en: ["Supplier creation only","Payment approval only","People with both rights","Can create","Can approve","Overlaps to review","Effective permissions per person"],
    es: ["Solo alta de proveedores","Solo aprobación de pagos","Personas con ambos permisos","Pueden dar de alta","Pueden aprobar","Coincidencias que revisar","Permisos efectivos por persona"],
  },
  trail: {
    defaults: [92,5,3], limits: [[1,500,1],[0,100,1],[0,100,1]], inputs: "nnn",
    fr: ["Dossiers complets","Sans justificatif source","Avec justificatif mais sans décision","Dossiers testés","Dossiers incomplets","Taux de dossiers complets","Traçabilité des factures"],
    en: ["Complete records","Missing source document","Source present but decision missing","Records tested","Incomplete records","Complete record rate","Invoice traceability"],
    es: ["Expedientes completos","Sin documento original","Con documento pero sin decisión","Expedientes revisados","Expedientes incompletos","Porcentaje completo","Trazabilidad de las facturas"],
  },
  netcash: {
    defaults: [95000,15000,38000], limits: [[0,300000,1000],[0,200000,1000],[0,250000,1000]], inputs: "€€€",
    fr: ["Compte principal créditeur","Autres soldes positifs","Découverts utilisés","Disponibilités","Découverts","Trésorerie nette","Soldes bancaires à la clôture"],
    en: ["Main account in credit","Other positive balances","Overdrafts drawn","Cash balances","Overdrafts","Net cash position","Bank balances at close of business"],
    es: ["Cuenta principal con saldo positivo","Otros saldos positivos","Descubiertos utilizados","Saldos disponibles","Descubiertos","Posición neta","Saldos bancarios al cierre"],
  },
  leverage: {
    defaults: [150000,100000,-10], limits: [[10000,500000,5000],[0,400000,5000],[-50,50,1]], inputs: "€€n",
    fr: ["Marge sur coûts variables","Charges fixes","Variation du volume (%)","Résultat initial","Résultat simulé","Écart de résultat","Effet du volume à prix constant"],
    en: ["Contribution margin","Fixed costs","Volume change (%)","Original profit","Revised profit","Profit change","Volume effect at constant prices"],
    es: ["Margen de contribución","Costes fijos","Variación del volumen (%)","Resultado inicial","Resultado simulado","Variación del resultado","Efecto del volumen a precios constantes"],
  },
  interest: {
    defaults: [180000,45000,15000], limits: [[-100000,500000,5000],[1000,100000,1000],[0,100000,1000]], inputs: "€€€",
    fr: ["Résultat d’exploitation annuel","Intérêts existants","Intérêts supplémentaires","EBIT","Intérêts après emprunt","Couverture","Couverture annuelle des intérêts"],
    en: ["Annual operating profit","Existing interest","Additional interest","EBIT","Interest after borrowing","Interest cover","Annual interest coverage"],
    es: ["Resultado de explotación anual","Intereses actuales","Intereses adicionales","EBIT","Intereses tras el préstamo","Cobertura","Cobertura anual de intereses"],
  },
  cutoff: {
    defaults: [240000,18000,7000], limits: [[50000,500000,5000],[0,50000,1000],[0,50000,1000]], inputs: "€€€",
    fr: ["Ventes enregistrées HT","Prestations du mois suivant","Prestations du mois omises","Avant contrôle","Après contrôle","Correction de chiffre d’affaires","Ventes rattachées au mois"],
    en: ["Recorded sales excl. VAT","Next month’s work included","This month’s work omitted","Before review","After review","Revenue adjustment","Sales for the closing month"],
    es: ["Ventas registradas sin IVA","Trabajos del mes siguiente incluidos","Trabajos del mes omitidos","Antes de la revisión","Tras la revisión","Ajuste de ventas","Ventas del mes de cierre"],
  },
  covenant: {
    defaults: [400000,3,1050000], limits: [[50000,1500000,10000],[1,6,1],[0,5000000,10000]], inputs: "€n€",
    fr: ["EBITDA contractuel","Multiple maximal (×)","Dette nette contractuelle","Plafond de dette nette","Dette nette observée","Marge sous le plafond","Test à la date du contrat"],
    en: ["Covenant EBITDA","Maximum multiple (×)","Covenant net debt","Net debt ceiling","Actual net debt","Headroom","Test at the measurement date"],
    es: ["EBITDA según contrato","Múltiplo máximo (×)","Deuda neta según contrato","Límite de deuda neta","Deuda neta real","Margen disponible","Prueba en la fecha pactada"],
  },
  rolling: {
    defaults: [1200000,80000,130000,-20000], limits: [[500000,4000000,10000],[0,400000,5000],[0,400000,5000],[-100000,100000,5000]], inputs: "€€€€",
    fr: ["Prévision initiale sur 12 mois","Mois sortant prévu","Nouveau mois ajouté","Révision des 11 mois communs","Ancien horizon","Nouvel horizon","Variation totale","Encaissements prévus sur douze mois"],
    en: ["Previous 12-month forecast","Outgoing month forecast","New month added","Revision to shared 11 months","Previous horizon","New horizon","Total change","Forecast receipts over twelve months"],
    es: ["Previsión inicial de 12 meses","Mes saliente previsto","Mes nuevo","Revisión de los 11 meses comunes","Horizonte anterior","Nuevo horizonte","Variación total","Cobros previstos en doce meses"],
  },
  receivables: {
    defaults: [75000,60000,52000,3000], limits: [[0,200000,1000],[0,200000,1000],[0,200000,1000],[0,30000,500]], inputs: "€€€€",
    fr: ["Encours initial","Factures à crédit TTC","Encaissements imputés","Avoirs imputés","Solde avant déductions","Paiements et avoirs","Encours final","Mouvements du compte clients"],
    en: ["Opening balance","Credit invoices incl. VAT","Receipts allocated","Credit notes applied","Before deductions","Receipts and credits","Closing receivables","Trade receivables reconciliation"],
    es: ["Saldo inicial","Facturas a crédito con IVA","Cobros aplicados","Abonos aplicados","Antes de deducciones","Cobros y abonos","Saldo final","Movimientos de clientes"],
  },
  allocation: {
    defaults: [24000,60,25], limits: [[1000,100000,500],[0,100,1],[0,100,1]], inputs: "€%%",
    fr: ["Coût du support","Part des ventes du canal","Part des tickets du canal","Répartition selon les ventes","Répartition selon les tickets","Écart de coût affecté","Support imputé au canal revendeurs"],
    en: ["Support cost","Channel share of sales","Channel share of tickets","Allocated by sales","Allocated by tickets","Change in allocated cost","Support charged to resellers"],
    es: ["Coste del soporte","Peso del canal en ventas","Peso del canal en consultas","Reparto por ventas","Reparto por consultas","Variación del coste asignado","Soporte imputado a distribuidores"],
  },
  discount: {
    defaults: [50000,2,30,12], limits: [[1000,200000,1000],[1,10,1],[1,120,1],[0,30,1]], inputs: "€%n%",
    fr: ["Facture avant escompte","Escompte proposé","Jours d’avance","Taux annuel du crédit","Escompte obtenu","Intérêts du crédit","Gain net estimé","Paiement anticipé sur une base de 360 jours"],
    en: ["Invoice before discount","Discount offered","Days paid early","Annual borrowing rate","Discount earned","Borrowing cost","Estimated net saving","Early payment on a 360-day basis"],
    es: ["Factura antes del descuento","Descuento ofrecido","Días de anticipo","Tipo anual del crédito","Descuento obtenido","Intereses del crédito","Ahorro neto estimado","Pago anticipado con base de 360 días"],
  },
  forty: {
    defaults: [2000000,2500000,300000], limits: [[500000,10000000,50000],[500000,10000000,50000],[-1000000,2000000,10000]], inputs: "€€€",
    fr: ["Chiffre d’affaires précédent","Chiffre d’affaires actuel","Free cash flow actuel","Croissance annuelle","Marge de free cash flow","Score combiné","Croissance et marge du même exercice"],
    en: ["Prior-year revenue","Current revenue","Current free cash flow","Annual growth","Free cash flow margin","Combined score","Growth and margin for the same year"],
    es: ["Ingresos del año anterior","Ingresos actuales","Flujo de caja libre actual","Crecimiento anual","Margen de flujo de caja libre","Puntuación conjunta","Crecimiento y margen del mismo ejercicio"],
  },
  dso: {
    inputs: "€nn",
    defaults: [3600000, 55, 45],
    limits: [[360000, 18000000, 36000], [0, 120, 1], [0, 120, 1]],
    fr: ["Ventes annuelles TTC", "DSO actuel (jours)", "DSO cible (jours)", "Encours actuel", "Encours cible", "Variation d’encours", "Encours client à ventes constantes"],
    en: ["Annual sales incl. VAT", "Current DSO (days)", "Target DSO (days)", "Current balance", "Target balance", "Change in receivables", "Receivables at constant sales"],
    es: ["Ventas anuales con IVA", "PMC actual (días)", "PMC objetivo (días)", "Saldo actual", "Saldo objetivo", "Variación del saldo", "Saldo de clientes a ventas constantes"],
  },
  breakeven: {
    inputs: "€%€",
    defaults: [30000, 40, 4000],
    limits: [[1000, 100000, 500], [5, 100, 1], [0, 20000, 100]],
    fr: ["Frais fixes mensuels", "Taux de marge sur coûts variables", "Coût mensuel du poste", "Avant embauche", "Après embauche", "Hausse du seuil", "Ventes mensuelles HT au seuil de rentabilité"],
    en: ["Monthly fixed costs", "Contribution margin ratio", "Monthly employment cost", "Before hiring", "After hiring", "Rise in break-even sales", "Monthly break-even sales excl. VAT"],
    es: ["Costes fijos mensuales", "Margen de contribución", "Coste mensual del puesto", "Antes de contratar", "Después de contratar", "Aumento del umbral", "Ventas mensuales sin IVA en el punto muerto"],
  },
  dpo: {
    defaults: [1800000,50,40], limits: [[360000,18000000,36000],[0,120,1],[0,120,1]], inputs: "€nn",
    fr: ["Achats annuels TTC","DPO actuel (jours)","DPO cible (jours)","Crédit actuel","Crédit cible","Variation du crédit","Encours fournisseur à achats constants"],
    en: ["Annual purchases incl. VAT","Current DPO (days)","Target DPO (days)","Current payables","Target payables","Change in payables","Payables at constant purchases"],
    es: ["Compras anuales con IVA","PMP actual (días)","PMP objetivo (días)","Saldo actual","Saldo objetivo","Variación del saldo","Saldo pendiente con proveedores"],
  },
  ageing: {
    defaults: [60000,20000,10000], limits: [[0,150000,1000],[0,100000,1000],[0,100000,1000]], inputs: "€€€",
    fr: ["Non échu","Échu en litige","Échu sans litige","Encours total","Total échu","À relancer sans litige","Priorités de recouvrement"],
    en: ["Not yet due","Overdue and disputed","Overdue and undisputed","Total receivables","Total overdue","Ready to chase","Collection priorities"],
    es: ["Pendiente de vencimiento","Vencido en disputa","Vencido sin incidencias","Saldo total","Total vencido","Para reclamar sin incidencias","Prioridades de cobro"],
  },
  cycle: {
    defaults: [50,45,30], limits: [[0,150,1],[0,120,1],[0,120,1]], inputs: "nnn",
    fr: ["Stock (jours)","Délai client (jours)","Délai fournisseur (jours)","Stock et créances","Crédit fournisseur","Cycle net","Durée de financement"],
    en: ["Inventory days","Receivable days","Payable days","Inventory and receivables","Supplier credit","Net cycle","Financing period"],
    es: ["Días de inventario","Días de cobro","Días de pago","Inventario y cobro","Crédito de proveedores","Ciclo neto","Periodo de financiación"],
  },
  contribution: {
    defaults: [80,70,54,100], limits: [[1,250,1],[1,250,1],[0,200,1],[1,1000,1]], inputs: "€€€n",
    fr: ["Prix initial HT","Prix proposé HT","Coût variable unitaire","Quantité vendue","Marge initiale","Marge proposée","Écart de marge","Marge totale à volume constant"],
    en: ["Original price excl. VAT","Proposed price excl. VAT","Variable cost per unit","Units sold","Original margin","Proposed margin","Change in margin","Total contribution at constant volume"],
    es: ["Precio inicial sin IVA","Precio propuesto sin IVA","Coste variable unitario","Unidades vendidas","Margen inicial","Margen propuesto","Variación del margen","Contribución total a volumen constante"],
  },
  variance: {
    defaults: [100,50,120,55], limits: [[0,500,1],[0,200,1],[0,500,1],[0,200,1]], inputs: "n€n€",
    fr: ["Quantité prévue","Prix prévu","Quantité réelle","Prix réel","Effet volume","Effet prix","Écart total","Dépense réelle moins budget"],
    en: ["Budgeted units","Budgeted price","Actual units","Actual price","Volume effect","Price effect","Total variance","Actual spend less budget"],
    es: ["Unidades previstas","Precio previsto","Unidades reales","Precio real","Efecto cantidad","Efecto precio","Desviación total","Gasto real menos presupuesto"],
  },
  committed: {
    defaults: [12000,9000,2000,3000], limits: [[0,50000,500],[0,50000,500],[0,30000,500],[0,30000,500]], inputs: "€€€€",
    fr: ["Budget autorisé","Déjà facturé","Commandé non facturé","Nouveau devis","Disponible avant devis","Devis à valider","Solde après devis","Capacité d’engagement HT"],
    en: ["Approved budget","Invoiced to date","Ordered but not invoiced","New quote","Available before quote","Proposed order","Remaining after quote","Available budget excl. VAT"],
    es: ["Presupuesto aprobado","Ya facturado","Pedidos sin facturar","Nueva oferta","Disponible antes","Oferta pendiente","Saldo tras aceptar","Presupuesto disponible sin IVA"],
  },
  nrr: {
    defaults: [100000,10000,15000], limits: [[50000,300000,1000],[0,50000,1000],[0,100000,1000]], inputs: "€€€",
    fr: ["MRR initial","Résiliations et baisses","Extensions","MRR initial","MRR final","NRR","Clients présents au départ"],
    en: ["Opening MRR","Churn and downgrades","Expansion","Opening MRR","Closing MRR","NRR","Customers in the opening cohort"],
    es: ["MRR inicial","Bajas y reducciones","Ampliaciones","MRR inicial","MRR final","NRR","Clientes de la cohorte inicial"],
  },
  debt: {
    defaults: [500000,100000,20000], limits: [[0,2000000,5000],[0,800000,5000],[0,300000,1000]], inputs: "€€€",
    fr: ["Dette financière brute","Trésorerie disponible","Trésorerie bloquée","Tout le solde déduit","Disponible seul déduit","Écart de périmètre","Dette nette selon la trésorerie retenue"],
    en: ["Gross financial debt","Available cash","Restricted cash","All cash deducted","Only available cash deducted","Difference","Net debt under two cash definitions"],
    es: ["Deuda financiera bruta","Efectivo disponible","Efectivo restringido","Deduciendo todo","Solo el disponible","Diferencia","Deuda neta según el efectivo deducido"],
  },
  factoring: {
    defaults: [100000,10,1000], limits: [[10000,300000,1000],[0,30,1],[0,3000,50]], inputs: "€%€",
    fr: ["Factures cédées","Retenue de garantie","Frais prélevés","Montant cédé","Avance avant frais","Versement immédiat","À la cession"],
    en: ["Invoices assigned","Reserve rate","Upfront fees","Face value","Advance before fees","Cash received today","On assignment"],
    es: ["Facturas cedidas","Retención en garantía","Gastos iniciales","Importe cedido","Anticipo antes de gastos","Ingreso inmediato","Al ceder las facturas"],
  },
  capex: {
    defaults: [30000,1000,36,100], limits: [[5000,90000,500],[300,3000,50],[1,84,1],[0,500,10]], inputs: "€€n€",
    fr: ["Prix d’achat","Location mensuelle","Durée en mois","Entretien mensuel si achat","Achat et entretien","Location tout compris","Location moins achat","Décaissements cumulés"],
    en: ["Purchase price","Monthly rental","Months","Monthly upkeep if bought","Purchase and upkeep","All-inclusive rental","Rental less ownership","Cumulative cash outflows"],
    es: ["Precio de compra","Alquiler mensual","Meses","Mantenimiento mensual si se compra","Compra y mantenimiento","Alquiler con todo incluido","Alquiler menos compra","Pagos acumulados"],
  },
  unit: {
    defaults: [1000,20,100], limits: [[0,5000,50],[1,100,1],[10,500,10]], inputs: "€€n",
    fr: ["Réglage du lot","Coût variable unitaire","Unités conformes","Réglage par unité","Coût variable unitaire","Coût de revient unitaire","Coûts par unité conforme"],
    en: ["Batch setup","Variable cost per unit","Saleable units","Setup per unit","Variable cost per unit","Unit cost","Cost per saleable unit"],
    es: ["Preparación del lote","Coste variable unitario","Unidades aptas","Preparación por unidad","Coste variable unitario","Coste unitario","Coste por unidad apta"],
  },
  vesting: {
    defaults: [4800,48,18], limits: [[240,24000,240],[12,60,12],[0,60,1]], inputs: "nnn",
    fr: ["Options attribuées","Durée en mois","Mois révolus","Options attribuées","Options non acquises","Options acquises","Après application du seuil de 12 mois"],
    en: ["Options granted","Vesting term in months","Completed months","Options granted","Unvested options","Vested options","With a 12-month cliff"],
    es: ["Opciones concedidas","Duración en meses","Meses completos","Opciones concedidas","Opciones pendientes","Opciones consolidadas","Con un periodo mínimo de 12 meses"],
  },
  fund: {
    defaults: [700000,560000,170000], limits: [[100000,1500000,10000],[0,1200000,10000],[-200000,500000,5000]], inputs: "€€€",
    fr: ["Ressources stables","Emplois stables","BFR total","Fonds de roulement","BFR","Trésorerie nette","Équilibre du bilan"],
    en: ["Long-term funding","Non-current assets","Net short-term needs excluding cash and bank overdrafts","Net working capital","Net funding requirement","Net cash","Balance sheet funding"],
    es: ["Recursos permanentes","Activo no corriente","Necesidades netas sin tesorería ni descubiertos","Fondo de maniobra","Necesidades netas","Tesorería neta","Equilibrio del balance"],
  },
  markup: {
    defaults: [60,100], limits: [[1,200,1],[1,300,1]], inputs: "€€",
    fr: ["Coût d’achat HT","Prix de vente HT","Taux de marge sur coût","Taux de marque sur vente","Marge par vente","Deux bases de calcul"],
    en: ["Purchase cost ex VAT","Selling price ex VAT","Markup on cost","Margin on sales","Profit per item before overheads","Two denominators"],
    es: ["Coste de compra sin IVA","Precio de venta sin IVA","Margen sobre coste","Margen sobre ventas","Margen por unidad","Dos bases de cálculo"],
  },
  gross: {
    defaults: [200000,30000,120000,40000], limits: [[10000,500000,1000],[0,100000,1000],[100000,300000,1000],[0,100000,1000]], inputs: "€€€€",
    fr: ["Ventes nettes HT","Stock initial","Achats nets","Stock final","Ventes nettes","Coût des ventes","Marge brute en %","Résultat commercial"],
    en: ["Net sales ex VAT","Opening stock","Net purchases","Closing stock","Net sales","Cost of goods sold","Gross margin","Trading results"],
    es: ["Ventas netas sin IVA","Existencias iniciales","Compras netas","Existencias finales","Ventas netas","Coste de ventas","Margen bruto en %","Resultado comercial"],
  },
  dscr: {
    defaults: [120000,80000,20000], limits: [[0,400000,1000],[1000,250000,1000],[0,50000,500]], inputs: "€€€",
    fr: ["Flux disponible pour la dette","Capital à rembourser","Intérêts à payer","Flux disponible","Service de la dette","DSCR","Couverture sur la période"],
    en: ["Cash available for debt service","Principal due","Interest due","Available cash flow","Debt service","DSCR","Coverage for the period"],
    es: ["Flujo disponible para la deuda","Principal a devolver","Intereses a pagar","Flujo disponible","Servicio de la deuda","DSCR","Cobertura del periodo"],
  },
  recon: {
    defaults: [85000,4000,1000,81500], limits: [[-50000,200000,500],[0,25000,100],[0,25000,100],[-50000,200000,500]], inputs: "€€€€",
    fr: ["Solde du relevé","Paiements en transit","Encaissements en transit","Solde comptable","Relevé ajusté","Comptabilité","Écart à justifier","Au jour de clôture"],
    en: ["Bank statement balance","Outstanding payments","Deposits in transit","Ledger balance","Adjusted statement","Ledger","Unexplained difference","At period end"],
    es: ["Saldo del extracto","Pagos en tránsito","Cobros en tránsito","Saldo contable","Extracto ajustado","Contabilidad","Diferencia pendiente","A fecha de cierre"],
  },
  fcf: {
    defaults: [180000,65000], limits: [[-100000,400000,1000],[0,300000,1000]], inputs: "€€",
    fr: ["Flux de trésorerie d’exploitation","Investissements payés","Flux d’exploitation","Investissements","Free cash flow","Trésorerie générée sur la période"],
    en: ["Operating cash flow","Capital expenditure paid","Operating cash flow","Capital expenditure","Free cash flow","Cash generated in the period"],
    es: ["Flujo de caja operativo","Inversión pagada","Flujo operativo","Inversión","Flujo de caja libre","Caja generada en el periodo"],
  },
  payroll: {
    defaults: [50000,3000,9,3], limits: [[0,150000,1000],[1000,10000,100],[0,12,1],[0,12,1]], inputs: "€€nn",
    fr: ["Équipe en place par mois","Brut mensuel par recrue","Mois payés, première recrue","Mois payés, seconde recrue","Équipe en place sur un an","Nouvelles recrues sur l’exercice","Masse salariale brute","Budget annuel hors cotisations patronales"],
    en: ["Existing monthly payroll","Monthly gross pay per hire","Months paid to first hire","Months paid to second hire","Existing annual payroll","New hires this year","Gross payroll","Annual budget before employer contributions"],
    es: ["Equipo actual al mes","Bruto mensual por incorporación","Meses de la primera incorporación","Meses de la segunda incorporación","Equipo actual al año","Altas del ejercicio","Masa salarial bruta","Presupuesto anual sin cuotas empresariales"],
  },
  fte: {
    defaults: [8,2,50], limits: [[0,50,1],[1,20,1],[10,90,5]], inputs: "nn%",
    fr: ["Temps pleins","Temps partiels","Quotité de chaque temps partiel","Personnes","Équivalents temps plein","Écart en postes à temps plein","Effectif et capacité"],
    en: ["Full-time staff","Part-time staff","Share of full-time hours per part-timer","Headcount","Full-time equivalents","Gap in full-time posts","Staff and capacity"],
    es: ["Personas a jornada completa","Personas a tiempo parcial","Porcentaje de cada jornada parcial","Personas","Equivalentes a tiempo completo","Diferencia en puestos completos","Plantilla y capacidad"],
  },
  caf: {
    defaults: [40000,25000,5000,35000], limits: [[-50000,200000,1000],[0,100000,1000],[0,30000,1000],[-100000,150000,1000]], inputs: "€€€€",
    fr: ["Résultat net","Dotations","Reprises","Hausse du BFR","Résultat net","CAF simplifiée","Flux après variation du BFR","Du résultat au flux potentiel puis encaissé"],
    en: ["Net income","Non-cash charges","Reversals","Increase in working capital needs","Net income","Simplified CAF","Cash after working capital changes","Earnings and operating cash"],
    es: ["Resultado neto","Dotaciones","Reversiones","Aumento de las necesidades de circulante","Resultado neto","CAF simplificada","Flujo tras variar el circulante","Del resultado a la caja"],
  },
  marginal: {
    defaults: [1800,600,200,14], limits: [[0,10000,100],[0,3000,50],[10,1000,10],[1,100,1]], inputs: "€€n€",
    fr: ["Surcoût de production du lot","Transport express du lot","Unités supplémentaires","Prix proposé par unité","Coût par unité ajoutée","Prix proposé","Gain sur la commande","Commande supplémentaire"],
    en: ["Incremental batch cost","Express freight for the batch","Extra units","Offer per unit","Cost per extra unit","Offered price","Incremental profit","Additional order"],
    es: ["Coste adicional del lote","Transporte urgente del lote","Unidades adicionales","Oferta por unidad","Coste por unidad adicional","Precio ofrecido","Resultado incremental","Pedido adicional"],
  },
  op: {
    defaults: [300000,280000,30000], limits: [[0,800000,5000],[0,800000,5000],[0,150000,1000]], inputs: "€€€",
    fr: ["Produits d’exploitation","Charges hors dotations","Dotations d’exploitation","Produits","Charges totales d’exploitation","Résultat d’exploitation","Activité de la période"],
    en: ["Operating revenue","Costs before depreciation","Depreciation","Revenue","Total operating costs","Operating profit","Operations for the period"],
    es: ["Ingresos de explotación","Gastos antes de amortizaciones","Amortizaciones","Ingresos","Gastos totales de explotación","Resultado de explotación","Actividad del periodo"],
  },
  arpu: {
    defaults: [30000,300,700], limits: [[0,200000,500],[10,2000,10],[0,5000,10]], inputs: "€nn",
    fr: ["Revenu mensuel","Utilisateurs payants","Utilisateurs gratuits","Payants","Gratuits","ARPU mensuel","Utilisateurs actifs du mois"],
    en: ["Monthly revenue","Paying users","Free users","Paying","Free","Monthly ARPU","Monthly active users"],
    es: ["Ingresos del mes","Usuarios de pago","Usuarios gratuitos","De pago","Gratuitos","ARPU mensual","Usuarios activos del mes"],
  },
  earn: {
    defaults: [1500000,500000,450000,400000], limits: [[0,5000000,50000],[0,1500000,10000],[0,1500000,10000],[0,1000000,10000]], inputs: "€€€€",
    fr: ["Prix fixe","Plafond du complément","EBITDA réalisé","Seuil d’EBITDA","Prix fixe","Complément obtenu","Prix total","Deux fois le dépassement, sous plafond"],
    en: ["Fixed price","Earn-out cap","Actual EBITDA","EBITDA threshold","Fixed price","Earn-out earned","Total price","Twice the excess, subject to the cap"],
    es: ["Precio fijo","Tope del pago variable","EBITDA real","Umbral de EBITDA","Precio fijo","Pago variable obtenido","Precio total","Doble del exceso con límite"],
  },
  roic: {
    defaults: [100000,20,900000,1100000], limits: [[-250000,500000,5000],[0,50,1],[100000,3000000,10000],[100000,3000000,10000]], inputs: "€%€€",
    fr: ["Résultat d’exploitation","Taux d’impôt théorique","Capital investi initial","Capital investi final","Capital de départ","Capital de clôture","ROIC annuel","Capital investi sur l’exercice"],
    en: ["Operating profit","Assumed tax rate","Opening invested capital","Closing invested capital","Opening capital","Closing capital","Annual ROIC","Invested capital during the year"],
    es: ["Resultado de explotación","Tipo impositivo supuesto","Capital invertido inicial","Capital invertido final","Capital inicial","Capital al cierre","ROIC anual","Capital invertido en el ejercicio"],
  },
  deferred: {
    defaults: [12000,3], limits: [[1200,120000,1200],[0,12,1]], inputs: "€n",
    fr: ["Abonnement annuel HT","Mois de service écoulés","Abonnement encaissé","Produit acquis","Produit constaté d’avance","Service uniforme sur douze mois"],
    en: ["Annual contract ex VAT","Months delivered","Cash collected","Revenue recognised","Deferred revenue","Even service over twelve months"],
    es: ["Suscripción anual sin IVA","Meses de servicio prestado","Importe cobrado","Ingreso devengado","Ingreso anticipado","Servicio uniforme durante doce meses"],
  },
  current: {
    defaults: [40000,50000,60000,100000], limits: [[0,250000,1000],[0,250000,1000],[0,250000,1000],[10000,500000,1000]], inputs: "€€€€",
    fr: ["Trésorerie","Créances à court terme","Stocks","Passif courant","Actif courant","Passif courant","Ratio de liquidité générale","Couverture à court terme"],
    en: ["Cash","Current receivables","Inventory","Current liabilities","Current assets","Current liabilities","Current ratio","Short-term coverage"],
    es: ["Tesorería","Derechos de cobro a corto plazo","Existencias","Pasivo corriente","Activo corriente","Pasivo corriente","Ratio de liquidez","Cobertura a corto plazo"],
  },
  day: {
    defaults: [12000,15,20,8], limits: [[1000,50000,500],[1,60,1],[1,60,1],[1,12,1]], inputs: "€nnn",
    fr: ["Forfait HT","Jours prévus","Jours travaillés","Heures par jour","TJM prévu","TJM réalisé","Taux horaire réalisé","Du devis au temps passé"],
    en: ["Fee excl. VAT","Days quoted","Days worked","Hours per day","Quoted day rate","Effective day rate","Effective hourly rate","What the project pays"],
    es: ["Precio sin IVA","Días previstos","Días trabajados","Horas al día","Tarifa diaria prevista","Tarifa diaria real","Precio real por hora","Del presupuesto a las horas reales"],
  },
  convert: {
    defaults: [500000,20000,10], limits: [[50000,2000000,10000],[0,150000,1000],[1,100,1]], inputs: "€€€",
    fr: ["Principal","Intérêts courus","Prix par action","Principal seul","Avec intérêts","Actions supplémentaires","Nombre théorique d’actions"],
    en: ["Principal","Accrued interest","Price per share","Principal only","Including interest","Additional shares","Theoretical share count"],
    es: ["Principal","Intereses devengados","Precio por acción","Solo principal","Con intereses","Acciones adicionales","Número teórico de acciones"],
  },
  prepaid: {
    defaults: [12000,3], limits: [[1200,60000,1200],[0,12,1]], inputs: "€n",
    fr: ["Prime annuelle","Mois écoulés","Prime totale","Charge de l’exercice","Charge constatée d’avance","Répartition de la prime"],
    en: ["Annual premium","Months elapsed","Total premium","Expense this year","Prepayment","Insurance allocation"],
    es: ["Prima anual","Meses transcurridos","Prima total","Gasto del ejercicio","Gasto anticipado","Reparto de la prima"],
  },
  accrued: {
    defaults: [8000,8400], limits: [[0,30000,100],[0,30000,100]], inputs: "€€",
    fr: ["Estimation HT","Facture reçue HT","Charge estimée","Coût facturé","Écart à expliquer","Contrôle à réception"],
    en: ["Estimate excl. VAT","Invoice excl. VAT","Accrued expense","Invoiced cost","Difference to investigate","Invoice reconciliation"],
    es: ["Estimación sin IVA","Factura sin IVA","Gasto estimado","Coste facturado","Diferencia por revisar","Conciliación de la factura"],
  },
  "cap-table": {
    defaults: [80000,20000,25000], limits: [[1000,200000,1000],[0,150000,1000],[0,200000,1000]], inputs: "nnn",
    fr: ["Actions du fondateur","Autres actions existantes","Actions créées","Avant la levée","Après la levée","Part du fondateur après levée","Capital en nombre d’actions"],
    en: ["Founder shares","Other existing shares","New shares issued","Before the round","After the round","Founder ownership after funding","Shares outstanding"],
    es: ["Acciones del fundador","Otras acciones existentes","Acciones nuevas","Antes de la ronda","Después de la ronda","Participación final del fundador","Capital en acciones"],
  },
  fixed: {
    defaults: [500,10,10000], limits: [[0,5000,50],[0,100,1],[0,100000,500]], inputs: "€nn",
    fr: ["Forfait mensuel","Centimes par envoi","Envois du mois","Part fixe","Part variable","Coût mensuel","Décomposition du contrat"],
    en: ["Monthly base fee","Cents per message","Messages sent","Fixed cost","Variable cost","Monthly cost","Contract breakdown"],
    es: ["Cuota mensual","Céntimos por envío","Envíos del mes","Coste fijo","Coste variable","Coste mensual","Desglose del contrato"],
  },
  safety: {
    defaults: [125000,100000], limits: [[10000,500000,5000],[0,500000,5000]], inputs: "€€",
    fr: ["Ventes HT","Seuil de rentabilité","Ventes réalisées","Ventes au seuil","Indice de sécurité","Écart au seuil de rentabilité"],
    en: ["Sales excl. VAT","Break-even revenue","Actual sales","Break-even sales","Margin of safety (%)","Sales against break-even"],
    es: ["Ventas sin IVA","Umbral de rentabilidad","Ventas reales","Ventas de equilibrio","Margen de seguridad (%)","Ventas y punto de equilibrio"],
  },
  stock: {
    defaults: [720000,90000,150000], limits: [[0,2000000,10000],[10000,500000,5000],[10000,500000,5000]], inputs: "€€€",
    fr: ["Coût annuel des ventes","Stock initial","Stock final","Début d’exercice","Fin d’exercice","Rotations par an","Stocks valorisés au coût"],
    en: ["Annual cost of goods sold","Opening inventory","Closing inventory","Opening balance","Closing balance","Turns per year","Inventory at cost"],
    es: ["Coste anual de ventas","Existencias iniciales","Existencias finales","Saldo inicial","Saldo final","Rotaciones al año","Existencias a coste"],
  },
  sensitivity: {
    defaults: [2000000,1,12000], limits: [[100000,10000000,100000],[0,10,1],[0,100000,1000]], inputs: "€n€",
    fr: ["Ventes annuelles","Gain de marge en points","Hausse annuelle du loyer","Gain de marge","Surcoût du loyer","Variation du résultat","Effets annuels sur le résultat"],
    en: ["Annual sales","Margin gain in percentage points","Annual rent increase","Extra gross profit","Extra rent","Change in operating profit","Annual profit drivers"],
    es: ["Ventas anuales","Mejora del margen en puntos","Subida anual del alquiler","Margen adicional","Sobrecoste del alquiler","Variación del resultado","Efectos anuales en el resultado"],
  },
  zero: {
    defaults: [100,82,30], limits: [[0,500,1],[0,500,1],[1,150,1]], inputs: "nn€",
    fr: ["Licences actuelles","Licences nécessaires","Prix mensuel par licence","Reconduction sur un an","Besoin sur un an","Économie annuelle potentielle","Budget annuel des licences"],
    en: ["Current licences","Licences needed","Monthly cost per licence","Annual renewal","Annual requirement","Potential annual saving","Annual licence spend"],
    es: ["Licencias actuales","Licencias necesarias","Precio mensual por licencia","Renovación anual","Necesidad anual","Ahorro anual potencial","Presupuesto anual de licencias"],
  },
} satisfies Record<Metric, {defaults:number[]; limits:number[][]; inputs:string} & Record<Locale,string[]>>;

// The three output rows are the two plotted measures and the labelled result.
export function comparison(id: Metric, [a,b,c,d]: number[]) {
  switch (id) {
    case "quick": return [a+b,c,(a+b)/c];
    case "opmargin": return [a,a-b-c,100*(a-b-c)/a];
    case "analytic": return [a,b+c,a-b-c];
    case "standard": return [a*b,a*c,a*(c-b)];
    case "deposit": return [a*b/100,c,a*b/100-c];
    case "dilution": return [a,a*(100-b)*(100-c)/10000,a-a*(100-b)*(100-c)/10000];
    case "safe": return [100*a/b,a*(100-c)/b,a*c/b];
    case "payback": return [a,b*c/100,100*a/(b*c)];
    case "closing": return [Math.max(a,b,c),d,Math.max(a,b,c)+d];
    case "matching": return [c*d,Math.min(a,b,c)*d,(c-Math.min(a,b,c))*d];
    case "creditline": return [a,b+c,a-b-c];
    case "absorption": return [a,b*d/c,a+b*d/c];
    case "flex": return [a+b*c,d,d-a-b*c];
    case "yearend": return [a,b+c,b+c-a];
    case "cohort": return [a+b+c,a+b,100*(a+b)/(a+b+c)];
    case "equity": return [a,b-c,a-b+c];
    case "adjusted": return [a,b-c,a+b-c];
    case "targetwc": return [a*b/360,c,c-a*b/360];
    case "sod": return [a+c,b+c,c];
    case "trail": return [a+b+c,b+c,100*a/(a+b+c)];
    case "netcash": return [a+b,c,a+b-c];
    case "leverage": return [a-b,a*(100+c)/100-b,a*c/100];
    case "interest": return [a,b+c,a/(b+c)];
    case "cutoff": return [a,a-b+c,c-b];
    case "covenant": return [a*b,c,a*b-c];
    case "rolling": return [a,a-b+c+d,c-b+d];
    case "receivables": return [a+b,c+d,a+b-c-d];
    case "allocation": return [a*b/100,a*c/100,a*(c-b)/100];
    case "discount": {
      const saving = a*b/100;
      const cost = (a-saving)*d*c/36000;
      return [saving,cost,saving-cost];
    }
    case "forty": return [100*(b-a)/a,100*c/b,100*(b-a)/a+100*c/b];
    case "factoring": {
      const advance = a*(100-b)/100;
      return [a,advance,advance-c];
    }
    case "capex": return [a+c*d,b*c,b*c-a-c*d];
    case "day": return [a/b,a/c,a/(c*d)];
    case "convert": return [a/c,(a+b)/c,b/c];
    case "prepaid": return [a,a*b/12,a*(12-b)/12];
    case "accrued": return [a,b,b-a];
    case "cap-table": return [a+b,a+b+c,100*a/(a+b+c)];
    case "fixed": return [a,b*c/100,a+b*c/100];
    case "safety": return [a,b,100*(a-b)/a];
    case "stock": return [b,c,2*a/(b+c)];
    case "sensitivity": return [a*b/100,c,a*b/100-c];
    case "zero": return [12*a*c,12*b*c,12*(a-b)*c];
    case "unit": return [a/c,b,a/c+b];
    case "vesting": {
      const vested = c<12 ? 0 : Math.floor(a*Math.min(c,b)/b);
      return [a,a-vested,vested];
    }
    case "fund": return [a-b,c,a-b-c];
    case "markup": return [100*(b-a)/a,100*(b-a)/b,b-a];
    case "gross": return [a,b+c-d,100*(a-b-c+d)/a];
    case "dscr": return [a,b+c,a/(b+c)];
    case "recon": return [a-b+c,d,a-b+c-d];
    case "fcf": return [a,b,a-b];
    case "payroll": return [12*a,b*(c+d),12*a+b*(c+d)];
    case "fte": return [a+b,a+b*c/100,b*(100-c)/100];
    case "caf": return [a,a+b-c,a+b-c-d];
    case "marginal": return [(a+b)/c,d,c*d-a-b];
    case "op": return [a,b+c,a-b-c];
    case "arpu": return [b,c,a/(b+c)];
    case "earn": {
      const payout = Math.min(b,2*Math.max(0,c-d));
      return [a,payout,a+payout];
    }
    case "roic": return [c,d,2*a*(100-b)/(c+d)];
    case "deferred": return [a,a*b/12,a*(12-b)/12];
    case "current": return [a+b+c,d,(a+b+c)/d];
    case "ageing": return [a+b+c, b+c, c];
    case "cycle": return [a+b, c, a+b-c];
    case "variance": return [(c-a)*b, (d-b)*c, c*d-a*b];
    case "committed": return [a-b-c, d, a-b-c-d];
    case "nrr": return [a, a-b+c, Math.round(1000*(a-b+c)/a)/10];
    case "debt": return [a-b-c, a-b, c];
    case "contribution": return [(a-c)*d, (b-c)*d, (b-a)*d];
    case "breakeven":
    case "dso":
    case "dpo": {
      const pair = id === "breakeven" ? [100*a/b, 100*(a+c)/b] : [a*b/360, a*c/360];
      const [before, after] = pair.map(Math.round);
      return [before,after,after-before];
    }
  }
}

export function resultText(id:Metric, locale:Locale, value:number, row:number) {
  if (id==="closing") return value+(locale==="fr" ? " j" : " d");
  if (id==="payback") {
    if (row<2) return value.toLocaleString(INTL_LOCALE[locale],{style:"currency",currency:"EUR"});
    const unit = locale==="fr" ? "mois" : locale==="en" ? (value===1 ? "month" : "months") : (value===1 ? "mes" : "meses");
    return value.toLocaleString(INTL_LOCALE[locale],{maximumFractionDigits:3})+" "+unit;
  }
  if (id==="safe" || id==="dilution" || (id==="opmargin" && row===2)) {
    const unit = row===2 && id!=="opmargin" ? " pts" : locale==="en" ? "%" : " %";
    return value.toLocaleString(INTL_LOCALE[locale],{maximumFractionDigits:3})+unit;
  }
  if (id==="cohort" || id==="trail") {
    if (row<2) return value.toLocaleString(INTL_LOCALE[locale]);
    return value.toLocaleString(INTL_LOCALE[locale],{maximumFractionDigits:1})+(locale==="en" ? "%" : " %");
  }
  if (id==="sod") return value.toLocaleString(INTL_LOCALE[locale]);
  if (id==="forty") return value.toLocaleString(INTL_LOCALE[locale],{maximumFractionDigits:1})+(row===2 ? " pts" : locale==="en" ? "%" : " %");
  if (id==="convert" || (id==="cap-table" && row<2) || id==="vesting" || id==="fte" || (id==="arpu" && row<2)) return value.toLocaleString(INTL_LOCALE[locale]);
  if (id==="absorption" || id==="day" || id==="unit" || id==="marginal" || id==="arpu") return value.toLocaleString(INTL_LOCALE[locale],{style:"currency",currency:"EUR"});
  if ((id==="interest" || id==="stock" || id==="dscr" || id==="quick" || id==="current") && row===2) return value.toLocaleString(INTL_LOCALE[locale],{maximumFractionDigits:3})+" ×";
  if ((id==="markup" && row<2) || ((id==="cap-table" || id==="safety" || id==="gross" || id==="roic") && row===2))
    return value.toLocaleString(INTL_LOCALE[locale],{maximumFractionDigits:1})+(locale==="en"?"%":" %");
  if (id==="cycle") return value + {fr:" j",en:" d",es:" d"}[locale];
  if (id==="nrr" && row===2) return value.toLocaleString(INTL_LOCALE[locale])+(locale==="en"?"%":" %");
  return euros(locale).format(value);
}

export function euros(locale: Locale) {
  return new Intl.NumberFormat(INTL_LOCALE[locale],{style:"currency",currency:"EUR",maximumFractionDigits:0});
}
