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

## Développement

Un seul fichier. Modifier `index.html`, puis publier sur la branche `main` (GitHub Pages).
