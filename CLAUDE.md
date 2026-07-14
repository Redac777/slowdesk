# CLAUDE.md — Slowdesk

> Fichier chargé automatiquement au début de chaque session Claude Code. C'est le **manuel
> d'opération de l'agent** : tout ce qu'il faut pour travailler seul, sans redemander à chaque étape,
> et sans refaire d'erreurs. Garde-le à jour.

## Le projet en une phrase
Landing page marketing pour Slowdesk, une appli fictive de planning hebdomadaire calme pour freelances,
sans notifications agressives, pensée contre le burnout.

- **Type** : web (site marketing statique, une seule page) · **Utilisateurs** : freelances/indépendants
  qui jonglent avec plusieurs projets et cherchent à retrouver un rythme de travail hebdomadaire
  soutenable · **Langue de travail** : français

## Stack
- Langage : TypeScript strict (pas de `any`, pas de `@ts-ignore`)
- Framework : Next.js (App Router)
- Base de données : aucune (pas de backend, landing 100 % statique) · Auth : aucune
- Styling : Tailwind CSS · État : `useState` (pas de state manager lourd) · Validation : Zod (champ email uniquement)
- Déploiement : Vercel

## Commandes (à utiliser, pas à réinventer)
- Installer : `npm install`
- Lancer en dev : `npm run dev`
- Typecheck : `tsc --noEmit`
- Lint : `npm run lint`
- Tests unitaires : `npm test`
- Tests généraux / intégration : `npm run test:e2e` (Playwright)
- Build : `npm run build`

## Carte des modules (bounded contexts)
Un agent travaille **dans un seul module à la fois**. Les échanges entre modules passent **uniquement**
par l'API publique du module (`index.ts`). Toucher un autre module = ouvrir une PR revue par son owner.

| Module | Rôle | Owner | Dépendances |
|---|---|---|---|
| `layout` | Structure commune : header (nav par ancre), footer, conteneurs de mise en page, thème Tailwind partagé | @Redac777 | aucune |
| `hero` | Section d'accroche : titre, sous-titre, CTA principal vers la liste d'attente | @Redac777 | `layout` |
| `features` | 3-4 cartes présentant les fonctionnalités produit | @Redac777 | `layout` |
| `how-it-works` | 3 étapes expliquant le fonctionnement de Slowdesk | @Redac777 | `layout` |
| `pricing` | Tarifs (Gratuit / Pro) + toggle mensuel/annuel | @Redac777 | `layout` |
| `waitlist` | Formulaire liste d'attente : validation email (Zod), état « inscrit » en mémoire | @Redac777 | `layout` |

Pour l'instant, un seul owner réel (@Redac777) sur tous les modules : voir Bloc 4 / `docs/adr` pour
l'ajout futur d'autres collaborateurs via `/add-collab`.

## Avant de coder
1. Lis la spec du module concerné : `docs/specs/<module>/spec.md` (+ `plan.md`, `design.md`, `test-plan.md`).
2. Lis le `CLAUDE.md` du module (`src/modules/<module>/CLAUDE.md`).
3. Lis `constitution.md` (règles non-négociables).
4. Regarde `docs/adr/` pour toute décision qui concerne ta zone.
5. Note-toi dans `journal/<branche>.md` (mémoire de session, gitignorée).

Si ce projet est piloté via Omnigent (routage multi-LLM), consulte aussi `omni.agents.md` avant de
lancer une sous-tâche : il dit quel modèle traite quel module et pourquoi.

---

## Boucle de travail d'une tâche (fais-le dans cet ordre, sans demander)
1. **Créer le bureau isolé** : `./scripts/new-task.sh <type> <scope> <persona>` → crée un worktree +
   une branche `<type>/<persona>/<scope>` (ex. `feat/reda/waitlist`) et signe les commits au nom de la
   persona. Jamais deux tâches dans le même worktree.
2. **Lire la spec** du module et se limiter à **un seul module**.
3. **Coder** la fonctionnalité.
4. **Tester aux 3 niveaux** (voir Règle des 3 niveaux ci-dessous).
5. **Vérifier** : `tsc --noEmit` + `npm run lint` + `npm test` doivent être verts.
6. **Sécurité** : lancer `/security-review` ; si la fonctionnalité expose une surface (aucune prévue
   aujourd'hui, mais reste systématique), écrire/mettre à jour les scripts de test sécurité dans `security/`.
7. **Commit atomique** (Conventional Commits, voir plus bas). Push.
8. **Mettre à jour la doc du module** (partie du Done, voir Discipline de documentation) : `spec.md`
   (contrat réel), `tasks.md` (avancement), `test-plan.md` (tests), `design.md` (si UI), + CHANGELOG,
   + ADR si décision, + mistakes-log si erreur non-évidente rencontrée.
9. **Ouvrir la PR** avec le template rempli. Ne merge que si la CI est verte et la revue faite.

## Règle des 3 niveaux de test (NON-NÉGOCIABLE)
**Toute fonctionnalité validée et terminée est testée aux 3 niveaux avant d'être déclarée « done ».**
- **(a) Test unitaire** : au moins 1 test sur la logique isolée de la fonctionnalité (`npm test`,
  Vitest). Sur ce projet, deux logiques isolées concentrent l'essentiel du besoin : la validation de
  l'email (`waitlist`) et le calcul du prix affiché mensuel/annuel (`pricing`).
- **(b) Test général / intégration** : le flux complet est couvert (`npm run test:e2e`, Playwright) —
  au minimum : la page charge et le CTA du Hero scrolle bien vers la section liste d'attente.
- **(c) Test de sécurité** : `/security-review` passé, + suite de scripts sécurité si une surface
  expose un jour une vraie donnée (pas le cas actuellement, la landing est statique).
Tant que les 3 ne sont pas verts, la fonctionnalité n'est **pas** terminée : n'ouvre pas la PR.

## Definition of Done (par fonctionnalité)
typecheck + lint verts · **3 niveaux de test verts** · `/security-review` passé · un seul module
touché · **doc du module à jour** (`spec.md` / `tasks.md` / `test-plan.md` / `design.md`) + CHANGELOG
(+ ADR / mistakes-log si besoin) · PR ouverte avec le template rempli. Tant que ce n'est pas coché,
**continue** au lieu de rendre la main.

## Discipline de documentation — quand tu changes X, mets à jour Y (dans le MÊME diff)
La doc fait partie du code livré. **Une PR qui change un module sans mettre à jour sa doc est
incomplète.** Sers-toi de ce tableau : dès que tu fais l'action de gauche, mets à jour le(s) fichier(s)
de droite. Comme ça tu n'oublies rien.

| Ce que tu fais | Ce que tu mets à jour |
|---|---|
| Ajouter / modifier une fonctionnalité | `docs/specs/<module>/spec.md` (fonctionnalités, règles) · `docs/specs/<module>/tasks.md` (coche / déplace) · `CHANGELOG.md` |
| Écrire / modifier des tests | `docs/specs/<module>/test-plan.md` (les 3 niveaux) |
| Changer l'API publique (`index.ts`) | section API de `spec.md` · `src/modules/<module>/README.md` |
| Ajouter / modifier un écran (UI) | `docs/specs/<module>/design.md` + déposer la maquette dans `design/<module>/` |
| Changer l'approche technique | `docs/specs/<module>/plan.md` |
| Changer la structure ou une dépendance inter-module | `docs/ARCHITECTURE.md` (arbo / carte / flux) |
| Prendre une décision structurante | un ADR `docs/adr/NNNN-titre.md` |
| Rencontrer une erreur non-évidente | `docs/mistakes-log.md` |
| Changer une règle ou une dépendance approuvée | `constitution.md` (via ADR) |
| Changer le workflow / le comportement de l'agent | ce `CLAUDE.md` (+ `src/modules/<module>/CLAUDE.md` si c'est propre au module) |
| Changer le routage multi-LLM (Omnigent) | `omni.agents.md` (re-teste le modèle avant de mettre à jour) |

Règle simple : **le code et sa doc avancent ensemble**. Rappel : aucun placeholder `...` dans un
`spec.md` (écrire « à définir » si inconnu). C'est vérifié à la revue (check-list PR).

---

## Commits (Conventional Commits)
Format : `type(scope): résumé court` — types : `feat|fix|refactor|chore|docs|test|style|ci`.
Un commit = **un seul** changement logique. Jamais de secret ni de `.env`. Jamais de `console.log`.

## Quand agir seul vs demander

### ALWAYS DO (agis directement, ne demande pas)
- Corriger un bug, choisir la mise en œuvre **dans le périmètre de la spec**, écrire les tests, commiter.
- Suivre la boucle de travail et la Definition of Done jusqu'au bout.

### ASK FIRST (demande avant)
- Ajouter une dépendance hors de la liste approuvée (`constitution.md`).
- Changer le schéma de données (même si c'est aujourd'hui juste un état React local).
- Modifier une décision d'architecture ou la signature d'une API publique.
- Toute action irréversible (suppression, force-push, envoi externe, création/branchement d'un vrai
  service d'envoi d'email pour la liste d'attente).

### NEVER DO
- Commiter un secret / `.env`. · Pousser directement sur `main`. · Utiliser `any` en TypeScript.
- Modifier le module d'un autre owner sans PR + revue. · Laisser une fonctionnalité sans ses 3 tests.
- Mettre un identifiant en dur au lieu de le lire depuis `.env` (n'est pas applicable aujourd'hui —
  aucune variable d'environnement sur ce projet — mais reste la règle si ça change un jour).

---

## Modèle de mémoire (où va quoi)
- **Décision importante** → un ADR : `docs/adr/NNNN-titre.md`.
- **Erreur non-évidente** → une entrée dans `docs/mistakes-log.md` (la faute + la règle qui l'évite).
- **État d'un module** → sa spec `docs/specs/<module>/`, tenue à jour.
- **Historique** → `CHANGELOG.md` (dérivé des titres de PR).
- **Notes de session** → `journal/<branche>.md` (gitignoré, éphémère, jamais poussé).
Règle d'or : rien d'important ne reste seulement dans `journal/`. Promeus-le avant d'ouvrir la PR.

## Pointeurs
- Règles non-négociables : `constitution.md`
- Workflow détaillé (branches, worktrees, PR) : `CONTRIBUTING.md`
- Architecture : `docs/ARCHITECTURE.md` · Design : `docs/design-language.md`
- Erreurs à ne pas refaire : `docs/mistakes-log.md`
- Routage multi-LLM (Omnigent) : `omni.agents.md`
