---
name: "Analyse de cohorte"
title: "Analyse de cohorte et rétention à trois mois | Iter Advisors"
headline: "Comment mesurer la rétention avec une analyse de cohorte ?"
summary: "Suivez les clients qui ont payé pour la première fois en janvier et distinguez les abonnements continus des retours après une pause."
---
Une cohorte regroupe les clients qui partagent un événement de départ sur la même période. Ici, janvier est le mois 0 du premier paiement. On vérifie en avril, au mois 3, quels comptes ont un abonnement actif.

Sur 180 clients, 120 sont restés actifs sans interruption, 15 sont revenus après une pause et 45 sont absents en avril. **La rétention au mois 3 est de 75 %** (135 ÷ 180).

## Pourquoi le commercial annonce-t-il 67 % ?

Il ne compte que les abonnements continus, soit 120 ÷ 180 ou 66,7 %. Les deux calculs répondent à des questions différentes. Celui du simulateur inclut les réactivations.

## Comment comparer janvier et février ?

Attendez mai pour observer février au même âge. [Rapprochez les exports de facturation dans Power Query](https://learn.microsoft.com/fr-fr/power-query/merge-queries-overview) par compte. Dédupliquez les clients qui paient plusieurs factures avant de compter les abonnés.
