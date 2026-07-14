# Spec — Module layout

> **QUOI et POURQUOI.** À écrire avant de coder. C'est le contrat du module.

- **Owner** : @Redac777
- **Dépendances** : aucune (les autres modules dépendent de `layout`, pas l'inverse)
- **Statut** : Brouillon

## Rôle
Fournit la structure commune de la landing page Slowdesk : header avec navigation par ancre vers les
sections, footer, conteneurs de mise en page partagés (largeur, espacements) et le thème Tailwind
(couleurs, typographie) consommé par tous les autres modules.

## User stories
- En tant que visiteur, je veux pouvoir naviguer rapidement vers une section clé (Fonctionnalités,
  Tarifs, Liste d'attente) depuis un header, afin de trouver l'information sans scroller à l'aveugle.
- En tant que visiteur, je veux voir un footer avec les informations de base du site, afin d'avoir
  confiance dans le sérieux du projet.
- En tant qu'agent qui code un autre module, je veux des composants de mise en page cohérents
  (`Section`, `Container`) et un thème partagé, afin de ne pas réinventer le style à chaque section.

## Fonctionnalités
- [ ] Header avec le nom « Slowdesk » et des liens d'ancre vers `#fonctionnalites`,
      `#comment-ca-marche`, `#tarifs`, `#liste-attente`
- [ ] Footer avec copyright, mention « projet fictif de démonstration », liens (mentions
      légales/contact réels : à définir, ce n'est pas une vraie société)
- [ ] Composant `Section`/`Container` réutilisable (largeur max, espacements cohérents), consommé par
      tous les autres modules
- [ ] Thème Tailwind partagé (couleurs, typographie) qui applique `docs/design-language.md`
- [ ] Le scroll entre sections est fluide (`scroll-behavior: smooth` ou équivalent Next.js/CSS)

## Règles métier
- Un seul header et un seul footer sur la page (le site est one-page, pas de navigation multi-pages).
- Le header reste discret et non intrusif (pas de bandeau clignotant, pas de pop-in), cohérent avec le
  positionnement « anti-notifications agressives » du produit.
- Le header ne doit jamais masquer le contenu au clic sur un lien d'ancre (prévoir un décalage/scroll
  offset si le header est fixe/collant).

## API publique du module (`index.ts`)
Ce que ce module expose aux autres (les autres n'utilisent QUE ça) :
- `Header` — composant d'en-tête avec navigation par ancre
- `Footer` — composant de pied de page
- `Section` — conteneur de section réutilisable (largeur, espacements)
- `SITE_NAV` — constante listant les ancres de navigation (label + `href`)

## Données
Aucune donnée métier : uniquement des constantes de configuration (liste des liens de navigation,
texte du footer). Pas de base de données, pas d'état serveur.

## Hors périmètre
Le contenu des sections elles-mêmes (Hero, Fonctionnalités, Comment ça marche, Tarifs, Liste
d'attente) : ce module ne fait que la coquille commune, pas le contenu métier de chaque section.
