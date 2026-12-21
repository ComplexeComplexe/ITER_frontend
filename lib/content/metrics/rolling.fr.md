---
name: "Rolling forecast"
title: "Rolling forecast sur 12 mois avec exemple | Iter Advisors"
headline: "Comment actualiser un rolling forecast sans fausser la comparaison ?"
summary: "Retirez le mois écoulé, ajoutez un mois à l’horizon et isolez les révisions de prévision sur les onze mois communs."
---
Un rolling forecast est une prévision glissante. À chaque clôture, on prolonge l’horizon d’une période. Le budget annuel reste disponible pour mesurer les écarts.

Une agence prévoyait 1,2 M€ d’encaissements de janvier à décembre. Elle retire les 80 000 € prévus pour janvier et ajoute 130 000 € pour janvier prochain. Un client décale 20 000 € au-delà du nouvel horizon. **La prévision passe à 1,23 M€**.

## Pourquoi la hausse de 30 000 € masque-t-elle un retard ?

Le changement de mois apporte 50 000 €. Sur les onze mois comparables, l’agence perd 20 000 €. Présentez ces deux effets séparément pour que l’équipe commerciale sache quel règlement relancer.

## Où mettre le réalisé de janvier ?

Gardez-le dans le suivi des écarts. Retirez du tableau glissant le montant initialement prévu. Dans Excel, [MOIS.DECALER](https://support.microsoft.com/fr-fr/excel/functions/edate-function) appliqué au premier jour du dernier mois avec un décalage de 1 crée la colonne suivante.
