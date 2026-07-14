# Spec — Module waitlist

> **QUOI et POURQUOI.** À écrire avant de coder. C'est le contrat du module.

- **Owner** : @Redac777
- **Dépendances** : `layout`
- **Statut** : Brouillon

## Rôle
Formulaire d'inscription à la liste d'attente : saisie d'un email, validation avec Zod, affichage d'un
état « inscrit » après validation. **Pas de vrai envoi** : aucun backend, aucun service d'emailing réel
n'est branché. C'est une démonstration côté client uniquement.

## User stories
- En tant que visiteur convaincu par la landing, je veux laisser mon email pour être prévenu du
  lancement, afin de ne pas perdre le produit de vue.
- En tant que visiteur qui se trompe de format d'email, je veux un message d'erreur clair, afin de
  corriger ma saisie facilement.

## Fonctionnalités
- [ ] Champ email + bouton de soumission
- [ ] Validation du format de l'email avec un schéma Zod, message d'erreur affiché si invalide
- [ ] État « inscrit » affiché après soumission valide (aucun envoi réel : l'email reste uniquement en
      mémoire dans l'état React local de la page, pour la durée de la session du visiteur)
- [ ] Une fois l'état « inscrit » affiché, la double soumission est empêchée (le formulaire se
      remplace par le message de confirmation, ou le bouton se désactive)

## Règles métier
- **Aucune donnée n'est envoyée à un service externe** : c'est une démonstration, pas un vrai capteur
  de leads en production. Si le produit doit un jour être branché à un vrai service d'envoi, ce choix
  passe par un ADR (impact sur la constitution : ajout d'une dépendance externe, de variables
  d'environnement, et donc du fichier `.env`, aujourd'hui absent de ce projet).
- La validation d'email se fait **uniquement côté client**, avec un schéma Zod partagé et exporté pour
  être testable isolément (niveau test unitaire de la Règle des 3 niveaux).
- Un email visuellement valide mais fantaisiste (ex. `test@test.com`) est accepté : ce module ne
  vérifie que le **format**, jamais l'existence réelle de l'adresse (pas de vérification serveur ici).

## API publique du module (`index.ts`)
Ce que ce module expose aux autres (les autres n'utilisent QUE ça) :
- `WaitlistSection` — composant affichant le formulaire et son état
- `waitlistEmailSchema` — schéma Zod de validation de l'email, exporté pour le test unitaire

## Données
Aucune persistance. Un seul état local pendant la session du visiteur, de la forme
`{ status: 'idle' | 'submitted', email: string }`. Rien n'est envoyé ni stocké au-delà du rechargement
de la page.

## Hors périmètre
Tout vrai envoi d'email (SMTP, service tiers type Mailchimp/Resend), toute base de données de leads,
toute intégration CRM : hors périmètre de cette landing de pré-lancement.
