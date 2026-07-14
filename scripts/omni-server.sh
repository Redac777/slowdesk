#!/usr/bin/env bash
# omni-server.sh — (re)lance le serveur Omnigent en chargeant les clés API du .env local.
#
# Pourquoi ce script existe : certains harnesses Omnigent (ex. antigravity/Gemini) exigent leur clé
# API dans l'environnement du SERVEUR au démarrage, pas seulement stockée via `omnigent setup`. Sans
# ce script, il faudrait exporter la variable manuellement dans le terminal avant chaque lancement.
# Voir `omni.agents.md` (section Limites connues) pour le détail des modèles concernés.
#
# Usage : ./scripts/omni-server.sh

set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
ENV_FILE="${REPO_ROOT}/.env"

if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
  echo "Variables chargées depuis .env"
else
  echo "Aucun .env trouvé (${ENV_FILE}) : le serveur démarre sans clé supplémentaire."
fi

omnigent stop >/dev/null 2>&1 || true
omnigent server start
