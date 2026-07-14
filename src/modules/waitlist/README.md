# Module waitlist

Formulaire d'inscription à la liste d'attente : validation d'email et état « inscrit », sans envoi réel.

## User story
En tant que freelances/indépendants qui jonglent avec plusieurs projets et cherchent à retrouver un rythme de travail hebdomadaire soutenable, je veux ... afin de ...

## API publique (`index.ts`)
Ce que ce module expose au reste du projet :
- `...`

## Structure
```
waitlist/
├── index.ts            # API publique (seul point d'entrée pour les autres modules)
├── components/
├── data/               # couche données remplaçable
├── types.ts
└── waitlist.test.ts
```

## Owner
@Redac777 — toute PR touchant ce module réclame sa revue (CODEOWNERS).
