---
name: "Cotejo a tres vías"
title: "Cotejo de pedido, albarán y factura | Iter Advisors"
headline: "¿Cómo se hace el cotejo a tres vías de una factura?"
summary: "El proveedor factura 100 unidades y el almacén acepta 92. Calcule la diferencia y compruebe los albaranes antes de autorizar el pago."
---
El cotejo a tres vías compara cada línea de la factura del proveedor con el pedido y la recepción aceptada. Permite detectar si se han facturado más unidades de las pedidas o recibidas.

Compras encarga 100 unidades a 50 € sin IVA. El almacén acepta 92 y el proveedor factura las 100 al precio acordado. **De los 5.000 € facturados, cuadran 4.600 € y quedan 400 € por revisar.** El simulador supone precios iguales y tolerancia cero.

## ¿Se puede aprobar el pago?

Detenga la aprobación automática. Busque un segundo albarán por las ocho unidades pendientes. Si la diferencia persiste, solicite una rectificación al proveedor. El importe cotejado por sí solo no autoriza el pago.

## ¿Cómo se tratan varias entregas?

En [Power Query](https://learn.microsoft.com/es-es/power-query/merge-queries-overview), agrupe las recepciones aceptadas por número de pedido y línea antes de combinar las tablas. Reste las unidades ya facturadas contra esa línea. Compruebe aparte el precio unitario y los portes.
