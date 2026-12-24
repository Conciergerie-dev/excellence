# ERGONOMIE À LA FRANÇAISE
## La méthode de conception du collectif — de la demande à la mise en service

> Statut : version 2, en relecture. Une seule méthode et un seul jeu de notations : MACAO pour l'activité, la navigation et les écrans, UML pour le domaine et la technique.

---

## EN UNE PHRASE

Chaque projet descend du besoin vers l'interface, fait valider le fond avant la forme, puis remonte par l'évaluation. Les diagrammes servent à concevoir et à dialoguer avec le client : **ni le code ni les écrans ne sont générés à partir des modèles**. MACAO et Cameleon ont été pensés pour cette génération ; nous en gardons les niveaux et les schémas, pas l'automatisme.

![Plan de conception : huit étapes à travers les niveaux de Cameleon, avec les retours de l'évaluation, dessinées avec les signes du SNI](methode/plan-de-conception.png)

Ce **plan de conception** reprend les signes du SNI de MACAO : la méthode s'y lit comme une navigation, et chaque étape ouvre sa planche. Source modifiable : [`methode/plan-de-conception.excalidraw`](methode/plan-de-conception.excalidraw).

Pour présenter la méthode, il existe aussi une version illustrée, le [plan de métro](methode/plan-de-metro.png) ([source](methode/plan-de-metro.excalidraw)).

---

## PRINCIPES

- **Partir de la demande, la vérifier dans l'activité.** Le cahier des charges est la référence, l'activité réelle est le test. Ce qui est écrit (tâche prescrite), ce qui est voulu (attendue), ce que l'équipe comprend (comprise) et ce que font les usagers (effective) diffèrent toujours (Leplat).
- **Séparer le fond de la forme.** Les tâches et les concepts ne dépendent d'aucun écran ; seules les maquettes choisissent un rendu. C'est la réification de Cameleon : tâches et concepts → interface abstraite → concrète → finale.
- **Servir la routine et l'imprévu (Rasmussen).** Des repères immédiats pour les gestes fréquents, une représentation claire du domaine pour les autres cas.
- **Faire valider le fond avant la forme.** Un visuel montré trop tôt fait débattre des couleurs avant les besoins.
- **Montrer ce qu'on ne sait pas.** Chaque affirmation renvoie à sa source. Ce qui manque s'écrit « À valider par [entretien, observation, document client…] », jamais comme une exigence plausible.
- **Signaler les écarts tôt**, pas en recette.

---

## AVANT DE COMMENCER

### Trois situations de départ

| Situation | Ce que l'on fait |
|---|---|
| **Pas de cahier des charges** | On l'écrit avec le client. Il lui appartient et sert de base au chiffrage de la suite. |
| **Un cahier des charges à challenger** | On le confronte à l'activité réelle et on propose des écarts argumentés, avant de chiffrer. |
| **Un cahier des charges à appliquer** (marché public, par exemple) | On le respecte tel qu'il est écrit. On signale les écarts et les risques par écrit, sans le réécrire. |

### Une profondeur adaptée à l'enjeu

Toute demande passe par la première question : **qu'est-ce qui change pour l'utilisateur ?** La réponse fixe la profondeur, pas la taille du code.

| Ce qui change | Ce que l'on fait |
|---|---|
| Rien de visible | Une ligne pour le dire, puis la réalisation |
| Un usage existant, un peu | La demande reformulée et une ou deux situations d'action caractéristiques |
| Un nouveau parcours, un nouvel usage | Les huit étapes, avec des esquisses en concurrence |

On peut aussi **entrer par le niveau que l'on a déjà**, comme le prévoit Cameleon, puis remonter. Devant une application existante, on part des écrans et du code pour retrouver la navigation, puis les tâches et les concepts.

### Qui fait quoi

| Rôle | Qui | Responsabilité |
|---|---|---|
| **Maîtrise d'ouvrage (MOA)** | Le client ; en régie, son Product Owner | Exprime le besoin et décide |
| **Assistance à maîtrise d'ouvrage (AMOA)** | Le collectif, avec un agent de conception s'il y en a un | Analyse la demande et l'activité, écrit le dossier, évalue les esquisses et la livraison |
| **Maîtrise d'œuvre (MOE)** | Les développeurs, humains ou agents | Proposent les solutions, puis réalisent celle qui est retenue |

Celui qui évalue une solution n'en est jamais l'auteur, même sans esquisses en concurrence. L'équipe qui réalisera donne son avis avant la validation, pas après. Un agent prépare et recommande ; un humain choisit, et rien ne part au client sans sa validation.

---

## DEUX NIVEAUX DE SPÉCIFICATION

| Niveau | Quand | Contenu |
|---|---|---|
| **Cahier des charges fonctionnel (CdCF)** | Tous les projets | La demande reformulée, les cas d'utilisation, les tâches et les concepts, la navigation, les maquettes, les exigences non fonctionnelles **en grandes lignes** |
| **Spécifications techniques** | Projets lourds seulement | Les exigences non fonctionnelles **détaillées et chiffrées** (hébergement, sécurité, performances), l'enchaînement et la définition des écrans au niveau logique, les classes de conception, l'architecture, le plan de tests, le plan d'exploitation |

Le CdCF suit l'esprit de la norme **NF EN 16271** (management par la valeur, expression fonctionnelle du besoin), qui a remplacé la NF X50-151. Il s'ouvre à l'étape 1 et se complète jusqu'à l'étape 6.

---

## LES HUIT ÉTAPES

### 1. Analyse de la demande

**La question** : qui demande quoi, pour qui, et quel besoin y a-t-il derrière ?

- Identifier la situation de départ, qui décide, qui utilise
- Reformuler le problème sans parler de solution ; poser les hypothèses
- Fixer le résultat attendu, ce qui est exclu et l'**appétit** : le temps et le budget que l'on accepte d'y mettre
- Réunir l'existant, puis poser **toutes les questions en une fois** (voir « Travailler avec le client »)

**Livrable** : la demande reformulée, les cas d'utilisation en texte, les exigences en grandes lignes. **Validé par** : le client.

### 2. Analyse de l'activité

**La question** : que se passe-t-il vraiment chez les usagers, et où ça coince ?

- Entretiens et observations : les outils déjà utilisés, les contournements, les aléas
- Relever les écarts entre la tâche prescrite et l'activité
- En tirer les **situations d'action caractéristiques (SAC)** : qui, pour quoi faire, avec quelles contraintes et quels aléas. Elles servent de fil jusqu'à la livraison
- Donner à chaque SAC son **contexte d'usage** : l'utilisateur, son appareil, son environnement. Au bureau sur grand écran ou dans le train sur un téléphone, la solution n'est pas la même
- Décrire ce qu'on a observé dans un **diagramme des circuits et des tâches (DCT)** : une colonne par rôle, les tâches dans l'ordre, les documents qui passent de l'un à l'autre
- Un arbre K-MAD en plus, seulement pour une tâche individuelle complexe

Si personne n'a été entendu ni observé, on écrit « activité non observée » et les SAC, tirées de la demande, restent des hypothèses.

**Livrable** : le compte rendu, le DCT et les SAC. **Validé par** : les utilisateurs ; à défaut, le client.

### 3. Modèle du domaine

**La question** : de quoi parle-t-on, et comment les choses sont-elles liées ?

- Partir des documents et des mots relevés dans le DCT
- Fixer le vocabulaire : les mêmes mots dans les écrans, le code et les échanges
- Dessiner la **carte du domaine** : un diagramme de classes UML allégé, avec les mots du client. Chaque lien se lit comme une phrase : « un contrat *engage* une organisation ». Cinq à dix classes par vue, rangées par paquets, avec un exemple réel à côté
- Écrire les règles de gestion

La carte sert à discuter avec le client. Attributs, multiplicités et héritage n'y sont pas ; une note dit ce qui est laissé de côté. Par exemple, pour un prêt de matériel entre adhérents :

```mermaid
classDiagram
  direction LR
  namespace Personnes {
    class Adherent["Adhérent"]
  }
  namespace Emprunts {
    class Reservation["Réservation"]
    class Materiel["Matériel"]
  }
  Adherent --> Reservation : demande
  Reservation --> Materiel : porte sur
  Adherent --> Materiel : prête
```

Les autres formes ne viennent que si elles servent :

| Pour qui | Forme | Quand |
|---|---|---|
| Le client | Glossaire et carte du domaine | Toujours |
| L'équipe et les agents | Vocabulaire SKOS | S'il est réutilisé par plusieurs outils |
| Les machines | Ontologie, sur une base existante comme gist | Si des données de plusieurs sources doivent être reliées |
| Les développeurs | La même carte, complétée : attributs, multiplicités, opérations | À la réalisation |

**Livrable** : le glossaire et la carte du domaine. **Validé par** : le client et les experts métier.

### 4. Architecture de l'information

**La question** : quels espaces, quelles fonctions, quels passages entre eux, sans choisir encore d'appareil ni de composant ?

- Dessiner le **schéma navigationnel (SNI)** de MACAO avec ses six unités de dialogue : saisie, affichage d'un objet, affichage d'une collection, impression, message, menu
- Grouper ce qui se consulte ou se manipule ensemble. Pour en décider : « peut-on encore agir sur ce qu'il y a derrière ? » Si non, c'est une autre unité
- Tracer le chemin de l'utilisateur pour chaque SAC, et noter les droits d'accès
- Demander à l'équipe si c'est faisable : ce qui existe déjà, ce qui coûte cher, ce qui est risqué

**Livrable** : le SNI. **Avis de** : l'équipe, sur la faisabilité. **Validé par** : le client.

### 5. Maquettes et prototype

**La question** : quels composants et quelle disposition, pour chaque plateforme ?

- Des croquis d'abord, puis des maquettes fidèles au design system
- Concevoir pour un appareil de référence, puis noter seulement ce qui change sur les autres
- Relier les écrans : chaque lien part de l'élément touché
- Montrer le prototype au client en même temps qu'aux utilisateurs : il ne le découvre pas à la recette

**Livrable** : un prototype cliquable. **Avis de** : l'équipe, sur la faisabilité. **Validé par** : le client et les utilisateurs.

### 6. Évaluation

**La question** : est-ce que chaque SAC se déroule bien, et à quel prix pour l'utilisateur ?

- Jouer chaque SAC sur l'esquisse ou le prototype
- Relever les problèmes selon les critères de **Bastien et Scapin** : guidage, charge de travail, contrôle explicite, adaptabilité, gestion des erreurs, homogénéité, signifiance des codes, compatibilité
- Chaque remarque cite la SAC, l'élément précis et ce qui gêne l'utilisateur ; sinon elle n'est pas faite
- Un problème de fond renvoie à l'étape 3, un problème de navigation à l'étape 4, un problème de forme à l'étape 5

Une évaluation dit toujours **qui a joué la situation**, car toutes ne prouvent pas la même chose :

| Évaluation | Ce qu'elle apporte | Sa limite |
|---|---|---|
| **Simulation agentique** : un agent joue les SAC | Rapide ; trouve les chemins manquants et les étapes de trop | Ne connaît que le dossier : c'est une hypothèse, pas une preuve d'usage |
| **Inspection** par un ergonome | Un regard d'expert, des priorités | Ne remplace pas l'usager |
| **Simulation avec des utilisateurs** | Révèle ce que personne n'avait écrit | Plus longue à organiser |

Un nouveau parcours ne se décide pas sur la seule simulation agentique : au moins une personne concernée joue les SAC principales.

**Livrable** : le rapport d'évaluation priorisé. **Validé par** : un ergonome qui n'a pas conçu la solution. À défaut, une autre personne du projet ; si l'on est seul, un agent qui ne reçoit que le dossier et la solution, et le rapport le dit.

### 7. Réalisation et recette

**La question** : comment passer de l'esquisse au code sans perdre l'intention ?

- Chaque tâche reprend les décisions, les maquettes et des critères de fin vérifiables (voir `planner-excellence`)
- Les questions de qui développe révèlent l'écart entre la tâche attendue et la tâche comprise : on le corrige avant le code
- Livrer par lots courts, en commençant par le parcours le plus important
- Rejouer les SAC sur l'application livrée, en plus des tests et de la revue de code

**Livrable** : l'application recettée. **Validé par** : le client.

### 8. Mise en service et suivi

**La question** : ce qui a été livré sert-il ce que le client voulait, et qu'en apprend-on ?

- Présenter la livraison par ses SAC : ce que l'on peut faire maintenant, captures à l'appui, plutôt que la liste des changements du code
- Comparer le livré au résultat attendu de l'étape 1 et à l'usage réel
- Regrouper les écarts récurrents : une consigne mal comprise plusieurs fois se corrige dans la méthode

**Livrable** : le bilan des écarts, qui alimente la version suivante. **Validé par** : le client et les utilisateurs.

---

## LES ESQUISSES EN CONCURRENCE

Pour un nouveau parcours, on compare des solutions **avant** d'en coder une. Cette mise en concurrence couvre les étapes 4 à 6.

1. **Le même dossier pour tous** : demande reformulée, cahier des charges, DCT, carte du domaine, SAC, exclusions, appétit.
2. **Deux esquisses, volontairement différentes** ; une troisième si elles se ressemblent ou si l'enjeu le justifie. On fait varier le parti pris :
   - *le sobre* : le plus petit changement qui suffit ;
   - *l'ergonome* : le parcours le plus simple, quitte à revoir l'écran ;
   - *le système* : ce qui s'intègre le mieux à l'existant et tient dans le temps.

   Avec des agents, on peut aussi faire varier le modèle. On note le modèle et le profil de chacun, et l'on ne change qu'un des deux à la fois si l'on veut savoir lequel a compté.
3. **Chaque esquisse se lit en deux minutes** : un SNI d'une seule planche, limité à ce qui change, avec le chemin de chaque SAC ; l'approche technique en quelques lignes ; ce qui est laissé de côté. Un croquis d'écran s'ajoute si l'enjeu est visuel, car le SNI ne montre pas la disposition.
4. **Une évaluation à l'aveugle** : l'évaluateur reçoit le dossier et les esquisses, sans leur auteur. Un chemin absent d'une esquisse ne lui est pas accordé.
5. **Un humain choisit.** L'esquisse retenue peut reprendre les bonnes idées des autres. Une seule équipe la réalise.

Une solution déjà en tête, chez le client ou chez nous, devient une esquisse de plus, jugée comme les autres.

Pour une correction technique sans enjeu d'usage, pas d'esquisses en concurrence.

---

## TRAVAILLER AVEC LE CLIENT

- **Grouper les questions, comme en réunion.** On lit d'abord tout ce qui existe, puis on pose toutes les questions en une fois, avec une réponse proposée pour chacune. Ensuite, on n'interrompt que si une réponse manquante change le dossier.
- **Grouper les validations.** Chaque étape a son document et son valideur, pas forcément sa réunion : plusieurs documents peuvent se valider au même rendez-vous, tant que le fond passe avant la forme.
- **Montrer plutôt que demander.** « Voilà l'existant, voilà ce que nous comprenons » vaut mieux qu'une question ouverte. Le premier rendez-vous se tient sur le DCT de l'existant, avec les questions numérotées dans l'ordre du schéma, deux ou trois réponses toutes prêtes pour chacune et la nôtre en vert ([exemple](methode/exemple-premier-rendez-vous.png), [source](methode/exemple-premier-rendez-vous.excalidraw)) ; le choix de l'esquisse, sur les SNI. Si le parcours est le même partout, un seul SNI suffit et on le dit. Pour un choix visuel, dessiner les options côte à côte.
- **Prendre les réponses au mot.** On les redit au client, en marquant celles qu'on a supposées. « Je demande à un collègue, il n'y a pas d'écran » signale un manque, pas une préférence.
- **Co-concevoir au bon moment** : sur le besoin avant les esquisses, puis sur l'esquisse retenue. Dessiner la solution ensemble plus tôt fausserait la comparaison.
- **Discuter dans les commentaires, modifier sur accord.** Les questions sont épinglées sur le schéma. On répond à chaque commentaire en disant ce que l'on changerait ; le schéma ne bouge qu'après un « go ».
- **Garder les décisions au dossier.** Une décision prise dans un commentaire ou en réunion est reportée dans le cahier des charges.

### Regarder l'existant

| Moment | Code | Application ou captures |
|---|---|---|
| Comprendre l'existant | Oui : écrans, droits, cas d'erreur, états rares | Oui, si elles sont disponibles |
| Comparer les esquisses | Non : le dossier et les esquisses seulement | Captures de l'existant, dans le dossier |
| Vérifier la livraison | Oui, pour expliquer un problème | Oui, pour juger le rendu et l'usage |

---

## LES NOTATIONS

| Étape | Niveau de Cameleon | Tous les projets | Projets lourds, en plus |
|---|---|---|---|
| 1. Demande | avant le cadre | Cas d'utilisation en texte, exigences en grandes lignes | Exigences non fonctionnelles chiffrées |
| 2. Activité | tâches et concepts | SAC et contexte d'usage, DCT de MACAO ; K-MAD si une tâche est complexe | — |
| 3. Domaine | tâches et concepts | Glossaire, carte du domaine (classes UML allégées) ; SKOS ou ontologie si besoin | — |
| 4. Navigation | interface abstraite | SNI de MACAO | — |
| 5. Écrans | interface concrète | Croquis, maquettes, prototype | SEP et DEP de MACAO pour le web, SEF et DEF pour les fenêtres |
| 6. Évaluation | — | Critères de Bastien et Scapin, déroulé des SAC | — |
| 7. Réalisation | interface finale | Cahier de recette tiré des SAC | Classes de conception, séquence, composants et déploiement UML, plan de tests |
| 8. Suivi | usage réel | Tableau des écarts | Plan d'exploitation |

L'observation de l'étape 2 précède le cadre ; ce qu'on en décrit, le DCT, relève des tâches et concepts. Cameleon n'impose pas de notation à ce niveau.

### Les vues d'ensemble

Un diagramme complet se lit mal, un dessin libre ne se vérifie pas. Le plan de conception et la carte du domaine sont donc des **vues d'ensemble**, avec les mêmes règles :

- Une seule planche, et cinq signes au plus
- Des signes empruntés à une notation définie, ici le SNI et UML
- Une légende, qui dit aussi ce que l'on a changé ou ajouté
- Ce qui n'est pas montré est écrit, avec un renvoi vers le détail

Dans le plan de conception, nos ajouts sont les couleurs, la ligne principale épaisse et les retours en rouge. La décision y est prise par une personne, alors que MACAO prévoit un critère automatique.

### Les schémas de MACAO

| Niveau | Schéma | Ce qu'il montre |
|---|---|---|
| Organisation | **DCT**, diagramme des circuits et des tâches | Qui fait quoi, dans quel ordre, avec quels documents |
| Conceptuel | **SNI**, schéma navigationnel des IHM | La navigation, sans choix d'appareil ni de technologie |
| Logique | **SEP** (pages web), **SEF** (fenêtres), **SEM** (multimodal) | Ce qui s'ouvre, et sur quelle action |
| Logique | **DEP**, **DEF**, **DEM** | Le contenu et la disposition de chaque écran |

Le SNI n'existe qu'au niveau conceptuel, le SEP et le SEF qu'au niveau logique. Les tâches interactives du DCT donnent les unités de dialogue du SNI.

---

## LES FONDAMENTAUX

| Référence | Ce qu'on en retient | Étapes |
|---|---|---|
| **Guérin et al.** | Analyser et reformuler la demande avant de chercher une solution | 1, 2 |
| **Leplat** | Tâche prescrite, attendue, comprise, effective : l'écart entre elles est le sujet de la conception | 1, 2, 7, 8 |
| **Daniellou** | Situations d'action caractéristiques, simulation de l'activité future | 2, 6, 7 |
| **Vermersch** | Entretien d'explicitation sur l'action vécue | 2 |
| **Garfinkel, Theureau** | Ethnométhodologie, cours d'action : partir de ce que font les gens | 2 |
| **Scapin (K-MAD)** | Décrire une activité complexe en arbre de tâches | 2 |
| **Rasmussen** | Hiérarchie d'abstraction (buts → fonctions → objets) ; niveaux de comportement SRK (automatismes, règles, connaissances) | 3, 6 |
| **Cameleon** (Calvary, Coutaz, Thevenin et al.) | Quatre niveaux, des tâches et concepts à l'interface finale ; contexte d'usage (utilisateur, plateforme, environnement) ; entrée possible à tout niveau | 2 à 7 |
| **Crampes (MACAO)** | Séparer le « quoi » (SNI) du « comment » (SEP, DEP) ; faire participer l'utilisateur à la conception de l'interface | 2, 4, 5 |
| **Hoc** | Représentations et cognition en situation | 4 |
| **Bastien et Scapin** | Critères ergonomiques | 6, 7 |
| **Falzon** | Ergonomie constructive : l'outil doit faire grandir l'activité | 8 |
| **Shape Up** | L'appétit : décider du temps que l'on accepte de mettre avant de chercher la solution | 1 |

---

## LECTURES EN FRANÇAIS

| Livre | Auteurs | Éditeur, année | Domaine |
|---|---|---|---|
| Comprendre le travail pour le transformer | François Guérin, Antoine Laville, François Daniellou, Jacques Duraffourg, Alain Kerguelen | ANACT, 1991 | ergonomie de l'activité |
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

### Sources des notations

- Nicolas Ferry, *Formalisation des modèles de la méthode MACAO et réalisation d'un outil de génie logiciel pour la création d'interfaces homme-machine*, thèse dirigée par Jean-Bernard Crampes, université Toulouse III, 2008 ([HAL](https://theses.hal.science/tel-00647482v1)).
- Gaëlle Calvary, Joëlle Coutaz, David Thevenin et al., *The CAMELEON Reference Framework*, projet CAMELEON, livrable D1.1, 2002 (en anglais).
