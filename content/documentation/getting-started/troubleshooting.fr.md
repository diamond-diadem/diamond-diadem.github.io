---
title: Résoudre un problème
weight: 5
description: "Solutions aux erreurs courantes avec les conteneurs DIAMOND : fichiers introuvables, processus MPI, affichage, quota, GPU et version d'Apptainer."
---

Cherchez le message affiché à l'écran. S'il n'est pas ici, [écrivez-nous]({{% ref "/contact" %}}) en indiquant la commande, le message complet et la sortie de `apptainer inspect <image>.sif`.

## Le conteneur ne trouve pas mon fichier

Par défaut, le conteneur voit votre répertoire personnel et le répertoire depuis lequel vous le lancez, mais pas toujours les autres disques, comme un espace temporaire. Partagez le répertoire manquant avec `--bind` :

```bash
apptainer exec --bind /scratch/mon-projet <image>.sif <commande>
```

Avec `--contain` ou `--containall`, partagez aussi le répertoire courant : voir les [options d'isolation]({{% ref "/documentation/apptainer/apptainer-isolation-flags" %}}).

## `executable file not found in $PATH`

La commande porte un autre nom dans cette image. LAMMPS, par exemple, s'appelle `lmp_mpi` et non `lmp`. Affichez l'aide de l'image, qui donne sa commande principale :

```bash
apptainer run-help <image>.sif
```

## `Read-only file system`

Une image n'est pas modifiable : c'est ce qui la rend reproductible. Écrivez vos fichiers dans le répertoire courant, ou dans un répertoire partagé avec `--bind`, plutôt que dans un répertoire système comme `/usr` ou `/opt`.

## `There are not enough slots available in the system`

Vous avez demandé à `mpirun` plus de processus qu'il n'y a de cœurs physiques. Réduisez le nombre qui suit `-np` ; `lscpu` indique combien de cœurs vous avez.

## Le même calcul s'exécute plusieurs fois {#the-same-calculation-runs-several-times}

Chaque résultat apparaît autant de fois qu'il y a de processus : ils ont démarré, mais ne communiquent pas entre eux. Le lanceur du cluster et la bibliothèque MPI de l'image n'utilisent pas le même protocole. Listez ce que votre ordonnanceur accepte, puis essayez les options PMIx et PMI-2 :

```bash
srun --mpi=list
srun --mpi=pmix apptainer exec <image>.sif <commande>
srun --mpi=pmi2 apptainer exec <image>.sif <commande>
```

Si aucune ne convient, utilisez le `mpirun` du conteneur, [sur un seul nœud]({{% ref "/documentation/apptainer/apptainer-hpc" %}}#embedded_mode).

## Aucune fenêtre ne s'ouvre, ou Qt liste ses `platform plugins`

Le conteneur n'a pas accès à votre écran. Sur une machine distante, connectez-vous avec `ssh -X`. Suivez ensuite la réponse qui correspond à votre cas :

- [sur la frontale d'un cluster]({{% ref "/faqs" %}}#visualisation-on-hpc-frontends) ;
- [sur votre ordinateur, sans droits administrateur]({{% ref "/faqs" %}}#visualisation-without-superuser-rights).

## `No space left on device` ou `Disk quota exceeded`

Apptainer garde une copie des images téléchargées dans `~/.apptainer/cache`. Regardez la place qu'il occupe, videz-le et déplacez-le sur un disque plus grand :

```bash
apptainer cache list
apptainer cache clean
export APPTAINER_CACHEDIR=<grand-disque>/.apptainer-cache
```

## L'image ne se télécharge pas, ou ne s'ouvre pas

Vérifiez votre version avec `apptainer --version`. Nos images sont construites avec Apptainer 1.4, et les versions 1.2 et antérieures peuvent les refuser. [Installez une version récente]({{% ref "/documentation/apptainer/install-apptainer" %}}), sans droits administrateur au besoin.

## Le GPU n'est pas utilisé

Ajoutez `--nv` (NVIDIA) ou `--rocm` (AMD), et vérifiez que l'image est construite pour GPU : voir [Utiliser un GPU]({{% ref "/documentation/apptainer/apptainer-gpu" %}}).

## Le calcul est plus lent que prévu

Des processus et des threads se disputent peut-être les mêmes cœurs. Fixez le nombre de threads, puis comparez :

```bash
apptainer exec --env OMP_NUM_THREADS=1 <image>.sif mpirun -np <cœurs> <commande>
```

Le conteneur lui-même est rarement en cause : dans [nos mesures]({{% ref "/documentation/apptainer/container-num-cost" %}}), il n'ajoute aucun coût.
