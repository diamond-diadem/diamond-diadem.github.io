---
title: De votre ordinateur au cluster
weight: 2
description: "Passez un calcul en conteneur de votre ordinateur à un cluster HPC : copie de l'image, script de soumission, choix du nombre de cœurs et contrôle."
---

Un calcul qui fonctionne en conteneur sur votre ordinateur peut tourner sur un cluster avec la même image et les mêmes fichiers d'entrée. Seule la commande de lancement change. Cette page prend pour exemple l'[essai de traction du premier tutoriel]({{% ref "/documentation/getting-started/first-calculation" %}}).

## 1. Vérifier ce que propose le cluster

Une fois connecté, cherchez Apptainer, ou Singularity, son ancien nom. Les commandes de cette page fonctionnent avec les deux :

```bash
apptainer --version || singularity --version
module avail 2>&1 | grep -iE "apptainer|singularity"
```

Certains centres demandent une étape supplémentaire avant d'autoriser une image : voir [Centres de calcul]({{% ref "/documentation/getting-started/computing-centers" %}}).

## 2. Copier l'image et les fichiers d'entrée

Une image pèse de quelques centaines de mégaoctets à environ 1 Go. Placez-la dans un espace de travail ou temporaire plutôt que dans votre répertoire personnel, dont le quota est souvent réduit :

```bash
rsync -avP lammps.sif tensile.in <login>@<cluster>:<répertoire-de-travail>/
```

Si le cluster a accès à Internet, vous pouvez y lancer directement `apptainer pull`. Déplacez d'abord son cache hors de votre répertoire personnel :

```bash
export APPTAINER_CACHEDIR=<répertoire-de-travail>/.apptainer-cache
```

## 3. Soumettre un calcul sur un nœud

Commencez par le `mpirun` du conteneur. Il ne dépend pas de la bibliothèque MPI du cluster : c'est le premier test le plus sûr. Enregistrez ce script sous le nom `job.sh` et adaptez-le à votre cluster :

```bash
#!/bin/bash
#SBATCH --job-name=tensile
#SBATCH --nodes=1
#SBATCH --ntasks=16
#SBATCH --time=00:10:00
#SBATCH --output=%x-%j.out

export OMP_NUM_THREADS=1
apptainer exec lammps.sif mpirun -np $SLURM_NTASKS lmp_mpi -in tensile.in
```

```bash
sbatch job.sh
squeue -u $USER
```

## 4. Choisir le nombre de cœurs

Davantage de cœurs ne donnent pas toujours un résultat plus rapide. Lancez une version courte de votre calcul sur 1, 2, 4, 8… cœurs et calculez l'efficacité : le temps sur un cœur, divisé par le temps sur *N* cœurs, divisé par *N*.

Voici l'essai de traction, mesuré sur 400 pas avec un ordinateur portable à quatre cœurs (AMD Ryzen 5 3500U) :

| Cœurs | Temps (s) | Accélération | Efficacité |
|---:|---:|---:|---:|
| 1 | 2,00 | 1,0 | 100 % |
| 2 | 1,01 | 2,0 | 99 % |
| 4 | 0,76 | 2,6 | 65 % |

Une règle courante consiste à ne plus ajouter de cœurs quand l'efficacité passe sous 70 % environ. Avec 2 048 atomes seulement, ce cas n'y gagne plus au-delà de quelques cœurs ; un cristal plus grand en utiliserait bien davantage.

## 5. Dépasser un nœud

Pour utiliser plusieurs nœuds, laissez l'ordonnanceur lancer les processus, chacun dans son conteneur :

```bash
srun apptainer exec lammps.sif lmp_mpi -in tensile.in
```

Vérifiez ensuite que les processus travaillent ensemble. Dans la sortie de LAMMPS, regardez la grille de processeurs :

- `2 by 4 by 4 MPI processor grid` : les 32 processus se partagent le travail.
- `1 by 1 by 1 MPI processor grid`, répété 32 fois : vous lancez 32 copies séparées. Voir [Résoudre un problème]({{% ref "/documentation/getting-started/troubleshooting" %}}#the-same-calculation-runs-several-times).

Le fonctionnement des deux modes et leurs réglages sont expliqués dans [Utilisation des conteneurs sur les clusters HPC]({{% ref "/documentation/apptainer/apptainer-hpc" %}}).

## Et ensuite ?

- [Les instructions pour votre centre de calcul]({{% ref "/documentation/getting-started/computing-centers" %}})
- [Utiliser un GPU]({{% ref "/documentation/apptainer/apptainer-gpu" %}})
- [Confier à un workflow la soumission et le suivi des calculs]({{% ref "/workflows" %}})
