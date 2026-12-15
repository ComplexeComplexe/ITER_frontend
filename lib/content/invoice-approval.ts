export const INVOICE_DATE = '2026-12-15';
export const INVOICE_PATHS = {
  fr: '/ressources/blog/ia-validation-facture',
  en: '/en/resources/blog/ai-invoice-approval',
  es: '/es/recursos/blog/ia-aprobacion-facturas',
} as const;

export const INVOICE_INSIGHT = {
  source: INVOICE_PATHS.fr,
  paths: INVOICE_PATHS,
  title: {
    fr: 'Votre IA peut-elle valider une facture sans votre accord ?',
    en: 'Can AI approve an invoice without your sign-off?',
    es: '¿Puede la IA aprobar una factura sin su autorización?',
  },
  category: { fr: 'IA et finance', en: 'AI and finance', es: 'IA y finanzas' },
  excerpt: {
    fr: '100 chaises facturées, 80 livrées. Comment éviter de payer 960 € de trop quand l’IA valide une facture conforme au bon de commande ?',
    en: 'You ordered 100 chairs and received 80. How do you keep €960 out of the payment run when AI finds an exact match with the purchase order?',
    es: 'Su empresa pide 100 sillas y recibe 80. ¿Cómo evitar que se paguen 960 € de más si la IA comprueba que la factura coincide con el pedido?',
  },
  image: {
    src: '/images/blog/illustrations/ia-validation-facture.webp',
    width: 1600,
    height: 900,
    alt: {
      fr: 'Une main arrête un bras robotisé sur le point de tamponner une facture.',
      en: 'A hand stops a robotic arm just before it stamps an invoice.',
      es: 'Una mano detiene un brazo robótico a punto de sellar una factura.',
    },
  },
};

export const invoiceIllustrations = Object.fromEntries(
  (['fr', 'en', 'es'] as const).map(locale => [
    INVOICE_PATHS[locale].split('/').pop()!,
    { src: INVOICE_INSIGHT.image.src, alt: INVOICE_INSIGHT.image.alt[locale] },
  ]),
);
