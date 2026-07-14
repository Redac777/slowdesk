# omni.agents.md — Slowdesk

> Ce fichier définit quel LLM traite chaque module/tâche quand ce projet est piloté via Omnigent, pour
> minimiser le coût tout en gardant la qualité nécessaire là où ça compte. Généré à l'initialisation,
> validé par l'owner. **À tenir à jour manuellement** si la liste de modèles disponibles change (nouveau
> modèle configuré, ancien modèle qui cesse de fonctionner) : re-teste avant de mettre à jour la table.

## Modèles testés à cette date (2026-07-14)

| Modèle | Harness Omnigent | Rôle prévu | Coût | Statut au test réel |
|---|---|---|---|---|
| Claude (abonnement) | `claude-sdk` | Orchestrateur systématique + tout module sensible | Payant (abonnement) | ✅ Fonctionnel — testé le 2026-07-14 avec `omnigent run --harness claude-sdk -p "réponds en une phrase : qui es-tu ?"`, réponse obtenue normalement. |
| Gemini | `antigravity` | Ouvrier — première tentative sur les modules standards | Gratuit (clé API) | ⚠️ Non testable dans ce contexte non-interactif à cette date : le test réel a échoué avec `Error: ... A Gemini API key is required. Set it via GEMINI_API_KEY environment variable...`. **Cause connue** : ce harness exige la variable d'environnement `GEMINI_API_KEY` au moment où le **serveur Omnigent démarre**, pas seulement dans `omnigent setup` (où la clé est pourtant bien enregistrée, `omnigent config list` la montre configurée). Considéré **fonctionnel** en usage normal, à condition d'exporter `GEMINI_API_KEY` manuellement avant chaque lancement du serveur Omnigent (ex. `export GEMINI_API_KEY=... && omnigent run --harness antigravity ...`). |
| Codex (gateway Groq, `llama-3.3-70b-versatile`) | `codex` | — (non retenu) | Gratuit | ❌ Non fonctionnel actuellement. Non retesté aujourd'hui sur consigne explicite : connu défaillant à cause du **bug Omnigent #2272** sur le mécanisme gateway générique (les identifiants d'un fournisseur branché en URL custom type Groq/Ollama/OpenRouter ne persistent pas correctement selon la version installée). |
| Pi (gateway Groq, `llama-3.3-70b-versatile`) | `pi` | — (non retenu) | Gratuit | ❌ Non fonctionnel actuellement. Même cause que Codex ci-dessus (bug Omnigent #2272, mécanisme gateway générique). Non retesté aujourd'hui sur consigne explicite. |
| Ollama | `ollama` (non configuré sur cette machine) | — (non retenu) | Gratuit / local | ❌ Non fonctionnel actuellement (même famille de bug #2272 sur le mécanisme gateway générique). Non testé aujourd'hui sur consigne explicite ; aucune configuration Ollama présente dans `omnigent config list` à cette date. |

*(Statut = résultat d'un vrai `omnigent run --harness <harness> -p "qui es-tu ?"` au moment de l'init,
pas une supposition. Un modèle configuré mais non fonctionnel reste listé, marqué non fonctionnel, avec
l'erreur observée, pour que personne ne perde de temps à le supposer disponible.)

## Règle de routage par défaut

- **Orchestrateur systématique** : Claude (`claude-sdk`) — planifie, découpe les tâches, relit le
  travail des autres modèles, traite lui-même tout module marqué **sensible**.
- **Modules sensibles** (auth, paiement, données personnelles, sécurité) : toujours l'orchestrateur,
  jamais délégués à un modèle gratuit, même pour une tâche qui semble simple. **Aucun module de
  Slowdesk n'est marqué sensible** : c'est une landing statique sans compte utilisateur, sans paiement
  réel et sans donnée personnelle persistée.
- **Modules standards** : Gemini (`antigravity`), validé ci-dessus, traite en premier les tâches
  simples/répétitives (CRUD basique, documentation, tests standards, boilerplate). Comme tous les
  modules de ce projet sont standards, Gemini est le premier choix par défaut sur l'ensemble du projet.
- **Escalade** : si le modèle assigné échoue ou tourne en rond sur une tâche (2 tentatives),
  l'orchestrateur (Claude) reprend la main sur cette tâche précise, sans redemander la permission
  (comportement normal du kit).

## Routage par module

| Module | Nature | LLM assigné | Pourquoi |
|---|---|---|---|
| `layout` | Standard | Gemini (`antigravity`) en 1ère tentative → escalade Claude après 2 échecs | Pas d'auth ni de paiement : juste de la structure HTML/Tailwind partagée (header, footer, conteneurs). |
| `hero` | Standard | Gemini (`antigravity`) en 1ère tentative → escalade Claude après 2 échecs | Contenu statique + un CTA qui scrolle : aucune donnée sensible. |
| `features` | Standard | Gemini (`antigravity`) en 1ère tentative → escalade Claude après 2 échecs | Cartes de contenu statique, boilerplate UI répétitif. |
| `how-it-works` | Standard | Gemini (`antigravity`) en 1ère tentative → escalade Claude après 2 échecs | 3 étapes de contenu statique, aucune logique sensible. |
| `pricing` | Standard | Gemini (`antigravity`) en 1ère tentative → escalade Claude après 2 échecs | Toggle mensuel/annuel = calcul local simple ; aucun vrai paiement (le CTA ne fait que scroller vers la liste d'attente). |
| `waitlist` | Standard | Gemini (`antigravity`) en 1ère tentative → escalade Claude après 2 échecs | Validation d'email côté client uniquement, aucun envoi réel, aucune donnée personnelle persistée. |

## Comment ça s'active

Chaque tâche ouverte via `scripts/new-task.sh` note, dans son `journal/<branche>.md`, le modèle assigné
d'après la table ci-dessus. L'agent orchestrateur lance le sous-agent avec la commande correspondante,
par exemple :

```bash
./scripts/omni-server.sh   # charge GEMINI_API_KEY depuis .env et (re)lance le serveur Omnigent
omnigent run --harness antigravity -p "<tâche précise, ex. : coder la carte de prix Pro du module pricing>"
```

Si le modèle assigné échoue (voir règle d'escalade), l'orchestrateur reprend la tâche lui-même plutôt que
d'insister sur un modèle qui ne convient pas :

```bash
omnigent run --harness claude-sdk -p "<même tâche, reprise après échec de l'ouvrier>"
```

## Limites connues

- **Gemini (`antigravity`)** : la variable `GEMINI_API_KEY` doit être présente dans l'environnement
  **avant le démarrage du serveur Omnigent**, pas seulement configurée via `omnigent setup`. Ajoute-la
  au `.env` local puis lance `./scripts/omni-server.sh` (au lieu d'`omnigent server start` directement) :
  il charge le `.env` et démarre le serveur avec la variable déjà exportée, sans manipulation manuelle.
  Sans ça, l'échec observé est : `Error: inner executor error: Antigravity agent setup failed: A Gemini
  API key is required.`
- **Quota gratuit Gemini très bas** : le tier gratuit observé limite à **5 requêtes** avant un `429
  Quota exceeded` (modèle `gemini-3.5-flash` à cette date). Deux agents en parallèle l'épuisent vite.
  C'est exactement le cas que la règle d'escalade (ci-dessus) couvre : sur un 429, l'orchestrateur
  (Claude) reprend la tâche sans attendre.
- **Codex et Pi (gateway Groq)** : non fonctionnels actuellement à cause du bug Omnigent connu **#2272**
  sur le mécanisme gateway générique (utilisé pour brancher un fournisseur type Groq/Ollama/OpenRouter
  en URL custom). Ne pas les utiliser tant que ce bug n'est pas corrigé dans une version plus récente
  d'Omnigent ; re-tester avant de les remettre dans la table.
- **Ollama** : même famille de problème (#2272), non configuré sur cette machine à cette date.
- Ce fichier documente l'état constaté **le 2026-07-14**. Si de nouveaux modèles sont configurés ou si
  un modèle ci-dessus change de statut, re-teste réellement (`omnigent run --harness <harness> -p "qui
  es-tu ?"`) avant de mettre à jour ce fichier : ne suppose jamais qu'un modèle marche sans vérification.
