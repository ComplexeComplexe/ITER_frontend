---
name: "Previsión continua"
title: "Rolling forecast a doce meses con ejemplo | Iter Advisors"
headline: "¿Cómo actualizar una previsión continua sin ocultar un retraso?"
summary: "Retire el mes cerrado y añada otro al final. Separe el cambio de horizonte de los ajustes de cobros en los once meses comunes."
---
Una previsión continua o rolling forecast mantiene un horizonte constante al añadir un periodo tras cada cierre. El presupuesto anual se conserva para analizar desviaciones.

Una agencia prevé cobrar 1.200.000 € de enero a diciembre. Retira los 80.000 € previstos para enero y añade 130.000 € del enero siguiente. Un cliente aplaza 20.000 € hasta después del nuevo horizonte. **La previsión sube a 1.230.000 €.**

## ¿Por qué una subida de 30.000 € oculta un retraso?

El cambio de mes añade 50.000 €. En los once meses comunes, la previsión baja 20.000 €. Muestre ambos efectos para identificar el cobro que debe reclamar el equipo comercial.

## ¿Dónde van los cobros reales de enero?

Consérvelos en el análisis de desviaciones. Reste del total móvil la previsión inicial de enero. En Excel, aplique [FECHA.MES](https://support.microsoft.com/es-es/excel/functions/edate-function) al primer día del último mes con un desplazamiento de un mes para fechar la nueva columna.
