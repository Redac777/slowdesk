# Architecture — Slowdesk

> Le plan du bâtiment. Un nouveau (humain ou agent) le lit pour comprendre la structure d'ensemble
> et savoir où va chaque chose. À mettre à jour quand la structure évolue (via ADR pour les décisions).

## Vue d'ensemble
Landing page marketing pour Slowdesk, une appli fictive de planning hebdomadaire calme pour freelances,
sans notifications agressives, pensée contre le burnout.

Type de projet : **web (landing statique, une seule page)**. Stack : Next.js (App Router) · aucune
base de données · aucune auth.

## Principe directeur : micro-modules (bounded contexts)
Chaque module est un **livrable autonome** : sa portion d'écran (une section de la page), sa logique,
ses tests, son `README.md` et son `CLAUDE.md`. Règles :
1. Un module expose une **API publique** via `index.ts` ; les autres n'importent QUE ça.
2. Aucun module n'importe l'intérieur d'un autre.
3. **Un agent = un module à la fois.** Les changements inter-modules passent par une PR + revue de l'owner.
4. Le thème / design est externalisé (voir `design-language.md`).

Particularité de ce projet : c'est une page **unique** (pas de routes multiples). Chaque module de
section est un composant React affiché sur `app/page.tsx`, assemblé dans l'ordre par le module `layout`
(qui fournit aussi le header et le footer autour).

## Arborescence
```
src/
├── modules/          # modules métier autonomes (voir carte ci-dessous)
├── shared/           # UI kit neutre + utilitaires réutilisables (si besoin, ex. helpers de formatage)
└── ...               # app/page.tsx, app/layout.tsx : coquilles Next.js fines, sans logique métier
docs/                 # architecture, specs, ADR, design, erreurs
design/               # maquettes adoptées par module
security/             # scripts de test de sécurité
```

## Carte des modules
| Module | Rôle | Owner | Dépendances | Section de la page |
|---|---|---|---|---|
| `layout` | Header (nav par ancre), footer, conteneurs de mise en page, thème Tailwind partagé | @Redac777 | aucune | (structure autour de toutes les sections) |
| `hero` | Accroche + CTA principal | @Redac777 | `layout` | Hero (haut de page) |
| `features` | 3-4 cartes fonctionnalités produit | @Redac777 | `layout` | Fonctionnalités |
| `how-it-works` | 3 étapes d'utilisation | @Redac777 | `layout` | Comment ça marche |
| `pricing` | Tarifs 2 paliers + toggle mensuel/annuel | @Redac777 | `layout` | Tarifs |
| `waitlist` | Formulaire email + validation + état « inscrit » | @Redac777 | `layout` | Liste d'attente |

Le footer (mentionné dans le mini-PRD comme section à part) est porté par le module `layout` : il n'a
pas de logique propre qui justifie un module dédié.

## Flux de données
Landing statique en une seule page : chaque module de section est un composant React affiché sur la
page unique (`app/page.tsx`), assemblé par le module `layout`. Flux :
1. Saisie utilisateur (ex. email dans `waitlist`, ou toggle mensuel/annuel dans `pricing`).
2. Validation en mémoire côté client (Zod pour l'email ; simple calcul pour le prix).
3. Mise à jour d'un état React local (`useState`), aucune requête réseau.
4. Réaffichage immédiat (ex. état « inscrit » sur `waitlist`, prix recalculé sur `pricing`).

Il n'y a pas d'auth (aucune donnée personnelle persistée) ni de base de données : aucune donnée ne
survit au rechargement de la page, ce qui est un choix assumé pour cette landing de pré-lancement.

## Couche données
Aucune. Ce projet n'a pas de couche données au sens classique (pas de `data/*.repository.ts`) : les
seules « données » sont des constantes de contenu (texte des sections, définition des paliers
tarifaires) et de l'état React éphémère (email saisi, statut d'inscription, cycle de facturation
sélectionné).

## Décisions
Les choix structurants sont tracés dans `docs/adr/`. Voir `docs/adr/000-adr-process.md`.

## Évolutions prévues
À définir. Pistes possibles si le produit dépasse le stade de pré-lancement : brancher un vrai service
d'envoi pour la liste d'attente (nécessiterait alors un ADR + des variables d'environnement + une revue
de la constitution), ajouter une vraie page de paiement (nécessiterait alors une vraie stack de
paiement). Aucune de ces évolutions n'est engagée à ce stade : le principe « si la spec ne le demande
pas, on ne le construit pas » s'applique.
