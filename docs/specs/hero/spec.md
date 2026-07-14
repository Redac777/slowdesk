# Spec — Module hero

> **QUOI et POURQUOI.** À écrire avant de coder. C'est le contrat du module.

- **Owner** : @Redac777
- **Dépendances** : `layout` (utilise `Section`/`Container` pour la mise en page)
- **Statut** : Brouillon

## Rôle
Section d'accroche en haut de la page : titre fort, sous-titre qui explique la promesse du produit, et
CTA principal qui emmène le visiteur vers la liste d'attente.

## User stories
- En tant que freelance qui visite la page pour la première fois, je veux comprendre en quelques
  secondes ce qu'est Slowdesk et pour qui c'est fait, afin de décider si je continue à lire.
- En tant que visiteur déjà convaincu, je veux un bouton d'action clair pour rejoindre la liste
  d'attente, afin de m'inscrire sans avoir à chercher le formulaire plus bas.

## Fonctionnalités
- [ ] Titre d'accroche + sous-titre portant la proposition de valeur (planning hebdomadaire calme,
      sans notifications agressives, pensé contre le burnout, pour freelances)
- [ ] CTA principal (« Rejoindre la liste d'attente ») qui scrolle en douceur vers la section
      `#liste-attente`
- [ ] CTA secondaire optionnel (« Voir comment ça marche ») qui scrolle vers `#comment-ca-marche`

## Règles métier
- Le CTA principal scrolle vers l'ancre `#liste-attente` : il ne redirige jamais vers une autre page
  (le site est one-page, une seule vue).
- Aucune animation agressive, clignotante ou de type urgence artificielle (« plus que 3 places ! ») :
  cohérent avec le positionnement anti-burnout du produit.
- Le titre et le sous-titre restent courts et lisibles en un coup d'œil (pas de pavé de texte).

## API publique du module (`index.ts`)
Ce que ce module expose aux autres (les autres n'utilisent QUE ça) :
- `HeroSection` — composant affichant l'intégralité de la section Hero

## Données
Aucune. Le texte (titre, sous-titre, libellés des CTA) est statique, défini dans le module.

## Hors périmètre
Le formulaire d'inscription lui-même (validation de l'email, état « inscrit ») : c'est le module
`waitlist`. Ce module se contente de scroller vers cette section.
