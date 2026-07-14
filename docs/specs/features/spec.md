# Spec — Module features

> **QUOI et POURQUOI.** À écrire avant de coder. C'est le contrat du module.

- **Owner** : @Redac777
- **Dépendances** : `layout`
- **Statut** : Brouillon

## Rôle
Présente 3 à 4 cartes de fonctionnalités produit, pour montrer concrètement ce que fait Slowdesk au
quotidien.

## User stories
- En tant que freelance qui jongle avec plusieurs projets, je veux voir concrètement ce que l'appli
  propose, afin d'évaluer si ça répond à mon besoin de rythme soutenable.

## Fonctionnalités
- [ ] Grille de 3 à 4 cartes (icône, titre, description courte), responsive (colonnes qui passent en
      pile sur mobile)
- [ ] Contenu des cartes : **à définir précisément avec l'owner** ; proposition initiale à valider :
  1. « Planning hebdomadaire calme » — organise ta semaine sans surcharge visuelle.
  2. « Zéro notification agressive » — pas de pop-up ni d'alerte stressante, juste des rappels doux.
  3. « Vue multi-projets simplifiée » — jongle entre tes clients sans perdre le fil.
  4. « Rythme pensé contre le burnout » — l'appli t'aide à garder un volume de travail soutenable.

## Règles métier
- Chaque carte reste courte (1 titre + 1-2 phrases maximum), cohérent avec le positionnement « calme,
  pas surchargé » du produit : cette section ne doit pas elle-même donner une impression de surcharge.
- Le nombre de cartes est 3 ou 4 (pas plus), pour rester lisible en un coup d'œil.

## API publique du module (`index.ts`)
Ce que ce module expose aux autres (les autres n'utilisent QUE ça) :
- `FeaturesSection` — composant affichant la grille de cartes fonctionnalités

## Données
Liste des fonctionnalités = constante statique définie dans le module (pas de CMS, pas de base de
données). Le contenu exact des 3-4 cartes reste à valider par l'owner (voir Fonctionnalités ci-dessus).

## Hors périmètre
La comparaison des paliers tarifaires (module `pricing`) et les étapes d'utilisation (module
`how-it-works`) : ce module ne fait que présenter les capacités du produit, pas son prix ni son
fonctionnement pas-à-pas.
