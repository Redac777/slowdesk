# Spec — Module how-it-works

> **QUOI et POURQUOI.** À écrire avant de coder. C'est le contrat du module.

- **Owner** : @Redac777
- **Dépendances** : `layout`
- **Statut** : Brouillon

## Rôle
Explique le fonctionnement du produit en 3 étapes simples, pour aider un visiteur hésitant à se
projeter avant de s'inscrire.

## User stories
- En tant que visiteur hésitant, je veux comprendre en 3 étapes comment j'utiliserais Slowdesk au
  quotidien, afin de me projeter avant de rejoindre la liste d'attente.

## Fonctionnalités
- [ ] 3 étapes numérotées (numéro/icône, titre, description courte), affichées en ligne sur desktop et
      empilées sur mobile
- [ ] Contenu des étapes : **à définir précisément avec l'owner** ; proposition initiale à valider :
  1. « Tu poses ton rythme de la semaine » — quelques minutes pour indiquer ta charge et tes priorités.
  2. « Slowdesk te propose un planning calme et réaliste » — pas de surcharge, un rythme soutenable.
  3. « Tu avances à ton rythme, sans notifications agressives » — juste des rappels doux quand il le faut.

## Règles métier
- Les 3 étapes restent dans un ordre logique fixe (1 → 2 → 3) : pas de réordonnancement dynamique ni
  de mélange aléatoire.
- Chaque étape reste courte (1 titre + 1-2 phrases), même exigence de sobriété que le reste du site.

## API publique du module (`index.ts`)
Ce que ce module expose aux autres (les autres n'utilisent QUE ça) :
- `HowItWorksSection` — composant affichant les 3 étapes

## Données
Liste statique des 3 étapes, définie dans le module. Le contenu exact reste à valider par l'owner
(voir Fonctionnalités ci-dessus).

## Hors périmètre
Le détail des fonctionnalités produit (module `features`) et l'action concrète d'inscription (module
`waitlist`) : ce module se contente d'expliquer le déroulé, pas de lister les fonctionnalités ni de
collecter un email.
