---
title: Comment utiliser l'image de conteneur CP2K
linkTitle: Utilisation
aliases:
  - /documentation/by-container/cp2k/
description: "Tutoriel sur l'utilisation de l'image de conteneur CP2K de DIAMOND avec Apptainer ou Docker : récupération du conteneur et cas d'usage pour les calculs DFT."
---

{{< callout context="note" title="Prérequis" >}}

- Apptainer (voir soit [notre guide d'installation]({{% ref "/documentation/apptainer/install-apptainer" %}}), soit [la documentation officielle](https://apptainer.org/docs/user/latest/quick_start.html#installation)) ou Docker (voir [le guide d'installation officiel](https://docs.docker.com/engine/install/))
- Les [fichiers d'entrée](/downloads/cp2k-tutorial-inputs.tar.gz)

{{< /callout >}}

Pour plus d'informations sur les conteneurs Apptainer et leur utilisation, nous mettons à votre disposition [une description d'Apptainer]({{% ref "/documentation/apptainer/apptainer" %}}), un guide rapide sur [comment utiliser Apptainer]( {{% ref "/documentation/apptainer/apptainer-image" %}}), sans oublier bien sûr la [documentation officielle d'Apptainer](https://apptainer.org/docs/user/latest/).

{{< callout context="tip" title="Apptainer ou Docker ?" icon="tabler-icons/outline/help-circle" >}}

Chaque commande de cette page est donnée pour Apptainer et pour Docker : choisissez votre outil dans n'importe quel onglet ci-dessous et toute la page suit votre choix. Docker convient pour essayer l'image sur votre propre ordinateur, mais sur les clusters il faut utiliser Apptainer ([pourquoi ?]({{% ref "/faqs" %}}#why-not-docker)).

{{< /callout >}}

## L'image de conteneur

Récupérez l'image de CP2K :

{{< tabs "cp2k-pull" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull cp2k.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/cp2k.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/cp2k
docker tag gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/cp2k cp2k
```

La seconde commande donne à l’image le nom court `cp2k`, utilisé dans la suite de ce tutoriel.
{{< /tab >}}
{{< /tabs >}}

## Fichiers d'entrée

Pour illustrer les différentes commandes, un ensemble de fichiers d'entrée pour CP2K est disponible sous forme d'archive via [ce lien](/downloads/cp2k-tutorial-inputs.tar.gz).

Ces fichiers correspondent à un exemple issu de la [documentation officielle](https://www.cp2k.org/howto:static_calculation) de CP2K. L'archive contient les fichiers suivants :

- `Si_bulk8.inp` : le fichier d'entrée principal,
- `BASIS_SET` : contient les paramètres de la base utilisée pour ce calcul,
- `GTH_POTENTIALS` : contient les paramètres des pseudopotentiels.

Dans ce tutoriel, nous supposerons que les fichiers d'entrée contenus dans cette archive se trouvent dans le répertoire courant. Pour les extraire :

```bash
tar -xzf cp2k-tutorial-inputs.tar.gz
```

## Guide de démarrage rapide

Pour les plus impatients, voici comment lancer un calcul CP2K parallèle sur `N` cœurs, dans le cas où le répertoire courant contient tous les fichiers d'entrée nécessaires :

{{< tabs "cp2k-quickstart" >}}
{{< tab "Apptainer" >}}
L'image `cp2k.sif` est supposée se trouver dans le répertoire courant.

```bash
apptainer exec cp2k.sif mpirun -np <N> cp2k.psmp Si_bulk8.inp
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k mpirun -np <N> cp2k.psmp Si_bulk8.inp
```

Ici, `-v "$PWD":/work -w /work` rend le répertoire courant accessible dans le conteneur et y lance le calcul, `-u $(id -u):$(id -g)` garantit que les fichiers de sortie vous appartiennent (et non à `root`), et `--rm` supprime le conteneur une fois le calcul terminé. Sur les systèmes utilisant SELinux (Fedora, RHEL…), ajoutez `:z` au volume (`-v "$PWD":/work:z`) si vous obtenez des erreurs « Permission denied ».
{{< /tab >}}
{{< /tabs >}}

## Utilisation détaillée du conteneur CP2K

Cette section explique comment utiliser l'image CP2K. Pour plus de détails sur les commandes Apptainer, veuillez consulter [ce tutoriel](/documentation/apptainer/apptainer-image/#apptainer--cours-accéléré).

### Introduction

CP2K est un logiciel open-source parallélisé conçu pour effectuer des simulations atomistiques dans les domaines de la chimie, de la physique et des matériaux. Il est principalement utilisé pour des calculs de dynamique moléculaire, de structure électronique, et pour d’autres méthodes multi-échelles telles que QM/MM (*quantum mechanics/molecular mechanics*). Le logiciel prend en charge à la fois le multithreading avec OpenMP et l'exécution parallèle sur plusieurs cœurs avec MPI.

L'exécutable principal de l'image se nomme `cp2k.psmp`. La commande suivante affiche la version de cet exécutable :

{{< tabs "cp2k-license" >}}
{{< tab "Apptainer" >}}
```bash
apptainer exec cp2k.sif cp2k.psmp --version
```

La licence du code peut être affichée depuis l'extérieur du conteneur avec la commande suivante :

```bash
cp2k_exe=$(apptainer exec cp2k.sif readlink -f /bin/cp2k.psmp)
cp2k_bin=$(apptainer exec cp2k.sif dirname $cp2k_exe)
cp2k_license=$(apptainer exec cp2k.sif find $cp2k_bin/.. -name "LICENSE")
apptainer exec cp2k.sif cat $cp2k_license
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker run --rm --entrypoint "" cp2k cp2k.psmp --version
```

La licence du code peut être affichée depuis l'extérieur du conteneur avec la commande suivante :

```bash
cp2k_exe=$(docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k readlink -f /bin/cp2k.psmp)
cp2k_bin=$(docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k dirname $cp2k_exe)
cp2k_license=$(docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k find $cp2k_bin/.. -name "LICENSE")
docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k cat $cp2k_license
```
{{< /tab >}}
{{< /tabs >}}

### Description de l'exemple

Les fichiers d'entrée fournis dans ce tutoriel sont extraits d'un [exemple](https://www.cp2k.org/howto:static_calculation) de la documentation officielle de CP2K intitulé *Comment calculer l'énergie et les forces* (en anglais dans le texte original). Cet exemple implémente un calcul statique et auto-cohérent de l'énergie et des forces à l'aide de la théorie de la fonctionnelle de la densité (DFT) de Kohn-Sham pour un système de silicium massif à structure cubique à faces centrées comprenant 8 atomes dans une maille élémentaire cubique. Le fichier d'entrée principal, `Si_bulk8.inp`, définit les paramètres du système et de la tâche, notamment :
- **GLOBAL** : nom du projet (`Si_bulk8`), type d'exécution (`ENERGY_FORCE`) et niveau de verbosité (`LOW`).
- **FORCE_EVAL** : utilise la méthode QUICKSTEP pour les calculs DFT avec :
  - **SUBSYS** : spécifie l’élément silicium (`Si`), son ensemble de bases (`DZVP-GTH-PADE`), son pseudopotentiel (`GTH-PADE-q4`), les vecteurs de la maille et les coordonnées atomiques.
  - **DFT** : Configure les fichiers de jeu de bases et de pseudopotentiels, les paramètres de maillage (`NGRIDS 4`, `CUTOFF 300`, `REL_CUTOFF 60`), la fonctionnelle d’échange-corrélation (`PADE`) et les paramètres SCF (par exemple, `SCF_GUESS ATOMIC`, `EPS_SCF 1,0E-7`).
  - **PRINT** : Active l’affichage des forces atomiques.

Les autres fichiers d’entrée, `BASIS_SET` et `GTH_POTENTIALS`, contiennent respectivement les paramètres des ensembles de bases et des pseudopotentiels. Notez que ces fichiers sont également présents dans le conteneur, dans le répertoire `/share/cp2k/data`. À titre d’exemple, la commande suivante copie le fichier `BASIS_SET` depuis le conteneur vers le répertoire courant :

{{< tabs "cp2k-basisset" >}}
{{< tab "Apptainer" >}}
```bash
apptainer exec cp2k.sif cp /share/cp2k/data/BASIS_SET ./
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k cp /share/cp2k/data/BASIS_SET ./
```
{{< /tab >}}
{{< /tabs >}}

### Exécution de la simulation

La commande suivante lance la simulation CP2K sur deux cœurs à l’aide de la bibliothèque MPI. Le résultat de la simulation est enregistré dans le fichier `Si_bulk8.out`, comme spécifié par l’option `-o`. Notez que cette option ajoute les résultats des exécutions successives à la fin du fichier de sortie `Si_bulk8.out`. Ce fichier doit donc être supprimé avant de lancer un nouveau calcul.

{{< tabs "cp2k-run" >}}
{{< tab "Apptainer" >}}
```bash
apptainer exec cp2k.sif mpirun -np 2 cp2k.psmp -o Si_bulk8.out Si_bulk8.inp
```

La commande ci-dessus utilise le mode parallèle « embarqué » d'Apptainer. Plus d'informations sur l'utilisation des conteneurs Apptainer en parallèle, y compris sur les clusters, sont disponibles sur [cette page](/documentation/apptainer/apptainer-hpc).
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k mpirun -np 2 cp2k.psmp -o Si_bulk8.out Si_bulk8.inp
```

{{< callout context="caution" icon="tabler-icons/outline/alert-triangle" >}}
Avec Docker, les calculs parallèles sont limités aux cœurs d'une seule machine. Docker n'est pas intégré aux gestionnaires de tâches tels que SLURM ou OAR et ne peut donc pas être utilisé pour des calculs sur clusters : utilisez plutôt Apptainer ([pourquoi ?]({{% ref "/faqs" %}}#why-not-docker)).
{{< /callout >}}
{{< /tab >}}
{{< /tabs >}}

### Lecture des résultats

Une fois le calcul terminé, les fichiers de sortie suivants sont générés :
- `Si_bulk8.out` : fichier de sortie principal contenant l'énergie, les forces et les détails de convergence,
- `Si_bulk8-RESTART.wfn` : fonctions d'onde Kohn-Sham finales,
- `Si_bulk8-RESTART.wfn.bak-1` : fonctions d'onde issues de l'étape SCF précédente.

Le fichier de sortie (`Si_bulk8.out`) comprend plusieurs sections:
- **Convergence SCF** : nombre d'étapes, énergie totale et variations d'énergie par itération,
- **Énergies finales** : détail de l’énergie électronique, l’énergie de noyau, l’énergie de Hartree, l’énergie d’échange-corrélation et l’énergie totale,
- **Forces atomiques** : forces exercées sur chaque atome (leur somme devrait être proche de zéro pour un système à l'équilibre).

L’énergie totale et les forces sont exprimées en unités atomiques (u.a.). Pour les systèmes métalliques ou ceux présentant de faibles bandes interdites, un lissage peut être ajouté afin de stabiliser le calcul, ce qui introduit un terme d’énergie entropique électronique dans les résultats. La [page de l'exemple](https://www.cp2k.org/howto:static_calculation) explique comment procéder pour la simulation en cours. Les commandes présentées dans ce tutoriel peuvent être facilement adaptées pour exécuter cette section supplémentaire.

