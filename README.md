# Slowdesk

Landing page marketing pour Slowdesk, une appli fictive de planning hebdomadaire calme pour freelances,
sans notifications agressives, pensée contre le burnout.

- **Type** : web (site marketing statique, une seule page, scroll entre sections)
- **Utilisateurs** : freelances/indépendants qui jonglent avec plusieurs projets et cherchent à
  retrouver un rythme de travail hebdomadaire soutenable
- **Stack** : Next.js (App Router) · aucune base de données · aucune auth

## Démarrage rapide
```bash
npm install
npm run dev
```
Ce projet n'a besoin d'aucune variable d'environnement (pas de backend, pas de clé d'API).

## Structure
```
src/modules/         # modules métier autonomes (1 owner chacun) : layout, hero, features,
                      # how-it-works, pricing, waitlist
docs/                 # architecture, specs, décisions (ADR), design, erreurs
design/               # maquettes adoptées par module/interface
security/             # scripts de test de sécurité
.github/              # CI, CODEOWNERS, template de PR
scripts/              # outillage (new-task.sh…)
```

## Modules
| Module | Rôle | Owner | Dépendances |
|---|---|---|---|
| `layout` | Structure commune : header (nav par ancre), footer, conteneurs de mise en page, thème Tailwind partagé | @Redac777 | aucune |
| `hero` | Section d'accroche : titre, sous-titre, CTA principal vers la liste d'attente | @Redac777 | `layout` |
| `features` | 3-4 cartes présentant les fonctionnalités produit | @Redac777 | `layout` |
| `how-it-works` | 3 étapes expliquant le fonctionnement de Slowdesk | @Redac777 | `layout` |
| `pricing` | Tarifs (Gratuit / Pro) + toggle mensuel/annuel | @Redac777 | `layout` |
| `waitlist` | Formulaire liste d'attente : validation email (Zod), état « inscrit » en mémoire | @Redac777 | `layout` |

## Contribuer
Lis `CONTRIBUTING.md` (workflow complet) et `CLAUDE.md` (règles pour l'agent). En résumé : une tâche
= une branche = un worktree ; tests aux 3 niveaux ; PR vers `dev_branch` ; merge sur CI verte.

## Documentation
- Architecture : `docs/ARCHITECTURE.md`
- Règles non-négociables : `constitution.md`
- Décisions : `docs/adr/`
- Design : `docs/design-language.md`
- Routage multi-LLM (Omnigent) : `omni.agents.md`
