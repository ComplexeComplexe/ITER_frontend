# Décryptages : publication et suivi

Préparation du 2 décembre 2026. Lot destiné à la préproduction, sans fusion ni publication en production.

## Rôle de la rubrique

- FR : `/ressources/decryptages`
- EN : `/en/resources/insights`
- ES : `/es/recursos/analisis`

Une sélection éditoriale pour les dirigeants, avec des sujets de trésorerie, de croissance, de rémunération, de RH et de vie France/Espagne. Le lecteur voit « Décryptages », pas une promesse de présence dans Google Discover.

Les articles restent sur leur URL canonique dans le blog. Le lancement sélectionne trois articles existants : cash burn, BFR et rémunération du dirigeant. Ni leur contenu, ni leur auteur, ni leur date ne sont réinventés. Ils ne sont pas présentés comme une actualité récente. Aucun résultat client n'est ajouté.

L'accès se fait depuis Ressources, sans modification de la home ou de la refonte DAF en attente. L'ajout futur de sujets ne nécessite pas de nouveau composant de page.

## Avant chaque publication

1. Définir une question concrète de lecteur et un angle distinct des guides et pages services existants. Un événement récent est utile s'il est réel ; un article ancien reste pertinent s'il apporte une information utile.
2. Identifier l'auteur réel et le relecteur métier. Recueillir leur accord sur les propos attribués. Faire valider les sujets fiscaux et sociaux par la personne compétente.
3. Séparer faits sourcés, expérience personnelle et exemple fictif. Lier les sources primaires au passage concerné. N'utiliser aucune donnée ni photo client sans accord écrit.
4. Choisir un titre qui annonce le fond. Pas de suspense artificiel, de promesse universelle ni de chiffre inventé.
5. Préparer une couverture originale ou autorisée, représentative et sans logo générique. Pour les nouveaux visuels, viser 1600 × 900 ou au minimum 1200 px de large et plus de 300 000 pixels, avec un cadrage paysage 16:9 pertinent. Éviter les images chargées en texte. Les trois actifs existants sélectionnés font 1200 × 630 : ils dépassent les minima de largeur et de surface, avec un ratio paysage proche du 16:9 recommandé, sans prétendre être exactement 16:9.
6. Publier le corps via le mécanisme de blog existant et ses traductions revues. Créer les vraies routes localisées et leur mapping avant de déclarer les alternates.
7. Ajouter l'article à `lib/content/insights.ts` : URL source, trois URL finales, illustration et alt dans chaque langue, titre de carte, extrait et catégorie. Garder les dates et auteurs dans la source de l'article. Le composant actuel lit ces informations depuis l'article FR de référence ; ne pas ajouter un article sans auteur/date ni une URL non publiée. Pour une future publication disponible dans une seule langue, adapter d'abord le contrat de sélection, sans créer d'alternates fictifs.
8. Vérifier la même image dans le corps, `og:image`, Twitter et `Article.image`. Le fichier doit répondre 200 et rester accessible à Google. Le gabarit sélectionné utilise `max-image-preview:large`.
9. Ne changer `dateModified` que pour une modification significative du contenu. Une sélection dans cette rubrique n'est pas une nouvelle date de publication. Les pages de rubrique ont leur propre date de révision.
10. Faire le build complet, les contrôles d'indexabilité, de parité et de schémas, puis `node --import tsx scripts/check-insights.mjs`. Relire en mobile avant toute production.

## Prochains sujets proposés, non publiés

| Revue proposée | Sujet de travail | Ce qu'il faut obtenir avant rédaction |
| --- | --- | --- |
| 8 décembre 2026, Sébastien ou Benjamin | Une entreprise rentable peut-elle manquer de trésorerie ? | Un exemple pédagogique chiffré, un cas réel seulement s'il est autorisé, et les limites de l'interprétation du BFR. Vérifier l'apport par rapport aux guides existants. |
| 15 décembre 2026, Sébastien | Budget 2027 : quelles hypothèses tester avant de recruter ? | Trois questions réellement utilisées au cadrage, un exemple de scénario fictif et les pièces nécessaires pour le construire. |
| 5 janvier 2027, Borith | Recruter en Espagne : les hypothèses à vérifier avant de comparer les coûts | Pays et situations concernés, limites du retour d'expérience, sources officielles et validation du cadre social. Aucun taux ou coût universel. |
| 12 janvier 2027, expert fiscal à identifier | S'installer en Espagne : pourquoi le lieu de vie ne suffit pas à trancher la résidence fiscale | Sources officielles françaises et espagnoles datées, relecture compétente et scénario explicitement fictif. Aucune nouveauté réglementaire affirmée sans preuve. |

Dates de revue proposées, aucune invitation ni automatisation créée.

## Mesure

À J+7 après une publication approuvée : contrôler la découverte et l'indexation des nouvelles URL dans Search Console. Une demande d'indexation n'est pas une soumission à Discover.

Toutes les deux semaines pendant six semaines : relever impressions, clics et CTR dans le rapport Discover si disponible. Suivre séparément la recherche Web par page, langue et pays, les visites engagées et les prises de contact. L'absence de rapport ne prouve pas une inéligibilité.

Ne pas attribuer une variation de trafic à une image ou à une rubrique sans données suffisantes. Google indique que Discover est volatil et complémentaire à la recherche classique. Aucun balisage spécifique Discover, AMP, flux RSS ou Google News n'est nécessaire pour l'éligibilité automatique.

## Source et portée du diagnostic reçu

Documentation officielle vérifiée le 2 décembre 2026 : https://developers.google.com/search/docs/appearance/google-discover

Le document transmis est utile sur les images et les titres, mais ses affirmations « cause probable », « point bloquant numéro un », « les pages services n'y passeront jamais » et « unique porte d'entrée » ne sont pas démontrées. Google décrit une large variété de sujets et n'annonce pas d'exclusion générale des services B2B. Le chiffre de 0 clic et 1 impression est rapporté par ce document ; il n'a pas été revérifié dans GSC pendant cette préparation.

La rubrique améliore l'organisation éditoriale et les aperçus des trois familles retenues. Elle ne garantit aucune diffusion Discover et ne corrige pas les images de l'ensemble des articles du site.
