---
title: Comment utiliser l'image Apptainer d'OpenFOAM ?
linkTitle: Utilisation
description: "Lancez l'image Apptainer d'OpenFOAM 14, testez-la avec le cas tutoriel pitzDailySteady, visualisez les résultats avec ParaView et récupérez-les."
---

## Prérequis

- Apptainer disponible sur votre système (voir [notre guide d'installation]({{% ref "/documentation/apptainer/install-apptainer" %}}) ou [la documentation officielle](https://apptainer.org/docs/user/latest/quick_start.html#installation))
- L'image `openfoam14.sif`, téléchargée depuis la page [OpenFOAM]({{% ref "/codes/scientific-computing/openfoam/" %}})

Pour plus d'informations sur les conteneurs Apptainer et leur utilisation, nous mettons à votre disposition [une description d'Apptainer]({{% ref "/documentation/apptainer/apptainer" %}}), un guide rapide sur [comment utiliser Apptainer]({{% ref "/documentation/apptainer/apptainer-image" %}}), sans oublier bien sûr la [documentation officielle d'Apptainer](https://apptainer.org/docs/user/latest/).

## Démarrage rapide

Pour ouvrir un shell avec l'environnement OpenFOAM, exécutez les commandes suivantes, en supposant que le répertoire courant contient l'image `openfoam14.sif` :

```bash
apptainer exec openfoam14.sif cp /opt/launch.sh ./launch.sh
bash launch.sh
```

## Utilisation détaillée du conteneur OpenFOAM

Cette section explique comment utiliser l'image OpenFOAM 14 : exécuter un cas de test fourni avec OpenFOAM et récupérer les résultats.

### Préparer un répertoire de travail

Écrivez les fichiers de simulation dans un répertoire de l'hôte (la machine sur laquelle Apptainer est lancé), afin qu'ils restent disponibles après l'arrêt du conteneur.

Par exemple :

```bash
mkdir -p "$HOME/OpenFOAM/run"
cd "$HOME/OpenFOAM/run"
```

Le script `launch.sh` est fourni dans l'image : il n'est pas nécessaire de le télécharger séparément. Depuis le répertoire contenant `openfoam14.sif`, extrayez-le vers le répertoire courant :

```bash
apptainer exec openfoam14.sif cp /opt/launch.sh ./launch.sh
chmod +x ./launch.sh
```

Si l'image se trouve ailleurs, utilisez son chemin complet dans la commande `apptainer exec`.

### Lancer le conteneur

Depuis le répertoire de travail, lancez le script en lui indiquant le chemin de l'image :

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh
```

Si `openfoam14.sif` se trouve dans le même répertoire que `launch.sh`, la variable est inutile :

```bash
bash launch.sh
```

Le script démarre un shell interactif dans le conteneur, initialise l'environnement OpenFOAM 14 et monte le répertoire courant de l'hôte sous `/home/openfoam`. Les fichiers créés dans ce répertoire sont donc conservés sur l'hôte.

Pour vérifier l'installation, exécutez dans le conteneur :

```bash
echo "$WM_PROJECT_VERSION"
foamRun -help
```

La version affichée doit être `14`.

Pour quitter le conteneur :

```bash
exit
```

### Exécuter un tutoriel OpenFOAM

OpenFOAM fournit des cas tutoriels dans le répertoire indiqué par `$FOAM_TUTORIALS`. Le cas `pitzDailySteady` est utilisé ici pour vérifier la génération du maillage et l'exécution d'une simulation.

Toutes les commandes de cette section sont à exécuter **dans le conteneur**.

#### Copier le cas tutoriel

Copiez le cas tutoriel dans le répertoire de travail monté, afin de ne pas modifier les fichiers fournis avec OpenFOAM :

```bash
cp -r "$FOAM_TUTORIALS/incompressibleFluid/pitzDailySteady" .
cd pitzDailySteady
```

#### Générer le maillage

`blockMesh` génère le maillage à partir de la description géométrique du cas :

```bash
blockMesh
```

Pour enregistrer la sortie dans un fichier journal :

```bash
blockMesh > log.blockMesh 2>&1
tail -n 30 log.blockMesh
```

#### Vérifier le maillage

`checkMesh` vérifie la cohérence et la qualité du maillage :

```bash
checkMesh
```

Pour enregistrer et consulter le journal :

```bash
checkMesh > log.checkMesh 2>&1
tail -n 40 log.checkMesh
```

Vérifiez que la commande se termine sans erreur fatale (`FOAM FATAL ERROR`).

#### Lancer la simulation

`foamRun` lance le solveur configuré pour ce cas :

```bash
foamRun
```

Pour enregistrer la sortie :

```bash
foamRun > log.foamRun 2>&1
tail -n 40 log.foamRun
```

Une exécution normale se termine généralement par la ligne `End`. Vérifiez également l'absence de `FOAM FATAL ERROR`.

Les résultats sont écrits dans un répertoire par pas de temps enregistré. Pour les lister :

```bash
find . -maxdepth 1 -type d -printf '%f\n' | sort -V
```

Le test est concluant si le maillage a été généré, si `checkMesh` s'est terminé sans erreur fatale et si `foamRun` s'est terminé normalement.

### Visualiser les résultats avec ParaView

Si un affichage graphique est disponible, démarrez le conteneur comme d'habitude, puis lancez ParaView depuis le répertoire du cas.

Lorsque vous êtes connecté à une machine distante avec `ssh -X`, ajoutez l'option `-x` de `launch.sh`, qui crée un fichier d'autorisation X11 adapté :

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh -x
```

Une fois dans le conteneur :

```bash
cd pitzDailySteady
paraFoam
```

ParaView permet d'inspecter le maillage et les champs calculés. Le fonctionnement de l'affichage dépend de la configuration graphique de la machine hôte et du transfert X11.

Sur un nœud de calcul sans serveur graphique, ParaView ne peut pas ouvrir de fenêtre. Les résultats restent disponibles dans le répertoire de travail et peuvent être visualisés depuis un poste disposant de ParaView.

### Récupérer les résultats depuis une machine distante

Si le calcul a été exécuté sur un cluster ou une machine distante, les résultats peuvent être copiés vers votre PC local avec `scp`. Cette commande est à lancer **depuis un terminal du PC local** :

```bash
scp -r username@cluster.example.org:/path/to/OpenFOAM/run/pitzDailySteady \
  "$HOME/OpenFOAM/"
```

Remplacez `username`, `cluster.example.org` et `/path/to/OpenFOAM/run/` par votre identifiant, le nom d'hôte et le chemin sur la machine distante. Les fichiers sont copiés dans `$HOME/OpenFOAM/` sur le PC local.

Si SSH utilise un port autre que le port par défaut, ajoutez `-P <port>` à la commande `scp`.

Une fois les fichiers récupérés, ouvrez le cas avec ParaView sur le PC local.

### Exécuter une commande sans shell interactif

L'option `-c` de `launch.sh` permet d'exécuter une commande dans le conteneur sans ouvrir de shell interactif :

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" \
  /path/to/launch.sh -c 'cd pitzDailySteady && foamRun'
```

Comme précédemment, le répertoire courant de l'hôte est monté sous `/home/openfoam`, de sorte que les résultats restent accessibles après la fin du conteneur.

## Références

- [OpenFOAM Foundation — OpenFOAM 14 on Ubuntu](https://openfoam.org/download/14-ubuntu/) — installation et première exécution.
- [OpenFOAM User Guide v14 — Tutorials](https://doc.cfd.direct/openfoam/user-guide-v14/tutorials) — les cas tutoriels et leur organisation.
- [OpenFOAM User Guide v14 — Case management](https://doc.cfd.direct/openfoam/user-guide-v14/case-management) — structure et gestion d'un cas de simulation.
