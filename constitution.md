# Constitution — Slowdesk
# Standards non-négociables. Toute PR qui viole ces règles est refusée.

> La différence avec `CLAUDE.md` : le CLAUDE.md **guide** (comment travailler), la constitution
> **interdit** (ce qu'on ne fait jamais). Court, stable, rarement modifié (et seulement par ADR).

## Langage & framework
- TypeScript strict. Pas de `any`, pas de `@ts-ignore`.
- Framework imposé : Next.js (App Router). On ne mélange pas les paradigmes (pas de Pages Router en parallèle).
- Styling : Tailwind CSS uniquement. Pas d'autre librairie de style (pas de CSS-in-JS, pas de UI kit lourd).
- **Aucune base de données.** Slowdesk est une landing page 100 % statique, sans backend : pas de
  requête, pas de migration, pas d'ORM. Si un jour une vraie fonctionnalité l'exige (ex. un vrai envoi
  de la liste d'attente vers un service), ce choix change **via ADR**, pas en douce dans une PR.

## Standards de code
- Composants fonctionnels / hooks. Pas de logique dupliquée entre modules (ex. le calcul de prix
  mensuel/annuel vit une seule fois dans `pricing`, pas recopié ailleurs).
- **Exports nommés uniquement** (sauf pages/layouts imposés par Next.js, ex. `page.tsx`, `layout.tsx`).
- **Validation Zod au seul point d'entrée utilisateur du site** : le champ email du formulaire de
  liste d'attente (module `waitlist`). Il n'y a pas d'autre frontière (pas d'API, pas de backend).
- Gestion d'erreur explicite. On n'avale jamais une erreur en silence (ex. email invalide → message
  affiché, jamais un échec silencieux).
- Pas de `console.log` dans le code livré (logger dédié si un jour un vrai logging est nécessaire).

## Règles d'architecture
- **Un module ne touche pas l'intérieur d'un autre.** Communication via l'API publique (`index.ts`).
- **Un agent = un module à la fois.** Les changements inter-modules passent par une PR + revue de l'owner.
- Les secrets ne sont jamais dans le code. Ce projet n'a aujourd'hui **aucun secret** (pas de clé
  d'API, pas de base de données) : si ça change un jour, la règle `.env` gitignoré s'applique alors.

## Dépendances approuvées
Liste faisant foi : le gate CI `scripts/check-deps.mjs` fait **échouer la PR** si le `package.json`
s'en écarte. Une dépendance par ligne ; `# ...` = commentaire ; `@types/*` accepté.

<!-- deps-allowlist:start -->
next
react
react-dom
typescript
tailwindcss
postcss
autoprefixer
zod
eslint
eslint-config-next
vitest
@testing-library/react
@testing-library/jest-dom
@playwright/test
@types/*
<!-- deps-allowlist:end -->

- Toute dépendance hors de cette liste exige l'accord de l'équipe (ASK FIRST + ADR), **puis on
  l'ajoute ici dans le même changement** (sinon le gate CI bloque).

## Tests (voir la Règle des 3 niveaux dans CLAUDE.md)
- **Toute fonctionnalité terminée** est couverte par : un test unitaire + un test général/intégration
  + une vérification de sécurité. Pas d'exception silencieuse.
- Framework unitaire : Vitest. Général : Playwright.

## Sécurité
- Aucun secret dans le code (aucun n'existe aujourd'hui sur ce projet).
- Pas d'auth, pas de routes/données sensibles : la landing n'expose ni compte utilisateur ni paiement
  réel. La seule saisie utilisateur (email de la liste d'attente) reste **en mémoire côté client**,
  jamais envoyée à un service externe pour l'instant.
- `/security-review` avant chaque merge, même quand la surface exposée est faible : c'est le niveau
  (c) de la Règle des 3 niveaux, appliqué systématiquement, pas seulement « si ça semble sensible ».

## Simplicity gate
- Justifie tout nouveau module, couche ou abstraction. Pas d'optimisation prématurée.
- **Si la spec ne le demande pas, on ne le construit pas.** (Exemple concret ici : pas de base de
  données, pas d'auth, pas de state manager lourd — `useState` suffit pour ce produit.)
