/** All numeric illustration assumptions belong to a fictional example, not a client result. */
export const CASH_BURN_GUIDE_HTML = `<p>Vendredi, vous payez les salaires. Lundi, un client doit vous régler. Si vous inversez ces deux dates dans votre prévision, le solde de fin de mois reste identique. Le vendredi, en revanche, vous pouvez être à découvert.</p>
<p>Le cash burn mesure la trésorerie que vous consommez. Le runway indique combien de mois vous pouvez tenir à ce rythme. Pour savoir si les salaires passeront vendredi, il faut aussi regarder les <a href="/ressources/blog/flux-de-tresorerie">dates des flux de trésorerie</a>.</p>
<h2 id="methode">Comment calculer le burn net du mois ?</h2>
<p>Partez du relevé bancaire. Pour ce calcul, le burn brut regroupe les dépenses d’exploitation payées dans le mois. Pour obtenir le burn net, retranchez les encaissements de l’activité. Une facture envoyée le 30 et réglée le 12 du mois suivant compte le 12.</p>
<p>Isolez les investissements, les emprunts et les apports en capital. Votre <a href="/daf-externalise">DAF chargé du suivi de trésorerie</a> peut alors expliquer pourquoi le solde bancaire a augmenté alors même que l’activité a consommé de la trésorerie.</p>
<h2 id="exemple">Un mois de dépenses et d’encaissements</h2>
<p>Exemple fictif. Cette startup n’a reçu aucun financement et n’a réalisé aucun investissement ce mois-ci. Voici ce qui est passé sur son compte.</p>
<table><caption>Dépenses et recettes du mois</caption><thead><tr><th scope="col">Dépenses ou recettes</th><th scope="col">Montant du mois</th></tr></thead><tbody>
<tr><th scope="row">Salaires et charges versés</th><td>97 875 €</td></tr>
<tr><th scope="row">Loyer et charges locatives</th><td>4 500 €</td></tr>
<tr><th scope="row">Abonnements logiciels</th><td>3 200 €</td></tr>
<tr><th scope="row">Dépenses marketing</th><td>12 000 €</td></tr>
<tr><th scope="row">Prestataires externes</th><td>5 800 €</td></tr>
<tr><th scope="row">Autres frais généraux</th><td>2 500 €</td></tr>
<tr><th scope="row">Dépenses payées (burn brut)</th><td>125 875 €</td></tr>
<tr><th scope="row">Encaissements du mois</th><td>45 000 €</td></tr>
<tr><th scope="row">Trésorerie consommée (burn net)</th><td>80 875 €</td></tr>
</tbody></table>
<p>La startup a payé 125 875 € et encaissé 45 000 €. Elle a donc consommé 80 875 € de trésorerie nette.</p>
<h2 id="runway">Comment passer du cash burn au runway ?</h2>
<p><strong>Runway en mois = trésorerie disponible ÷ burn net mensuel.</strong> Utilisez cette formule si le burn net est positif. Excluez les fonds bloqués.</p>
<p>Dans notre exemple, 650 000 € divisés par 80 875 € donnent 8,04 mois. Ce calcul suppose que les mois se ressemblent. Si les encaissements couvrent déjà les dépenses, cette division ne donne plus de date d’épuisement utile.</p>
<h2 id="seuils">Que se passe-t-il si le client paie un mois plus tard ?</h2>
<p>Décalez les 45 000 € au mois suivant. Le premier mois se termine avec 524 125 € en banque au lieu de 569 125 €. Si le client règle comme prévu à la nouvelle date, le décalage se résorbe. Vous auriez tort de projeter ce mauvais mois sur toute l’année.</p>
<table><caption>Trois questions à poser en réunion de trésorerie</caption><thead><tr><th scope="col">Point à vérifier</th><th scope="col">Question à trancher</th></tr></thead><tbody>
<tr><th scope="row">Paiement client</th><td>Quel solde restera-t-il vendredi si le client paie lundi ?</td></tr>
<tr><th scope="row">Embauche prévue</th><td>Quand le premier salaire sera-t-il versé ?</td></tr>
<tr><th scope="row">Levée en discussion</th><td>Quelle dépense faudra-t-il décaler si la levée tarde ?</td></tr>
</tbody></table>
<h2 id="regle-or">À quelle date faut-il lancer la levée ?</h2>
<p><strong>Au bout de huit mois, il ne reste que 3 000 €.</strong> Avec un burn constant de 80 875 € par mois, un seul salaire peut déjà dépasser ce solde. À quelle date les fonds doivent-ils arriver sur le compte pour couvrir la prochaine paie ?</p>
<p>Partez de la première échéance que vous risquez de manquer. Remontez le calendrier en laissant du temps pour les discussions, les vérifications et le versement. Tant que les fonds restent incertains, gardez un scénario sans eux.</p>
<p>Pour préparer les discussions, consultez notre <a href="/ressources/blog/levee-de-fonds-guide">guide de la levée de fonds</a> et repérez les <a href="/ressources/blog/term-sheet-negocier-clauses-cles">clauses de la lettre d’intention</a> à discuter avec vos conseils. Notre <a href="/services/accompagnement-levee-de-fond">équipe dédiée aux levées de fonds</a> peut vous aider à chiffrer les scénarios.</p>
<h2 id="forecast">Quels paiements tombent avant le prochain encaissement ?</h2>
<p>Placez les salaires et les dates de règlement dans un <a href="/services/previsionnel-tresorerie">prévisionnel de trésorerie à 13 semaines</a>. Pour une <a href="/fractional-cfo-startups">entreprise SaaS par abonnement</a>, repérez les renouvellements annuels. En <a href="/daf-externalise/deep-tech">deep tech</a>, distinguez les aides accordées des dossiers encore en instruction.</p>
<h2 id="reduire-burn">Quelle dépense pouvez-vous encore décaler ?</h2>
<p>Avant de geler une embauche, vérifiez la date du premier salaire et les engagements déjà signés. Si le premier salaire tombe en juin, reporter l’embauche ne résout pas un découvert en avril.</p>
<p>Pour classer les flux, nous reprenons la distinction entre exploitation, investissement et financement présentée par <a href="https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/">la Fondation IFRS dans IAS 7</a>. La norme ne fixe aucun seuil de runway pour lever des fonds.</p>
<p><a href="/contact#tresorerie">Revoir mes prochaines échéances avec un DAF</a></p>`;
