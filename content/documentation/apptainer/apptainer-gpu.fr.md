---
title: Utiliser un GPU
weight: 8
description: "Lancez un conteneur DIAMOND sur un GPU NVIDIA ou AMD : images disponibles, options --nv et --rocm, vérifications et exemple de script SLURM."
---

Certains codes sont bien plus rapides sur GPU. Le conteneur apporte le code ; le pilote vient de la machine. Une option relie les deux.

## 1. Choisir une image construite pour GPU

Une image pour CPU n'utilise pas le GPU, quelles que soient les options. Les images suivantes sont construites pour cela :

| Code | Image | Usage type |
|---|---|---|
| [GPUMD]({{% ref "/codes/scientific-computing/gpumd" %}}) | `gpumd.sif` | Dynamique moléculaire avec potentiels appris |
| [GROMACS]({{% ref "/codes/scientific-computing/gromacs" %}}) | `gromacs-cuda.sif` | Dynamique moléculaire |
| [LAMMPS]({{% ref "/codes/scientific-computing/lammps" %}}) | `lammps-gpu.sif` | Dynamique moléculaire ; construite pour Kraken, au GRICAD |
| [PtyRAD]({{% ref "/codes/scientific-computing/ptyrad" %}}) | `ptyrad-cuda.sif` | Reconstruction ptychographique |

## 2. Vérifier que le conteneur voit le GPU

Avec un GPU NVIDIA :

```bash
nvidia-smi                                  # sur la machine
apptainer exec --nv <image>.sif nvidia-smi  # dans le conteneur
```

Les deux commandes doivent afficher le même tableau, avec le nom de votre GPU. Si la première échoue, le problème vient du pilote de la machine, pas du conteneur.

Avec un GPU AMD, remplacez `--nv` par `--rocm` ; le code doit aussi prendre en charge ROCm.

## 3. Lancer le calcul

Ajoutez la même option à votre commande habituelle :

```bash
apptainer exec --nv <image>.sif <commande>
```

Sur un cluster, demandez aussi un GPU à l'ordonnanceur. Les noms des partitions et des options varient : consultez la documentation de [votre centre]({{% ref "/documentation/getting-started/computing-centers" %}}).

```bash
#!/bin/bash
#SBATCH --job-name=gpu-test
#SBATCH --ntasks=1
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=8
#SBATCH --time=00:10:00

apptainer exec --nv <image>.sif <commande>
```

Pendant le calcul, `nvidia-smi` affiche la charge du GPU. Si elle reste proche de zéro, le code tourne sur le CPU.

## Et ensuite ?

- [Faire fondre de l'indium avec GPUMD]({{% ref "/codes/scientific-computing/gpumd/usage" %}})
- [Reconstruire une image avec PtyRAD]({{% ref "/codes/scientific-computing/ptyrad/usage" %}})
