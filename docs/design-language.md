# Design Language — Slowdesk

> La source de vérité visuelle du projet. Tous les modules s'y réfèrent. Changer une couleur ici doit
> se répercuter partout (thème externalisé). Les maquettes concrètes par interface vivent dans
> `design/<module>/`.

> **Statut : proposition initiale, à valider par l'owner** avant la première interface codée. Aucune
> valeur précise (couleurs, police) n'a été fixée pendant l'init : ce qui suit est une recommandation
> cohérente avec le positionnement « calme, anti-notifications agressives, anti-burnout » du produit,
> pas une décision figée. À ajuster librement, puis à retirer cette note une fois validé.

## Ambiance
Calme, épuré, beaucoup d'espace blanc, aucune urgence visuelle. À l'opposé d'un dashboard chargé ou
d'une landing « growth hacking » agressive : le design doit lui-même incarner la promesse du produit
(un rythme soutenable, pas une sollicitation permanente).

## Couleurs
- Primaire : `à définir` (proposition de départ : un vert sauge doux, ex. `#5B8A72`)
- Fond : `à définir` (proposition de départ : blanc cassé, ex. `#FAF9F6`)
- Texte : `à définir` (proposition de départ : gris anthracite, ex. `#2A2E2B`, jamais de noir pur)
- Accent / succès / erreur : `à définir` (proposition de départ : accent `#D7A86E` (sable chaud) ·
  succès `#4C8A6A` · erreur `#B3564C`, volontairement peu saturés pour rester « calmes »)

## Typographie
- Police : `à définir` (proposition de départ : une sans-serif humaniste et lisible, ex. Inter)
- Échelle : titres / corps / légendes — à définir précisément lors de la première maquette (module `layout`)

## Espacements & rayons
- Grille d'espacement : à définir (proposition de départ : 4 / 8 / 16 / 24 / 32 / 48, échelle Tailwind par défaut)
- Rayons de coin : à définir (proposition de départ : arrondis doux, ex. `rounded-xl`/`rounded-2xl`, cohérent avec l'ambiance calme)

## Composants partagés
Les composants réutilisables (Button, Card, Section, etc.) vivent dans `src/shared/` (ou exposés par
`layout` s'ils sont trop peu nombreux pour justifier `shared/`) et consomment ces tokens. On ne
redéfinit pas de style local qui contourne le design language.

## Maquettes
- Outil : **Claude Design** (recommandation par défaut du kit).
- Chaque interface a sa maquette adoptée, **datée et versionnée**, dans `design/<module>/`. On ne
  réécrit jamais une maquette par-dessus : on crée une nouvelle version datée (voir
  `design/<module>/README.md`).
