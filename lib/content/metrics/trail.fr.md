---
name: "Piste d’audit"
title: "Piste d’audit des factures automatisées | Iter Advisors"
headline: "Comment tester la piste d’audit d’une facture traitée par IA ?"
summary: "Reconstituez la décision depuis le paiement jusqu’au document source. Mesurez les pièces et validations manquantes sans compter deux fois une facture."
---
Une piste d’audit est la suite de traces qui permet de reconstituer une opération. Pour une facture assistée par IA, conservez le lien entre le document original, les données extraites, la règle appliquée et la décision horodatée.

Sur 100 paiements examinés, 92 dossiers sont complets. Cinq n’ont aucune pièce source et trois autres ont la pièce mais aucune trace de décision. **Le taux de dossiers complets atteint 92 %.**

## Comment éviter de compter deux fois un dossier ?

[Fusionnez les exports dans Power Query](https://learn.microsoft.com/fr-fr/power-query/merge-queries-overview) par identifiant de facture. Si la pièce et la décision manquent, classez le dossier dans la première anomalie uniquement. Recherchez aussi les identifiants en double.

## Que faire des huit exceptions ?

Retrouvez les pièces auprès des équipes concernées. Pour chaque décision absente, vérifiez qui pouvait autoriser le paiement et sur quelle version de la règle. Ce test interne mesure la complétude des traces sur l’échantillon. Il ne certifie pas la conformité fiscale.
