# Doctrine Excellence

La doctrine du collectif : une charte d'excellence, ses modèles opérationnels, ses guides d'adoption — et un plugin Kimi Code / Claude Code qui rend la doctrine applicable par les agents IA au quotidien.

> **On assume, on s'améliore, on livre.**

## Contenu

### La doctrine (documents racine)

| Fichier | Rôle |
|---|---|
| `charte_excellence_collectif_dev.md` | La charte : principes (responsabilité intégrale, maîtrise de l'ego, agir plutôt qu'attendre, cadre libère), rituels (débrief du vendredi, debrief post-livraison, post-mortem) et les 17 procédures |
| `standard_code.md` | Le standard de code : les règles que le code que nous écrivons respecte — commentaires, conformité projet, robustesse, sécurité, i18n, tests, UI, CI, sweep post-refactor — chacune ancrée dans un cas réel |
| `modeles_operationnels.md` | Le kit de service : modèles prêts à l'emploi (post-mortem, comptes-rendus, checklist de livraison, ADR, description de PR, fiches projet…) |
| `guide_accueil_charte.md` | Guide de conversation pour présenter la charte à quelqu'un qui rejoint le collectif |
| `guide_animation_retour.md` | Aide-mémoire pour animer un retour d'expérience à trois |
| `plan_formation_excellence.md` | Plan de formation vers l'excellence |
| `methode_conception.md` | La méthode de conception « Ergonomie à la française » : huit étapes de la demande à la mise en service, esquisses en concurrence, travail avec le client et les agents, notations (MACAO et UML), fondamentaux et lectures — plan de conception et plan de métro dans `methode/` |

### La méthode commerciale (documents racine)

| Fichier | Rôle |
|---|---|
| `destination_excellence.md` | La méthode du collectif — formation praticable pour développeurs et équipes techniques |
| `destination-excellence-one-pager-commercial.md` | Version commerciale condensée de la méthode |

### Le plugin Kimi Code (`skills/`, `kimi.plugin.json`)

Huit skills qui enseignent la doctrine aux agents IA :

| Skill | Usage |
|---|---|
| `using-excellence` | Chargé au démarrage de chaque session (`sessionStart`). Établit la doctrine et route vers le bon skill ou document avant toute action |
| `excellence-principles` | Doctrine générale : posture et jugement pour les situations de mission (incidents, retards, communication client, projets legacy, priorisation, désaccords) |
| `coder-excellence` | Écriture de code : les onze règles du standard de code (vérification manuelle d'abord, commentaires qui gagnent leur place, gardes, sécurité, i18n, tests, CI) — avec `standard_code.md` comme référence normative |
| `ergonomic-brainstorming` | Conception avant le code, avec la méthode « Ergonomie à la française » : un premier rendez-vous sur le schéma de l'existant et toutes les questions en une fois, des esquisses en concurrence, un second rendez-vous où un humain choisit — avec `methode_conception.md` comme référence |
| `planner-excellence` | Phase de conception : vérifier avant de prescrire, réviser en cas de doute, découper, prévoir la vérification manuelle — et prescrire l'intention, jamais la prose |
| `code-review-excellence` | Revue de code et qualité : procédures de review, checks pre-push, checklist de livraison — avec la nuance code interne (nos conventions) / externe (celles du client) |
| `review-blind-spots` | Angles morts de revue : les huit questions du mainteneur qu'une chasse aux bugs laisse passer (contrat lu en texte, test qui ne peut pas échouer, travail en double, règle différente d'un endroit à l'autre…) |
| `review-council-excellence` | Council de revue : un président indépendant donne l'avis senior et choisit les experts conditionnels (RGAA, ANSSI) ; `code-review`, `code-review-excellence` et `review-blind-spots` tournent toujours ; un agent neuf consolide. Déterministe sous Claude Code (Workflow), déroulé à la main ailleurs. Prérequis pour RGAA et ANSSI : les skills `rgaa` et `securite-developpement` de [etalab-ia/skills](https://github.com/etalab-ia/skills) |

## Installation du plugin

Le dossier `skills/` et le manifest `kimi.plugin.json` à la racine constituent un plugin Kimi Code :

```bash
# Depuis Kimi Code
/plugins
# → installer/activer "doctrine-excellence"
```

Le même dossier `skills/` est aussi un plugin Claude Code (`.claude-plugin/plugin.json`, avec un marketplace `.claude-plugin/marketplace.json` et un hook `hooks/session-start.sh` qui joue le rôle du `sessionStart` Kimi) :

```bash
# Depuis Claude Code
/plugin marketplace add Conciergerie-dev/excellence
/plugin install doctrine-excellence@excellence
```

Une fois activé (Kimi ou Claude) :

- `using-excellence` se charge automatiquement à chaque nouvelle session
- Les autres skills se déclenchent selon le contexte (revue de code, incident, retard, etc.)

## Principes de contribution

- **La charte est vivante** : relue tous les 3 mois, adaptable — mais elle ne s'affaiblit pas par lassitude
- Les documents de doctrine sont en **français** ; les skills (lus par les agents) sont en **anglais**
- Un nouveau skill se teste avant déploiement : scénario de pression sans le skill (baseline) → skill écrit → vérification avec le skill. Pas de skill non testé
- Tout nouveau dossier sous `skills/` est automatiquement déclaré dans le plugin (`"skills": ["./skills/"]` côté Kimi, découverte par défaut côté Claude)
- Une nouvelle version se reporte dans `kimi.plugin.json` **et** `.claude-plugin/plugin.json`
