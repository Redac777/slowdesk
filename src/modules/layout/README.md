# Module layout

Structure commune de la page : header avec navigation par ancre, footer, conteneurs de mise en page partagés et theme Tailwind.

## User story
En tant que freelances/indépendants qui jonglent avec plusieurs projets et cherchent à retrouver un rythme de travail hebdomadaire soutenable, je veux ... afin de ...

## API publique (`index.ts`)
Ce que ce module expose au reste du projet :
- `...`

## Structure
```
layout/
├── index.ts            # API publique (seul point d'entrée pour les autres modules)
├── components/
├── data/               # couche données remplaçable
├── types.ts
└── layout.test.ts
```

## Owner
@Redac777 — toute PR touchant ce module réclame sa revue (CODEOWNERS).
