---
name: "Segregación de funciones"
title: "Segregación de funciones en pagos | Iter Advisors"
headline: "¿Cómo comprobar la segregación de funciones en pagos a proveedores?"
summary: "Cruce permisos por persona para detectar coincidencias entre cuentas y decidir qué operaciones conviene revisar."
---
La segregación de funciones reparte las fases sensibles de una operación entre varias personas. Aquí se comprueba quién puede crear un proveedor y autorizar por su cuenta el pago a ese proveedor.

Nueve personas solo pueden dar de alta, cuatro solo pueden aprobar y dos tienen ambos permisos. Los listados muestran 11 personas con acceso al alta y 6 a la aprobación. **Dos de las 15 personas distintas reúnen ambos permisos.**

## ¿Por qué hay que revisar las delegaciones?

Una misma persona puede tener una cuenta propia y una delegación temporal. [Combine los listados en Power Query](https://learn.microsoft.com/es-es/power-query/merge-queries-overview) por identificador de empleado y revise las fechas de vigencia. Analice las cuentas de servicio con sus responsables.

## ¿Qué hacer con las dos coincidencias?

Compruebe si el sistema exige una segunda aprobación. Retire los permisos innecesarios y documente las excepciones. El solapamiento por sí solo no demuestra un pago irregular.
