// check-scope — garde-fou de périmètre : "un agent = un module à la fois".
//
// Fait échouer une PR si :
//   - elle modifie plusieurs modules (scopes) à la fois, ou
//   - elle modifie un module différent du scope déclaré par la branche (`type/owner/scope`).
//
// Ce que le garde NE bloque PAS : les fichiers partagés (docs, CHANGELOG, config, scripts, shared/).
// Ceux-là sont gouvernés par CODEOWNERS + revue, pas par ce garde. Ça préserve la discipline de doc
// (une tâche met à jour CHANGELOG / ARCHITECTURE / ADR…) tout en verrouillant le territoire du CODE.
//
// D'OÙ VIENNENT LES SCOPES ?
//   1. Si `collab.config.json` existe à la racine, on lit sa liste `scopes` (chaque scope = un nom +
//      un chemin réel du projet). C'est le mode "générique" : marche sur N'IMPORTE QUELLE arborescence
//      (projet en cours greffé par le kit, où les modules vivent dans `app/`, `packages/`, `features/`…).
//   2. Sinon (pas de config), on retombe sur le motif historique `src/modules/<X>/` (projet né du kit).
//
// Un fichier appartient au scope dont le CHEMIN est le plus long préfixe qui matche (gère l'imbrication).
// Lancé par la CI sur les pull requests. En local : BRANCH=feat/dev/moduleX node scripts/check-scope.mjs
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const head = process.env.GITHUB_HEAD_REF || process.env.BRANCH || '';
const base = process.env.GITHUB_BASE_REF || process.env.BASE || readBaseBranch() || 'dev_branch';

// Scope = 3e segment de `type/owner/scope`. Format non respecté → on ne vérifie pas le nom, mais on
// applique quand même la règle "un seul module".
const parts = head.split('/');
const scope = parts.length >= 3 ? parts[2] : null;

let changed = [];
try {
  const out = execSync(`git diff --name-only origin/${base}...HEAD`, { encoding: 'utf8' });
  changed = out.split('\n').map((s) => s.trim()).filter(Boolean);
} catch (err) {
  console.error('check-scope: impossible de calculer le diff vs origin/' + base);
  console.error(String(err && err.message ? err.message : err));
  process.exit(2);
}

// Charge la carte des scopes : config si présente, sinon le motif historique src/modules/<X>/.
const scopes = loadScopes(); // [{ name, path }] triés par chemin le plus long d'abord, ou null (legacy)

const touched = new Set();
for (const file of changed) {
  const name = scopeOf(file, scopes);
  if (name) touched.add(name);
}

if (touched.size === 0) {
  console.log('check-scope: OK (aucun module touché — changement partagé / doc / config).');
  process.exit(0);
}

if (touched.size > 1) {
  console.error('check-scope: ÉCHEC — la PR touche plusieurs modules : ' + [...touched].join(', '));
  console.error('Règle : un agent = un module à la fois. Sépare en plusieurs PR.');
  process.exit(1);
}

const only = [...touched][0];
if (scope && only !== scope) {
  console.error(`check-scope: ÉCHEC — branche scopée « ${scope} » mais la PR modifie le module « ${only} ».`);
  console.error("Tu ne modifies pas le module d'un autre sans sa revue. Ouvre une PR dédiée à ce module.");
  process.exit(1);
}

console.log(`check-scope: OK (un seul module « ${only} », cohérent avec la branche).`);

// --- helpers ---

function readConfig() {
  try {
    return JSON.parse(readFileSync('collab.config.json', 'utf8'));
  } catch {
    return null;
  }
}

function readBaseBranch() {
  const cfg = readConfig();
  return cfg && cfg.baseBranch ? cfg.baseBranch : null;
}

// Retourne la liste des scopes normalisés, ou null si on doit utiliser le motif legacy src/modules/<X>/.
function loadScopes() {
  const cfg = readConfig();
  if (cfg && Array.isArray(cfg.scopes) && cfg.scopes.length) {
    return cfg.scopes
      .filter((s) => s && s.name && s.path)
      .map((s) => ({ name: String(s.name), path: normPath(String(s.path)) }))
      .sort((a, b) => b.path.length - a.path.length); // plus long préfixe d'abord
  }
  return null; // legacy
}

function normPath(p) {
  return p.replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/+$/, '');
}

// Renvoie le nom du scope auquel appartient `file`, ou null (fichier partagé / hors scope).
function scopeOf(file, scopeList) {
  const f = normPath(file);
  if (scopeList) {
    for (const s of scopeList) {
      if (f === s.path || f.startsWith(s.path + '/')) return s.name;
    }
    return null;
  }
  // legacy : src/modules/<X>/...
  const m = f.match(/^src\/modules\/([^/]+)\//);
  return m ? m[1] : null;
}
