# Devis Vite

Devis pour artisans marocains : du message WhatsApp au devis envoyé, en 2 minutes.
Page unique (`index.html`), sans compte, sans serveur : tout reste dans le navigateur (localStorage).

## v1.2 — modèles et mentions marocaines

- **Trois modèles de devis** choisis par devis (et par défaut dans Réglages) :
  - *Classique* : en-tête entreprise à gauche, deux tableaux Matériaux / Main d’œuvre.
  - *Compact* : un seul tableau dense avec colonne Type (Mat. / M.O.), pour les longs devis.
  - *Bandeau* : bandeau foncé, client et chantier en deux colonnes, totaux en encadré.
- **Mentions marocaines** : ICE, IF, RC + ville, taxe professionnelle, CNSS, RIB, forme juridique et capital. Aide dans Réglages sur ce que le CGI (art. 145) exige sur une facture et ce qui reste un usage.
- **TVA par taux** : 20 / 14 / 10 / 7 / 0 %, par devis.
- **Conditions prêtes** : validité 15/30/60/90 jours, six modes de paiement, délai d’exécution, onze clauses générales et une clause par métier du catalogue. Tout est modifiable et enregistré avec le devis.
- Chaque devis garde le modèle, le texte des conditions et la TVA appliquée au moment où il a été enregistré : un devis réimprimé plus tard sort exactement comme il a été envoyé.

Les devis enregistrés en v1.1 s’ouvrent sans changement (migration automatique, rien n’est effacé).


## v1.3 — vos produits et vos prix

- Nouvel onglet **Produits** : la liste de ce que l’artisan vend, avec son prix, son unité et son type (Matériaux / Main d’œuvre). Recherche, modification en place, suppression.
- Pendant un devis, **+ Ajouter un produit** ouvre une feuille avec recherche et filtres (Tout / Matériaux / Main d’œuvre) : un clic ajoute la ligne déjà chiffrée. La feuille reste ouverte pour enchaîner plusieurs produits.
- Le bouton **+** d’un produit l’ajoute au devis en cours ; la croix le retire de la liste, jamais des devis enregistrés.
- Le catalogue quitte les Réglages (il y garde un raccourci) : les prix se gèrent là où on les utilise.
- Sur téléphone l’en-tête garde le logo et les quatre onglets, sans débordement.

## v1.4 — modifier et dupliquer un devis

- **Modifier** un devis déjà enregistré (bouton dans le Suivi, ou depuis le devis lui-même) : le client, les lignes, la remise, la TVA, le modèle et les conditions reviennent dans le formulaire. Le numéro, la date d’envoi, le statut et les relances sont conservés, et le devis passe en **révision 2, 3…** avec la date de mise à jour imprimée.
- **Dupliquer** : reprend un devis (souvent un devis gagné, pour un autre client) en nouveau devis avec son propre numéro et son suivi à zéro. L’original ne bouge pas.
- « Annuler » en haut du formulaire quitte la modification sans rien toucher.
- Le bouton d’enregistrement change de libellé : *Enregistrer les modifications* ou *Enregistrer la copie*.

## Développement

Un seul fichier. Modifier `index.html`, puis publier sur la branche `main` (GitHub Pages).
