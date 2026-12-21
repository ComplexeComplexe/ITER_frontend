---
name: "Plan analytique"
title: "Plan analytique par centre de coûts | Iter Advisors"
headline: "Comment vérifier qu’un plan analytique couvre toutes les charges ?"
summary: "Rapprochez la balance générale des centres de coûts. Retrouvez les 3 000 € manquants et repérez les doubles affectations avant de diffuser le budget."
---
Un plan analytique précise où affecter chaque dépense pour suivre les coûts par équipe, projet ou activité. Le compte indique la nature de la charge, par exemple un loyer. Le centre de coûts désigne l’équipe qui en supporte la part.

La balance du mois affiche 60 000 € de charges à répartir. La production en reçoit 41 000 € et les ventes 16 000 €. **Il reste 60 000 − 41 000 − 16 000 = 3 000 € à justifier.**

## Comment retrouver la ligne manquante ?

Gardez le numéro d’écriture et le numéro de ligne. Dans [Power Query](https://learn.microsoft.com/fr-fr/power-query/merge-queries-overview), faites une anti-jointure gauche de la balance détaillée vers les affectations sur ces deux clés. Vous obtenez les lignes sans correspondance.

## Un écart nul suffit-il ?

Une facture de 800 € oubliée et une autre de 800 € comptée deux fois s’annulent. Pour chaque ligne, additionnez les montants ventilés, puis comparez cette somme au montant comptable avant de transmettre les chiffres aux responsables.
