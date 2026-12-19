---
title: À propos d'Apptainer
seo:
  description: Apptainer (Singularity) apporte des conteneurs HPC portables pour garantir
    la reproductibilité scientifique et la portabilité des applications.
weight: 2
aliases:
  - /documentation/use/apptainer/
  - /about/apptainer/
---

Apptainer (anciennement Singularity) lance des conteneurs sur votre ordinateur et sur les clusters. Il est gratuit, open source et conçu pour le calcul haute performance : c'est pourquoi DIAMOND distribue ses codes dans ce format.

## Quatre commandes à connaître

| Commande | Ce qu'elle fait |
|---|---|
| `apptainer pull` | Télécharge une image : un simple fichier `.sif` que vous pouvez copier, renommer ou archiver |
| `apptainer exec <image>.sif <commande>` | Exécute une commande dans le conteneur |
| `apptainer shell <image>.sif` | Ouvre un terminal dans le conteneur, pour l'explorer |
| `apptainer inspect <image>.sif` | Affiche le contenu de l'image, dont la version du code |

[Mettez-les en pratique]({{% ref "/documentation/apptainer/apptainer-image" %}}), ou passez directement à [un premier calcul]({{% ref "/documentation/getting-started/first-calculation" %}}).

## Pourquoi Apptainer plutôt que Docker ?

- **Aucun droit administrateur** : les conteneurs s'exécutent sous votre propre compte, comme l'exigent les clusters.
- **Vos fichiers sont là** : votre répertoire personnel et le répertoire courant sont accessibles dans le conteneur sans aucun réglage.
- **Il s'accorde avec les ordonnanceurs** : un conteneur lancé par SLURM ou OAR respecte les cœurs, la mémoire et la durée accordés à votre job.
- **Il s'accorde avec MPI** : le lanceur du cluster peut démarrer un conteneur par processus, [sur plusieurs nœuds]({{% ref "/documentation/apptainer/apptainer-hpc" %}}).

Docker reste un bon choix sur votre propre ordinateur, et la plupart de nos pages de codes donnent aussi ses commandes. [Lire la comparaison complète]({{% ref "/faqs" %}}#why-not-docker).

## Et ensuite ?

- [Installer Apptainer]({{% ref "/documentation/apptainer/install-apptainer" %}})
- [Choisir un code]({{% ref "/codes" %}})
