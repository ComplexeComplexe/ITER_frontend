---
name: "Posición de tesorería"
title: "Posición de tesorería y saldos bancarios | Iter Advisors"
headline: "¿Cómo se calcula la posición de tesorería de varias cuentas?"
summary: "Sume los saldos positivos y reste los descubiertos utilizados. Compruebe los traspasos pendientes y separe el crédito aún disponible."
---
La posición neta de tesorería bancaria recoge el dinero en cuenta una vez descontados los descubiertos. Este cálculo diario excluye los préstamos a largo plazo.

El viernes, una tienda tiene 95.000 € en su cuenta principal y 15.000 € en otra. La tercera presenta un descubierto de 38.000 €. Los dos primeros extractos suman 110.000 €, pero **la posición neta es de 72.000 €**.

## ¿Se suma el crédito sin utilizar?

Con un límite de 60.000 € quedan 22.000 € por disponer. Muéstrelos aparte para saber qué pagos exigirían financiación adicional.

## ¿Por qué sale otra cifra en el balance?

En este ejemplo, un fondo de maniobra de 160.000 € menos unas necesidades operativas de fondos de 88.000 € también deja 72.000 €. [Cruce los extractos y el mayor en Power Query](https://learn.microsoft.com/es-es/power-query/merge-queries-overview) por cuenta y fecha. Busque un traspaso que salió el viernes y llegó el lunes.
