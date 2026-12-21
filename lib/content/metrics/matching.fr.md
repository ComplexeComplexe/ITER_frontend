---
name: "Rapprochement à trois pièces"
title: "Rapprochement commande, livraison et facture | Iter Advisors"
headline: "Comment rapprocher commande, bon de livraison et facture ?"
summary: "Sur 100 unités facturées, seules 92 ont été reçues. Calculez le montant à contrôler et vérifiez les livraisons partielles avant de valider la facture."
---
Le rapprochement à trois pièces compare la commande, la réception acceptée et la facture fournisseur ligne par ligne. Il permet de signaler une quantité facturée supérieure à la quantité commandée ou reçue.

L’acheteur commande 100 unités à 50 € HT. L’entrepôt en accepte 92. La facture porte sur 100 au prix convenu. **Sur 5 000 € facturés, 4 600 € concordent et 400 € restent à vérifier.** Le simulateur suppose un prix identique et aucune tolérance.

## Faut-il valider le paiement ?

Suspendez la validation automatique. Recherchez un second bon de livraison pour les huit unités, puis demandez une correction au fournisseur si l’écart persiste. Un montant rapproché ne vaut pas autorisation de payer.

## Comment traiter plusieurs livraisons ?

Dans [Power Query](https://learn.microsoft.com/fr-fr/power-query/merge-queries-overview), regroupez les réceptions acceptées par numéro de commande et de ligne avant la fusion. Déduisez les quantités déjà facturées sur cette ligne. Contrôlez séparément le prix unitaire et les éventuels frais de port.
