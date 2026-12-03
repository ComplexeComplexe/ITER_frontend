# Ticket SEO global : décisions et implémentation

Date de préparation : 3 décembre 2026. Lot en préproduction uniquement. La refonte visuelle DAF et la PR de 50 meta descriptions ne sont pas incluses.

## Ce qui était déjà fait

Le ticket décrit des données GSC du 2 septembre au 1er décembre. Ses impressions et positions sont des données fournies, pas une nouvelle extraction réalisée pour ce lot.

- Les cinq anciennes URL anglaises citées répondent déjà en 301 vers leur destination finale. Le code de migration couvre aussi les dossiers et les slugs traduits. Le test existant vérifie les 103 adresses de la migration.
- Les pages tarifs existent déjà dans les trois langues : `/daf-externalise/tarifs`, `/en/fractional-cfo/pricing`, `/es/externalizacion-daf/precios`. Elles présentent les formules, des exemples et leurs exclusions. La fourchette récurrente validée est de 3 000 à 8 000 € HT/mois. Aucun nouveau tarif commercial n’est créé.
- Les comparatifs DAF/intérimaire, DAF/expert-comptable et PayFit/Silae existent. Le pilier anglais comporte déjà les questions sur les missions, le coût et le moment de recourir à un CFO.
- Le 3 décembre, les 150 URL espagnoles du sitemap public sont en 200, indexables et autocanoniques. Les 449 URL des familles de langues ont été lues pour contrôler la réciprocité et le x-default. Le service Beckham est un ensemble EN/ES volontaire, avec un x-default anglais commun ; le guide fiscal français répond à une autre intention.

Un historique GSC sur trois mois ne prouve pas qu’un ancien doublon est encore servi en 200 aujourd’hui. De même, un CTR nul ne démontre ni l’absence d’une page tarifs ni une exposition dans AI Mode.

## Modifications

| Ticket | Implémentation | Décision |
| --- | --- | --- |
| P0, anciennes URL EN | Migration existante conservée et testée ; contrôle HTTP des exemples du ticket | Déjà réalisé, sans refaire les redirections |
| P0, technique ES | Contrôle des 150 URL ES et de leurs équivalents | Aucun défaut actuel détecté sur ces contrôles ; cela ne prouve pas leur indexation Google |
| P1, tarifs DAF | Trois pages canoniques conservées ; les nouvelles graphies proposées FR/ES deviennent des alias 301 directs | Pas de pages tarifs concurrentes |
| P1, prix comptables | Réponse directe en tête du guide, tableau des postes et méthode de devis en FR/EN/ES | Aucune fourchette comptable inventée ; distinction explicite avec les honoraires DAF |
| P2, comparaisons de fonctions et marque | Trois nouvelles pages « alternatives Iter Advisors », tableau DAF récurrent / transition / expert-comptable, cas adaptés et non adaptés, lien depuis les piliers | Pas de résurrection de l’ancien article consolidé `/daf-externalise-vs-alternatives` |
| P2, comptabilité | Guide existant renforcé ; lien depuis le comparatif de fonctions | Les modèles cabinet, équipe et logiciel restent distincts |
| P2, plateformes agréées | Tableau Pennylane / Sage / Cegid dans les trois traductions, statut daté, contrôles par produit et renvoi DGFiP | Aucun classement arbitraire ni agrément supposé pour tous les produits d’une marque |
| P2, Pennylane | Trois nouvelles pages « alternatives à Pennylane », liens depuis les fiches ; Sage/Cegid distingués des compléments Qonto/BI | Partenariat signalé, retour Florent cité sans prétendre avoir testé les concurrents |
| P3, CFO | Sens du sigle et rattachements hiérarchiques conditionnels en réponse directe | Pas de multiplication des variantes synonymes en H2 |
| P3, fractional CFO | Missions, recrutement, coût et liens vers le tarif officiel et son guide support | Le pilier possédait déjà les principaux H2 demandés |
| P3, EBITDA | Formule et exemple fictif dans les trois langues | EBITDA, résultat et trésorerie distingués |
| P3, flux de trésorerie | Formules, exemple fictif, prévision glissante et burn distincts dans les trois langues | Hypothèses du runway explicites |
| P3, résidence fiscale | Trois réponses courtes, critères et présomption familiale corrigés, sources administratives ; pas de délai fictif d’information du fisc | Le bail seul ne détermine pas la résidence |
| P4, ES | Pages Barcelone et startups existantes renforcées ; FAQ de recrutement et couverture réelle dans les trois langues | Alias `/es/cfo-externo-barcelona` en 301 ; pas de faux bureau à Madrid |
| P5, outils | 20 tableaux fonctionnels en FR/EN/ES, comparaison nommée et verdict conditionnel par fiche, documentation datée | « Oui » ou « partiel / selon offre » selon les preuves ; une API ne prouve pas la couverture de toutes les banques |
| P5, schémas | `SoftwareApplication` existant conservé dans `Article.about`, `featureList` pour les fonctions explicitement confirmées et visibles | Pas de notes, de prix zéro ou de faux résultats enrichis |
| Mesure | Protocole ci-dessous | Aucune soumission GSC d’une version encore en préproduction |

## Nouvelles pages

FR : `/ressources/blog/iter-advisors-alternatives` et `/ressources/blog/alternatives-pennylane`.

EN : `/en/resources/blog/iter-advisors-alternatives` et `/en/resources/blog/pennylane-alternatives`.

ES : `/es/recursos/blog/iter-advisors-alternativas` et `/es/recursos/blog/alternativas-pennylane`.

Elles sont liées depuis les pages concernées, inscrites dans les index du blog, dans le sitemap et dans des ensembles hreflang réciproques. Les dates correspondent aux modifications réelles du 3 décembre.

## Sources de contenu

- Offre Iter : `lib/content/facts.ts` et `getDafOffer`, sans nouvelles fourchettes.
- Expérience Pennylane : réponses Florent déjà validées et `data/pennylaneExperience.json`.
- Fonctionnalités : URL éditeur et date dans `data/toolFeatureEvidence.json`. Les limitations documentées et les conditions du devis restent visibles. Ce sont des vérifications documentaires, pas vingt nouveaux tests clients.
- Plateformes agréées : [liste DGFiP](https://www.impots.gouv.fr/je-consulte-la-liste-des-plateformes-agreees), consultée le 3 décembre 2026 ; Pennylane, Sage et Cegid figurent dans la liste des opérateurs ayant satisfait aux tests d’interopérabilité. Vérifier le statut au moment du contrat.
- Fiscalité : [résidence des personnes physiques, Agencia Tributaria](https://sede.agenciatributaria.gob.es/Sede/no-residentes/residencia-personas-fisicas-juridicas/persona-fisica-residente-espana.html) et [informations internationales DGFiP](https://www.impots.gouv.fr/international-particulier).
- IA : [documentation Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). Une requête longue ou un CTR faible ne permet pas, à lui seul, d’attribuer l’impression à une réponse générative.

## Recette et publication

Le build doit passer les contrôles d’indexabilité, de parité des langues et de données structurées. Les tests de migration et de cohérence des fonctionnalités vérifient les URL et l’absence de capacités non confirmées dans `featureList`.

Le lot est à relire sur l’aperçu Vercel. Il ne fusionne ni la refonte visuelle DAF, ni la PR de meta descriptions en attente. La publication sur main et la soumission du sitemap restent des étapes ultérieures.

## Mesure après publication

- J0 : noter le commit et la date de publication ; conserver une extraction GSC requête × page × pays × appareil des 28 jours précédents, hors anomalies connues. Soumettre le sitemap final et inspecter quelques pages prioritaires après vérification publique.
- J+7 : vérifier les 301, la canonique choisie par Google et l’exploration des destinations. Une demande de réindexation n’est pas une preuve d’indexation.
- J+28 : comparer les 28 jours complets avant/après, séparément FR et ES, marque/hors marque, prix/comparaison/questions et outils. Pour les anciennes URL, comparer aussi la famille ancien+nouveau afin d’éviter un faux décrochage de migration.
- J+56 : refaire la comparaison et décider des seuls ajustements étayés par les requêtes et les pages. Un changement de position ne démontre pas à lui seul l’effet du lot.
- Requêtes longues et style prompt : conserver ces segments comme hypothèses exploratoires. Utiliser le rapport IA de GSC s’il est disponible dans la propriété pour identifier cette surface ; ne pas requalifier automatiquement toutes les impressions Web en impressions IA.
- Prix comptables : si Iter souhaite publier une vraie grille, obtenir auprès de Sébastien le périmètre, le pays, la date et les montants validés. Revoir ce point au prochain point éditorial, avant toute publication chiffrée. Le guide de devis est utilisable dès ce lot.
- Madrid : ne créer une page de présence locale que si l’implantation ou un service local vérifiable existe et que les références sont autorisées. La couverture à distance est déjà explicitée.
