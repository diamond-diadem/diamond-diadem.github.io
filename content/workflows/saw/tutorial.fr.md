---
title: Tutoriel du Simple Adsorption Workflow
linkTitle: Tutoriel
description: "Tutoriel du workflow simple-adsorption-workflow : simulation Monte Carlo d'adsorption de gaz dans des matériaux nanoporeux avec RASPA2 sur DIAMOND."
---

## Pré-requis

- [Installer Apptainer](/documentation/apptainer/install-apptainer)
- Télécharger l'image Apptainer :

```bash
apptainer pull simple-adsorption-workflow.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/simple-adsorption-workflow.sif:latest
```

## 1 - Choisir les paramètres de la simulation

```bash
apptainer run simple-adsorption-workflow.sif input
```

Une fenêtre avec deux onglets s'ouvrent:

{{< figure src="images/workflows/saw/saw-input-gui-1.png" alt="Cliquer sur les paramètres désirés ou les remplir manuellement" caption="Cliquer sur les paramètres désirés ou les remplir manuellement" >}}

{{< figure src="images/workflows/saw/saw-input-gui-3.png" alt="Modifier les paramètres avancés" caption="Modifier les paramètres avancés" >}}

{{< figure src="images/workflows/saw/saw-input-gui-2.png" alt="Sauvegarder le fichier de paramètres" caption="Sauvegarder le fichier de paramètres" >}}

Les **structures** proviennent de la base de données **MOFX-DB** basé sur un serveur d'accès pointant vers la base de données structurelle originale (**CoRE MOF 2019**). Ces structures sont nettoyées (sans solvant, sans désordre, etc ...) à partir de structures résolues par diffraction de rayons X provenant de la base de donnéess CSD (Crystallographic Structural Database) dont l'identifiant est une clé à 6 lettres.

Dans l'état actuel, les charges partielles peuvent être déterminées par deux méthodes :

- sans charges partielles : `None`
- par une équilibration de charges `EQeq` (voir [cet article](https://doi.org/10.1021/acs.jctc.8b00669))

Les champs de force utilisables sont :

- `ExampleMOFsForceField` : un champ de force générique pour les MOFs, utilisant un jeu de paramètres combinant des paramètres des champs de force Dreiding et UFF.

## 2 - Lancer les simulations

```bash
apptainer run simple-adsorption-workflow.sif run -i input.json
```

Le script de base lance autant de simulations GCMC utilisant chacune un coeur CPU que de combinaisons de paramètres d'entrées. Exemple : 3 structures x 2 Températures x 5 points de Pression x 2 méthodes de charges = 60 simulations.

> Note : Dans sa version conteneurisée, le workflow ne permet pas d'être utilisé avec un _scheduler_, l'utilisateur doit donc veiller à lancer au maximum autant de simulations que de coeurs CPU accessibles pour garantir une performance acceptable.

L'architecture des fichiers générés se présentent ainsi :

```
.
├── cif
├── gcmc
├── isotherms
├── job_gcmc.sh
├── sim.log
├── zeopp_asa
└── zeopp.log
```

La **base de données** de propriétés d'adsorption se situe dans le fichier `gcmc/run<index>.json` où `<index>` est l'identifiant de l'expérience.

## 3 - Mettre-à-jour la base de données

Lorsque l'on veut mettre à jour une base de données déjà générée par une expérience passée (ex : `run<index1>.json`), on peut générer une nouvelle base de données par la commande :

```bash
apptainer run simple-adsorption-workflow.sif merge -i run<index1>.json run<index>.json -o ./
```

On obtient alors deux nouveaux fichiers :

- `run_merged.json` : la base de données entière
- `isotherms.json` : le fichier contenant les isothermes

> Le fichier `isotherms.json` ne contient pas toutes les métadonnées de chaque simulation mono-CPU, contrairement au fichier `run_merged.json` mais est il est très utile pour regrouper les données et les représenter simplement (voir section suivante).

## 4 - Visualiser les résultats

```bash
apptainer run simple-adsorption-workflow.sif plot
```

{{< figure src="images/workflows/saw/saw-output-gui-1.png" alt="Choisir le fichier avec les données des isothermes" caption="Choisir le fichier avec les données des isothermes" >}}

{{< figure src="images/workflows/saw/saw-output-gui-2.png" alt="Capture d'écran de l'interface du workflow Simple Adsorption" >}}

{{< figure src="images/workflows/saw/saw-output-gui-3.png" alt="Visualiser les isothermes en sélectionnant les paramètres désirés" caption="Visualiser les isothermes en sélectionnant les paramètres désirés" >}}
