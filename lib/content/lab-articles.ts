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
      es: 'Migración de ERP en finanzas. ¿Cuándo dar el visto bueno?',
    },
    description: {
      fr: 'Avant de changer d’ERP, vérifiez les créances, les avoirs et les échéances. Testez un écart de 2 000 € et préparez la décision de bascule.',
      en: 'Before switching ERP systems, check open invoices, credit notes and due dates. Try a €2,000 discrepancy and decide whether to go live.',
      es: 'Compruebe facturas pendientes, abonos y vencimientos antes de cambiar de ERP. Pruebe un descuadre de 2.000 € y decida si autoriza el cambio.',
    },
    image: {
      fr: '/images/blog/illustrations/lab-erp-fr.webp',
      en: '/images/blog/illustrations/lab-erp-en.webp',
      es: '/images/blog/illustrations/lab-erp-es.webp',
    },
    alt: {
      fr: 'Après retrait du doublon de l’avoir AV-042, les créances passent de 122 000 € à 124 000 €.',
      en: 'Removing duplicate credit note AV-042 restores receivables from €122,000 to €124,000.',
      es: 'Al eliminar el duplicado del abono AV-042, el saldo pasa de 122.000 € a 124.000 €.',
    },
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
      es: 'Control presupuestario mensual. ¿Cuánto puede gastar?',
    },
    description: {
      fr: 'Calculez le budget disponible après les commandes non facturées. Un exemple chiffré montre qui peut signer un devis et comment éviter un double compte.',
      en: 'Calculate the budget left after open orders. Test a new quote, check who can approve it and avoid counting an invoice twice.',
      es: 'Calcule el presupuesto disponible tras descontar los pedidos sin factura. Compruebe quién puede autorizar una compra y evite duplicar gastos.',
    },
    image: {
      fr: '/images/blog/illustrations/lab-budget-fr.webp',
      en: '/images/blog/illustrations/lab-budget-en.webp',
      es: '/images/blog/illustrations/lab-budget-es.webp',
    },
    alt: {
      fr: 'Sur 50 000 € de budget, 31 000 € sont comptabilisés et 12 000 € restent à facturer. Il reste 7 000 €.',
      en: 'Of the €50,000 budget, €31,000 is posted and €12,000 is committed, leaving €7,000 available.',
      es: 'De 50.000 € quedan 7.000 € tras contabilizar 31.000 € y reservar 12.000 € para pedidos pendientes.',
    },
    demo: 'budget',
  },
};
export type LabTopic = keyof typeof labArticles;
export const labImages = Object.fromEntries(Object.values(labArticles).flatMap(article =>
  (['fr','en','es'] as const).map(locale => [
    article.paths[locale].split('/').pop()!, { src: article.image[locale], cover: article.image[locale], alt: article.alt[locale] },
  ])
));
