export const LAB_DATE = '2026-12-16';
export const labArticles = {
  erp: {
    paths: {
      fr: '/ressources/blog/migration-erp-finance',
      en: '/en/resources/blog/erp-migration-finance',
      es: '/es/recursos/blog/migracion-erp-finanzas',
    },
    title: {
      fr: 'Migration ERP financière : quand donner le feu vert ?',
      en: 'ERP migration for finance teams: when to go live',
      es: 'Migración de ERP en finanzas. ¿cuándo dar el visto bueno?',
    },
    description: {
      fr: 'Avant de changer d’ERP, vérifiez les créances, les avoirs et les échéances. Testez un écart de 2 000 € et préparez la décision de bascule.',
      en: 'Before switching ERP systems, check open invoices, credit notes and due dates. Try a €2,000 discrepancy and decide whether to go live.',
      es: 'Compruebe facturas pendientes, abonos y vencimientos antes de cambiar de ERP. Pruebe un descuadre de 2.000 € y decida si autoriza el cambio.',
    },
    image: '/images/blog/illustrations/essentiels-outils-tech-finance.webp',
    alt: {fr:'Outils connectés de la direction financière',en:'Connected tools for the finance team',es:'Herramientas conectadas del equipo financiero'},
    demo: 'migration-erp',
  },
  budget: {
    paths: {
      fr: '/ressources/blog/suivi-budgetaire-mensuel',
      en: '/en/resources/blog/monthly-budget-tracking',
      es: '/es/recursos/blog/control-presupuestario-mensual',
    },
    title: {
      fr: 'Suivi budgétaire mensuel : combien reste-t-il à engager ?',
      en: 'Monthly budget tracking: how much can you commit?',
      es: 'Control presupuestario mensual. ¿cuánto puede gastar?',
    },
    description: {
      fr: 'Calculez le budget disponible après les commandes non facturées. Un exemple chiffré montre qui peut signer un devis et comment éviter un double compte.',
      en: 'Calculate the budget left after open orders. Test a new quote, check who can approve it and avoid counting an invoice twice.',
      es: 'Calcule el presupuesto disponible tras descontar los pedidos sin factura. Compruebe quién puede autorizar una compra y evite duplicar gastos.',
    },
    image: '/images/blog/illustrations/tableau-de-bord-financier-startup-12-kpis.webp',
    alt: {fr:'Tableau de bord des indicateurs financiers',en:'Dashboard of financial indicators',es:'Cuadro de mando de indicadores financieros'},
    demo: 'budget',
  },
};
export type LabTopic = keyof typeof labArticles;
export const labImages = Object.fromEntries(Object.values(labArticles).flatMap(article =>
  (['fr','en','es'] as const).map(locale => [
    article.paths[locale].split('/').pop()!, { src: article.image, cover: article.image, alt: article.alt[locale] },
  ])
));
