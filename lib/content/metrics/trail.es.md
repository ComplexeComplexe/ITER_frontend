---
name: "Pista de auditoría"
title: "Pista de auditoría en facturas con IA | Iter Advisors"
headline: "¿Cómo revisar la pista de auditoría de una factura procesada con IA?"
summary: "Reconstruya la decisión desde el pago hasta la factura original. Mida los justificantes y aprobaciones que faltan sin duplicar incidencias."
---
La pista de auditoría es la secuencia de registros que permite reconstruir una operación. En una factura procesada con IA, vincule el documento original, los campos extraídos, la regla aplicada y la decisión con su fecha y hora.

De 100 pagos revisados, 92 tienen el expediente completo. En cinco falta el documento original y en otros tres consta la factura pero falta la decisión. **El 92 % de los expedientes está completo.**

## ¿Cómo evitar contar dos veces el mismo caso?

[Combine los registros en Power Query](https://learn.microsoft.com/es-es/power-query/merge-queries-overview) por identificador de factura. Si faltan tanto la factura como la decisión, cuente el caso solo en la categoría sin documento. Revise también los identificadores duplicados.

## ¿Qué hacer con las ocho incidencias?

Solicite los justificantes y compruebe quién podía aprobar el pago y qué versión de la regla se aplicó. La prueba mide la integridad de los registros de la muestra. No certifica el cumplimiento fiscal.
