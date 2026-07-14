# Spec — Module pricing

> **QUOI et POURQUOI.** À écrire avant de coder. C'est le contrat du module.

- **Owner** : @Redac777
- **Dépendances** : `layout`
- **Statut** : Brouillon

## Rôle
Affiche les 2 paliers tarifaires de Slowdesk (Gratuit / Pro) avec un toggle mensuel/annuel qui
recalcule et affiche le prix correspondant. Aucun vrai paiement : c'est une landing de pré-lancement,
le CTA du palier payant redirige vers la liste d'attente.

## User stories
- En tant que freelance qui évalue le coût, je veux comparer le palier Gratuit et le palier Pro, afin
  de savoir si l'abonnement payant serait justifié pour moi.
- En tant que visiteur qui préfère raisonner à l'année, je veux basculer l'affichage entre mensuel et
  annuel, afin de voir le prix qui m'intéresse réellement.

## Fonctionnalités
- [ ] Toggle « Mensuel / Annuel » (état local `useState`), qui change instantanément le prix affiché
- [ ] Carte « Gratuit » : prix 0, liste de ce qui est inclus — **à définir précisément avec l'owner**,
      proposition initiale : planning hebdomadaire de base, 1 projet actif
- [ ] Carte « Pro » : prix mensuel et prix annuel — **montants à définir précisément avec l'owner**,
      aucun montant n'est fixé à l'initialisation ; liste de ce qui est inclus — proposition initiale :
      projets illimités, vue multi-semaines, support prioritaire
- [ ] CTA sur la carte Pro qui scrolle vers `#liste-attente` (jamais vers un vrai formulaire de paiement)

## Règles métier
- Le calcul du prix affiché en mode « Annuel » est une **fonction pure et testable isolément** (ex.
  `computeDisplayedPrice(plan, billingCycle)`) : c'est la logique unitaire couverte par la Règle des 3
  niveaux (niveau a) sur ce module.
- **Aucun vrai paiement** : le bouton du palier Pro ne fait que rediriger (scroll) vers la liste
  d'attente, jamais vers un formulaire de carte bancaire ou un prestataire de paiement.
- Les montants exacts (prix mensuel, prix annuel, éventuelle remise) restent **« à définir »** tant que
  l'owner ne les a pas fixés explicitement ; le code ne doit jamais figer un montant final sans
  confirmation métier explicite (voir ASK FIRST dans `CLAUDE.md`).

## API publique du module (`index.ts`)
Ce que ce module expose aux autres (les autres n'utilisent QUE ça) :
- `PricingSection` — composant affichant les 2 cartes tarifaires + le toggle
- `computeDisplayedPrice` — fonction pure exportée (utile pour le test unitaire dédié)

## Données
Définition statique des 2 paliers (nom, prix mensuel, prix annuel, liste des inclusions), stockée
dans le module. Les montants sont **à définir** (voir Fonctionnalités) ; aucune persistance, aucune
base de données.

## Hors périmètre
Tout vrai traitement de paiement (carte bancaire, Stripe ou équivalent), toute gestion de compte
utilisateur ou d'abonnement réel : hors périmètre de cette landing de pré-lancement.
