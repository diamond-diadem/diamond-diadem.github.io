---
title: PtyRAD
linkTitle: PtyRAD
description: "PtyRAD réalise des reconstructions ptychographiques par différentiation automatique avec PyTorch, disponible en conteneur sur DIAMOND."
tagline: "Reconstruction ptychographique"
scale: atomic
website: "https://github.com/chiahao3/ptyrad"
weight: 23
---

### Récupérez l'image de conteneur

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}

```bash
apptainer pull ptyrad.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/ptyrad-cuda.sif:latest
```

{{< /tab >}}
{{< tab "Docker" >}}

```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/ptyrad-cuda
```

{{< /tab >}}
{{< /tabs >}}

PtyRAD effectue une reconstruction ptychographique à l'aide d'un cadre de différentiation automatique (AD) basé sur PyTorch, permettant une mise en œuvre flexible et efficace de l'optimisation par descente de gradient.

PtyRAD intègre diverses fonctionnalités dans la reconstruction, notamment la détection d'objets à états mixtes, la correction de position et la correction de l'inclinaison des objets en fonction de leur position. Il permet également l'interopérabilité avec PtychoShelves (fold_slice) et py4DSTEM. Il fournit en outre un ensemble de fonctions utilitaires destinées à rationaliser le prétraitement des ensembles de données afin de faciliter leur traitement.

PtyRAD prend également en charge le réglage des hyperparamètres et l'exécution sur plusieurs GPU. Parmi les fonctionnalités supplémentaires, on trouve notamment la compilation JIT avec `torch.compile`.

## Tutorial

{{< link-card title="Apprenez à utiliser cette image de conteneur" href="/codes/scientific-computing/ptyrad/usage" icon="tabler-icons/outline/package" class="mb-0" >}}

## Documentation PtyRAD

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://github.com/chiahao3/ptyrad" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://ptyrad.readthedocs.io/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}
