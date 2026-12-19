---
title: Centres de calcul
weight: 3
description: "Lancer les conteneurs DIAMOND au GRICAD, au TGCC, à l'IDRIS (Jean Zay) et au CINES (Adastra) : étapes et commandes propres à chaque centre."
---

Les images sont les mêmes partout ; la manière de les lancer dépend du centre. Trouvez le vôtre ci-dessous. DIAMOND ne donne pas accès à du temps de calcul : la demande passe par chaque centre, ou par [GENCI](https://www.genci.fr/) pour les centres nationaux.

| Centre | Machine | Lanceur | Avant le premier calcul |
|---|---|---|---|
| [GRICAD](#gricad) | Dahu, Bigfoot, Kraken | `apptainer` | Rien |
| [TGCC](#tgcc) | Irene | `pcocc-rs` | Importer l'image |
| [IDRIS](#idris-jean-zay) | Jean Zay | `singularity` | Faire autoriser l'image |
| [CINES](#cines-adastra) | Adastra | `singularity` | Soumettre l'image à une analyse de sécurité |

Les règles évoluent : en cas de doute, la documentation du centre, indiquée dans chaque section, fait foi.

## GRICAD

Suivez [De votre ordinateur au cluster]({{% ref "/documentation/getting-started/laptop-to-cluster" %}}), en adaptant le script à l'ordonnanceur de votre cluster, et la [documentation du GRICAD sur les conteneurs](https://gricad-doc.univ-grenoble-alpes.fr/hpc/softenv/container/). L'image LAMMPS pour GPU est [construite pour Kraken]({{% ref "/codes/scientific-computing/lammps" %}}).

## TGCC

L’exécution des conteneurs DIAMOND au TGCC est légèrement différente, car le lanceur de conteneurs **`pcocc-rs`** remplace Apptainer. L’utilisateur doit d’abord télécharger le conteneur `<image>.sif` depuis le site web de DIAMOND, puis le copier sur le cluster avec `rsync`.

Ensuite, comme indiqué dans la documentation officielle, il faut d’abord importer le conteneur avec :

```bash
pcocc-rs image import sif:<image>.sif <image>
```

Il est ensuite possible d’exécuter les conteneurs avec :

- `pcocc-rs run --no-ep <image> <command>` équivalent à `apptainer exec <image>.sif <command>`

- `pcocc-rs run <image> <args>` équivalent à `apptainer run <image>.sif <args>`

Pour lancer les conteneurs MPI du projet DIAMOND, vous pouvez utiliser la commande dédiée `ccc_mprun -C` avec deux modules spécifiques : `openmpi-4.1.4` et `guix`.

Voici un exemple de script minimal pouvant être soumis avec `ccc_msub` :

```bash {frame="none"}
#!/usr/bin/env bash
#MSUB -r test_containers           # Job name
#MSUB -n 2                         # Number of tasks to use
#MSUB -T 3600                      # Elapsed time limit in seconds of the job
#MSUB -q milan                     # Partition name
#MSUB -m work,scratch              # To access storage

module load mpi/openmpi/4.1.4
module load pcocc-module/guix

ccc_mprun -C <image> -E '--ctr-module openmpi-4.1.4,guix' -- <command>
```

Référence : [documentation du TGCC sur la virtualisation](https://www-hpc.cea.fr/tgcc-public/en/html/toc/fulldoc/Virtualization.html?highlight=singularity).

## IDRIS : Jean Zay {#idris-jean-zay}

Une image doit se trouver dans un espace autorisé pour fonctionner sur les nœuds de calcul. Depuis votre répertoire `$WORK` ou `$SCRATCH` :

```bash
module load singularity
idr_cont_mgr cp lammps.sif   # contrôle l'image, puis la copie dans $SINGULARITY_ALLOWED_DIR
idr_cont_mgr ls              # liste les images autorisées (20 au maximum)
```

Soumettez ensuite un calcul, par exemple avec :

```bash
#!/bin/bash
#SBATCH --job-name=tensile
#SBATCH --ntasks=40
#SBATCH --ntasks-per-node=40
#SBATCH --hint=nomultithread
#SBATCH --time=00:10:00
#SBATCH --output=%x-%j.out

module purge
module load singularity
srun --mpi=pmix_v3 singularity exec $SINGULARITY_ALLOWED_DIR/lammps.sif lmp_mpi -in tensile.in
```

L'IDRIS recommande `--mpi=pmix_v2` ou `--mpi=pmix_v3`, selon la bibliothèque MPI de l'image. Les images DIAMOND contiennent Open MPI 4.1, avec PMIx 3 : commencez par `pmix_v3`.

Référence : [documentation de l'IDRIS sur les conteneurs](http://www.idris.fr/docs/jean-zay/environnement/conteneurs).

## CINES : Adastra {#cines-adastra}

Soumettez l'image depuis un nœud de connexion. Elle est analysée, puis placée dans un répertoire partagé si aucune vulnérabilité critique n'est trouvée ; dans le cas contraire, un courriel vous indique les composants concernés :

```bash
container_submit.py lammps.sif -P <projet>
```

Singularity n'est disponible que sur les nœuds de calcul ; utilisez-le donc depuis un job :

```bash
singularity exec -B /lus /opt/software/containers/images/users/<projet>/lammps.sif <commande>
```

Référence : [documentation du CINES sur les conteneurs](https://dci.dci-gitlab.cines.fr/webextranet/software_stack/containers/index.html).

## Votre centre n'y figure pas ?

[Dites-nous lequel vous utilisez]({{% ref "/contact" %}}) : nous vous aiderons pour le premier calcul et compléterons cette page avec ce que nous aurons appris.
