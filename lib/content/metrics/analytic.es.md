---
name: "Centros de coste"
title: "Centros de coste y control de imputaciones | Iter Advisors"
headline: "¿Cómo se cuadran los centros de coste con el libro mayor?"
summary: "Localice 3.000 € sin asignar entre producción y ventas. Compruebe cada apunte para detectar gastos duplicados aunque el total coincida."
---
Un centro de coste agrupa los gastos de un departamento o actividad. La cuenta contable identifica el tipo de gasto, por ejemplo un alquiler. El centro indica quién lo asume. Una sola factura puede repartirse entre varios centros.

El mayor recoge 60.000 € de gastos del mes. Producción tiene asignados 41.000 € y ventas 16.000 €. **Quedan por justificar 60.000 − 41.000 − 16.000 = 3.000 €.**

## ¿Cómo localizar los apuntes sin asignar?

Conserve el número de asiento y el de línea en ambos ficheros. En [Power Query](https://learn.microsoft.com/es-es/power-query/merge-queries-overview), combine el mayor con las imputaciones por esas dos claves y elija la combinación anti izquierda. Obtendrá los apuntes sin correspondencia.

## ¿Basta con que cuadre el total?

Una factura olvidada de 800 € compensa otra de 800 € imputada dos veces. Sume los importes repartidos por cada línea del mayor y compare el resultado con el gasto original antes de enviar el informe a cada responsable.
