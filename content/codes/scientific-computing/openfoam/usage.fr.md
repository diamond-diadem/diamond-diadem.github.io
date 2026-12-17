---
title: How to use the OpenFOAM Apptainer image?
linkTitle: Usage
weight: 2
aliases:
  - /documentation/by-container/openfoam/
description: "Guide to running the OpenFOAM 14 Apptainer image, testing it with the pitzDailySteady tutorial, and retrieving simulation results."
---

{{< callout context="note" title="" icon="tabler-icons/outline/info-circle" >}}

Ce guide suppose qu'Apptainer est déjà installé et que l'image OpenFOAM 14 (`openfoam14.sif`) est disponible. Il explique comment lancer le conteneur, exécuter un cas de test fourni avec OpenFOAM et récupérer les résultats.

Pour plus d'informations sur Apptainer, consulter la [documentation dédiée]({{% ref "/documentation/use/apptainer/" %}}) et le [tutoriel sur les images Apptainer]({{% ref "/documentation/use/apptainer-image/" %}}).

{{< /callout >}}

## Préparer un répertoire de travail

Les fichiers de simulation doivent être écrits dans un répertoire de l'hôte (la machine sur laquelle Apptainer est lancé), afin de rester disponibles après l'arrêt du conteneur.

Par exemple :

```bash
mkdir -p "$HOME/OpenFOAM/run"
cd "$HOME/OpenFOAM/run"
```

Le script `launch.sh` est fourni directement dans l'image : il n'est pas nécessaire de le télécharger séparément.

Depuis le répertoire contenant `openfoam14.sif`, extraire le script vers le répertoire courant :

```bash
apptainer exec openfoam14.sif cp /opt/launch.sh ./launch.sh
chmod +x ./launch.sh
```

Si l'image se trouve ailleurs, utiliser son chemin complet dans la commande `apptainer exec`.

## Démarrage rapide

Depuis le répertoire de travail, lancer le script en indiquant le chemin de l'image :

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh
```

Si l'image sif est au même endroit que le script launch.sh alors on entre simplement :

```bash
bash launch.sh
```

Le script démarre un shell interactif dans le conteneur, initialise l'environnement OpenFOAM 14 et monte le répertoire courant de l'hôte sous `/home/openfoam`. Les fichiers créés dans ce répertoire sont donc conservés sur l'hôte.

Le paramètre `OPENFOAM_SIF` indique l'emplacement de l'image. Il peut être omis si `openfoam14.sif` se trouve dans le même répertoire que `launch.sh`.

Pour vérifier l'installation, dans le conteneur :

```bash
echo "$WM_PROJECT_VERSION"
foamRun -help
```

La version affichée doit être `14`.

Pour quitter le conteneur :

```bash
exit
```

## Exécuter un tutoriel OpenFOAM

OpenFOAM fournit des cas de démonstration dans le répertoire indiqué par `$FOAM_TUTORIALS`. Le cas `pitzDailySteady` est utilisé ici pour vérifier la génération du maillage et l'exécution d'une simulation.

Toutes les commandes de cette section sont à exécuter **dans le conteneur**.

### Copier le cas tutoriel

Copier le tutoriel dans le répertoire de travail monté, afin de ne pas modifier les fichiers fournis avec OpenFOAM :

```bash
cp -r "$FOAM_TUTORIALS/incompressibleFluid/pitzDailySteady" .
cd pitzDailySteady
```

### Générer le maillage

`blockMesh` génère le maillage à partir de la description géométrique du cas :

```bash
blockMesh
```

Pour enregistrer la sortie dans un fichier journal :

```bash
blockMesh > log.blockMesh 2>&1
tail -n 30 log.blockMesh
```

### Vérifier le maillage

`checkMesh` vérifie la cohérence et la qualité du maillage :

```bash
checkMesh
```

Pour conserver et consulter le journal :

```bash
checkMesh > log.checkMesh 2>&1
tail -n 40 log.checkMesh
```

Vérifier que la commande se termine sans erreur fatale (`FOAM FATAL ERROR`).

### Lancer la simulation

Le solveur configuré pour ce cas est lancé avec `foamRun` :

```bash
foamRun
```

Pour enregistrer la sortie :

```bash
foamRun > log.foamRun 2>&1
tail -n 40 log.foamRun
```

Une exécution normale se termine généralement par la ligne `End`. Vérifier également l'absence de `FOAM FATAL ERROR`.

Les résultats sont écrits dans les répertoires correspondant aux temps de simulation. Pour les lister :

```bash
find . -maxdepth 1 -type d -printf '%f\n' | sort -V
```

Le test est concluant si le maillage a été généré, `checkMesh` s'est terminé sans erreur fatale et `foamRun` a terminé normalement.

## Visualiser les résultats avec ParaView

Si un affichage graphique est disponible, démarrer le conteneur avec le transfert X11 pris en charge par `launch.sh`, puis lancer ParaView depuis le répertoire du cas :

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh
```

Dans le cas d'une connexion distante utilisant `ssh -X`, l'option `-x` de `launch.sh` permet de créer un fichier d'autorisation X11 adapté :

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh -x
```

Une fois dans le conteneur :

```bash
cd pitzDailySteady
paraFoam
```

ParaView permet d'inspecter le maillage et les champs calculés. L'accès à l'affichage dépend de la configuration graphique de la machine hôte et du transfert X11.

Sur un nœud de calcul sans serveur graphique, il est normal que ParaView ne puisse pas ouvrir de fenêtre. Les résultats restent disponibles dans le répertoire de travail et peuvent être visualisés depuis un poste disposant de ParaView.

## Récupérer les résultats depuis une machine distante

Si le calcul a été exécuté sur un cluster ou une machine distante, les résultats peuvent être copiés vers le PC local avec `scp`. Cette commande est à lancer **depuis un terminal du PC local** :

```bash
scp -r username@cluster.example.org:/path/to/OpenFOAM/run/pitzDailySteady \
  "$HOME/OpenFOAM/"
```

Remplacer `username`, `cluster.example.org` et `/path/to/OpenFOAM/run/` par l'identifiant, le nom d'hôte et le chemin réels sur la machine distante. Les fichiers sont copiés dans `$HOME/OpenFOAM/` sur le PC local.

Pour un port SSH différent du port standard, ajouter `-P <port>` à la commande `scp`.

Une fois les fichiers récupérés, ouvrir le cas avec ParaView installé sur le PC local.

## Exécuter une commande sans shell interactif

L'option `-c` de `launch.sh` permet d'exécuter une commande dans le conteneur sans ouvrir de shell interactif :

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" \
  /path/to/launch.sh -c 'cd pitzDailySteady && foamRun'
```

Le script monte le répertoire courant de l'hôte sous `/home/openfoam`, de sorte que les résultats restent accessibles après la fin du conteneur.

## Références

- [OpenFOAM Foundation — OpenFOAM 14 on Ubuntu](https://openfoam.org/download/14-ubuntu/) — installation and first-run tutorial.
- [OpenFOAM User Guide v14 — Tutorials](https://doc.cfd.direct/openfoam/user-guide-v14/tutorials) — tutorial cases and their organization.
- [OpenFOAM User Guide v14 — Case management](https://doc.cfd.direct/openfoam/user-guide-v14/case-management) — working with simulation cases.
