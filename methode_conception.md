# ERGONOMIE À LA FRANÇAISE
## La méthode de conception du collectif — du cadrage à la mise en service

> Statut : version 1, en relecture. Les versions Scrum et Shape Up de la matrice restent à écrire.

---

## EN UNE PHRASE

Chaque projet client descend du plus abstrait au plus concret, avec une validation du client à chaque niveau, puis remonte par l'évaluation. Les diagrammes servent à concevoir et à dialoguer avec le client : **rien n'est généré à partir des modèles**, ni en MACAO, ni en UML.

---

## PRINCIPES

- **Partir de l'activité réelle des usagers, pas du cahier des charges.** Ce que le client demande (la tâche prescrite), ce qu'il veut vraiment (la tâche attendue) et ce que font ses usagers (l'activité) diffèrent toujours (Leplat). On observe avant de concevoir.
- **Séparer le fond de la forme.** Les objets et les tâches ne dépendent d'aucun écran, l'arborescence d'aucun appareil ; seules les maquettes choisissent un rendu web, mobile ou autre. C'est la réification du cadre Cameleon : tâches et concepts → interface abstraite → interface concrète → interface finale.
- **Servir les deux usages (Rasmussen).** Des repères immédiats pour les gestes fréquents, une représentation claire du domaine pour les cas imprévus.
- **Faire valider le fond avant la forme.** Le client valide les objets, puis la navigation, puis les maquettes. Un visuel montré trop tôt fait débattre des couleurs avant les besoins.
- **Mesurer les écarts, pas seulement livrer.** Chaque livraison se juge à l'écart entre ce que le client voulait et ce qui a été livré.

---

## DEUX NIVEAUX DE SPÉCIFICATION

| Niveau | Quand | Contenu |
|---|---|---|
| **Cahier des charges fonctionnel (CdCF)** | Tous les projets | Le besoin, les fonctions de service, les objets du domaine, la navigation et les écrans au niveau conceptuel, les exigences non fonctionnelles **en grandes lignes** |
| **Spécifications techniques** | Projets lourds seulement | Les exigences non fonctionnelles **détaillées et chiffrées** (hébergement, sécurité, performances), le modèle de données, la navigation et les écrans au niveau logique, l'architecture, le plan de tests, le plan d'exploitation |

Le CdCF suit l'esprit de la norme **NF EN 16271** (management par la valeur, expression fonctionnelle du besoin), qui a remplacé la NF X50-151. À l'étranger, l'équivalent le plus proche est le couple allemand *Lastenheft* (besoin du client) / *Pflichtenheft* (réponse du prestataire), ou les *functional requirements* anglophones.

---

## LES HUIT ÉTAPES

### 1. Cadrage et cahier des charges

**La question** : que demande le client, et quel besoin y a-t-il derrière ?

- Recueillir la demande : objectifs, contraintes (budget, délais, technique, réglementaire), critères de réussite mesurables
- Reformuler le besoin sans parler de solution
- Diverger avec le client (y compris vers des solutions existantes à reprendre), puis converger : deux ou trois pistes, les options écartées avec une raison écrite

**Livrable** : le cahier des charges fonctionnel. **Validé par** : le client.

### 2. Analyse de l'activité

**La question** : que se passe-t-il vraiment chez les usagers, et où ça coince ?

- Entretiens et observations sur le terrain : les outils et documents déjà utilisés, les contournements
- Repérer les écarts entre la demande du client, ce qu'il veut vraiment et ce que font ses usagers
- Un arbre de tâches par situation clé

**Livrable** : le compte rendu d'analyse de l'activité. **Validé par** : les utilisateurs.

### 3. Modélisation du domaine

**La question** : de quels objets parle-t-on, et comment sont-ils liés ? C'est le niveau « tâches et concepts » de Cameleon.

- Lister les objets, leurs relations, leurs actions et leurs attributs
- Fixer le vocabulaire avec le client : un glossaire court, les mêmes mots dans les écrans, le code et les échanges
- Écrire les règles de gestion explicitement

**Livrable** : le modèle du domaine validé. **Validé par** : le client et les experts métier.

### 4. Architecture de l'information

**La question** : quels espaces, quelles fonctions, quels passages entre eux, sans choisir encore d'appareil ni de composant ? C'est l'interface abstraite, la macrostructure.

- L'arborescence et les parcours clés, rejoués à partir des situations de l'étape 2
- Les contenus de chaque espace par priorité, sans mise en page

**Livrable** : le plan de navigation. **Validé par** : le client.

### 5. Maquettes et prototype

**La question** : pour chaque plateforme, quels composants et quelle disposition ? C'est l'interface concrète, la microstructure.

- Des écrans schématiques d'abord (croquis Excalidraw), puis des maquettes fidèles sur le design system du client ou du collectif
- Relier les écrans : chaque lien part de l'élément touché
- Envoyer en revue au client : maquettes en lecture, commentaires sur chaque écran, une version par envoi

**Livrable** : un prototype cliquable. **Validé par** : les utilisateurs.

### 6. Évaluation ergonomique

**La question** : est-ce que ça sert les situations de l'étape 2 ?

- Inspection selon les critères ergonomiques de **Bastien et Scapin** : guidage, charge de travail, contrôle explicite, adaptabilité, gestion des erreurs, homogénéité, signifiance des codes, compatibilité
- Tests avec quelques usagers réels sur les parcours clés
- Boucler : un problème de fond renvoie à l'étape 3 ou 4, un problème de forme à l'étape 5

**Les étapes 4 à 6 forment une boucle** : on la reprend tant que l'évaluation remonte des problèmes majeurs. On ne développe pas avant qu'elle se stabilise.

**Livrable** : le rapport d'évaluation priorisé. **Validé par** : l'ergonome.

### 7. Réalisation et recette

**La question** : comment passer de la maquette au code sans perdre l'intention ?

- Chaque tâche reprend les décisions, les maquettes et des critères de fin vérifiables (voir `planner-excellence`)
- Les questions de qui développe (humain ou agent) révèlent l'écart entre la tâche attendue et la tâche comprise : on le corrige avant le code
- Livrer par lots courts, en commençant par le parcours le plus important ; recette contre le CdCF

**Livrable** : l'application recettée. **Validé par** : le client.

### 8. Mise en service et suivi

**La question** : ce qui a été livré sert-il ce que le client voulait, et qu'en apprend-on ?

- Comparer le livré à l'intention et aux critères de réussite de l'étape 1, pas seulement au texte des tâches
- Recueillir les retours des usagers et les irritants restants
- En retour d'expérience, regrouper les écarts récurrents : une consigne mal comprise plusieurs fois se corrige dans la méthode, pas au cas par cas

**Livrable** : le bilan des écarts, qui alimente l'étape 1 de la version suivante. **Validé par** : le client et les utilisateurs.

---

## LES NOTATIONS

Trois jeux de notations décrivent les mêmes étapes. La **version hybride** est celle que l'on recommande : UML pour le domaine et la technique, MACAO pour la navigation et les écrans, là où UML n'a pas de notation.

| Étape | Française | UML | Hybride (recommandée) |
|---|---|---|---|
| 1. Cadrage | Bête à cornes, diagramme pieuvre (APTE), CdCF | Cas d'utilisation essentiels, diagramme d'exigences (SysML) | Cas d'utilisation essentiels, exigences en grandes lignes |
| 2. Analyse de l'activité | Grille d'entretien, MOT de Merise, arbre de tâches | Grille d'entretien, activité en couloirs | Grille d'entretien, activité en couloirs |
| 3. Domaine | MCD et MCT de Merise | Classes du domaine (sans méthodes) | Classes du domaine |
| 4. Architecture de l'information | SNI de MACAO, niveau conceptuel | États-transitions (un état = un écran) | SNI de MACAO, niveau conceptuel |
| 5. Maquettes | SEF de MACAO, niveau conceptuel, puis maquettes | Maquettes | SEF de MACAO, niveau conceptuel, puis maquettes |
| 6. Évaluation | Grille de Bastien et Scapin, protocole de test | idem | idem |
| 7. Réalisation | Cahier de recette fonctionnelle | idem | idem |
| 8. Suivi | Tableau des écarts prescrit / réel | idem | idem |

En spécifications techniques (projets lourds) : MLD et MPD de Merise, SNI et SEF de MACAO au niveau logique, ou en UML les classes de conception, la séquence, les composants et le déploiement.

Les matrices complètes (étapes, diagrammes, concepts appliqués, fondamentaux, validation) sont dans le dossier `methode/`, au format Excalidraw :

- `methode/projet-client-hybride.excalidraw` — UML et MACAO (recommandée)
- `methode/projet-client-francaise.excalidraw` — Merise, MACAO, analyse fonctionnelle AFNOR
- `methode/projet-client-uml.excalidraw` — UML seul

---

## LES FONDAMENTAUX

| Référence | Ce qu'on en retient | Étapes |
|---|---|---|
| **Leplat** | Tâche prescrite, attendue, comprise, effective : l'écart entre elles est le sujet de la conception | 1, 2, 7, 8 |
| **Rasmussen** | Hiérarchie d'abstraction (buts → fonctions → objets) ; niveaux de comportement SRK (automatismes, règles, connaissances) | 3, 6 |
| **Cameleon** | Réification : tâches et concepts → interface abstraite → concrète → finale | 4, 5 |
| **Hoc** | Représentations et cognition en situation | 4 |
| **Falzon** | Ergonomie constructive : l'outil doit faire grandir l'activité | 8 |
| **Vermersch** | Entretien d'explicitation sur l'action vécue | 2 |
| **Garfinkel, Theureau** | Ethnométhodologie, cours d'action : partir de ce que font les gens | 2 |
| **Bastien et Scapin** | Critères ergonomiques | 6, 7 |

---

## LECTURES EN FRANÇAIS

| Livre | Auteurs | Éditeur, année | Domaine |
|---|---|---|---|
| Repères pour l'analyse de l'activité en ergonomie | Jacques Leplat | PUF, Le travail humain, 2008 | ergonomie cognitive |
| Psychologie ergonomique : tendances actuelles | Jean-Michel Hoc, Françoise Darses (dir.) | PUF, 2004 | ergonomie cognitive |
| Supervision et contrôle de processus | Jean-Michel Hoc | PUG, 1996 | ergonomie cognitive |
| La conduite de systèmes à risques | René Amalberti | PUF, Le travail humain | erreur humaine |
| Ergonomie | Pierre Falzon (dir.) | PUF, 2004 | traité de référence |
| Le cours d'action : méthode élémentaire | Jacques Theureau | Octarès | analyse de l'activité |
| Architecture de l'information : méthodes, outils, enjeux | Jean-Michel Salaün, Benoît Habert (dir.) | De Boeck, ADBS, 2015 | architecture de l'information |
| Vu, lu, su | Jean-Michel Salaün | La Découverte, 2012 | document, architecture de l'information |
| Management et ingénierie des connaissances | Jean-Louis Ermine | Hermès-Lavoisier, 2008 | gestion des connaissances |
| L'entretien d'explicitation | Pierre Vermersch | ESF, 9e éd. 2019 | entretien |
| L'ethnométhodologie | Alain Coulon | PUF, Que sais-je ? n° 2393 | ethnométhodologie |
| Recherches en ethnométhodologie | Harold Garfinkel | PUF, 2007 (trad.) | ethnométhodologie |
| L'ethnométhodologie : une sociologie radicale | Michel de Fornel, Albert Ogien, Louis Quéré (dir.) | La Découverte, 2001 | ethnométhodologie |

Pour Merise, l'édition actualisée de 2014 du livre de référence est en accès libre sur le site du LIRMM.
