---
title: CP2K
linkTitle: CP2K
description: "CP2K est un logiciel de chimie quantique et de dynamique moléculaire pour les systèmes moléculaires et périodiques, disponible en conteneur sur DIAMOND."
tagline: "Chimie quantique et dynamique moléculaire ab initio"
scale: electronic
website: "https://www.cp2k.org/"
---

Voici la commande pour télécharger l'image du conteneur. Si vous ne savez pas comment utiliser le conteneur une fois téléchargé, consultez la page [Utilisation]({{% ref "/codes/scientific-computing/cp2k/usage" %}}).

{{< tabs "apptainer_docker" >}}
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

La seconde commande n'est pas nécessaire pour télécharger l'image. Elle lui donne le nom court `cp2k`, dont le tutoriel [Utilisation]({{% ref "/codes/scientific-computing/cp2k/usage" %}}) a besoin.
{{< /tab >}}
{{< /tabs >}}

**CP2K** est un logiciel open source de calcul scientifique conçu pour effectuer des simulations atomistiques dans le domaine de la chimie, de la physique et des matériaux. Il est principalement utilisé pour des calculs de dynamique moléculaire, de structure électronique, et pour d'autres méthodes multi-échelles telles que QM/MM (quantum mechanics/molecular mechanics). CP2K est optimisé pour fonctionner sur des systèmes parallèles de haute performance, ce qui le rend efficace pour des simulations complexes à grande échelle.

Le logiciel prend en charge plusieurs méthodologies, notamment la théorie de la fonctionnelle de la densité (DFT), les champs de force classiques, et les approches semi-empiriques. Il offre une flexibilité dans les types de modélisation grâce à une infrastructure modulaire permettant de combiner différentes approches théoriques et techniques de calcul. Les applications typiques incluent l'étude des propriétés électroniques, la modélisation des réactions chimiques, et la simulation de systèmes condensés et biologiques.

## Documentation CP2K

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://www.cp2k.org/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://manual.cp2k.org/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Téléchargez des fichiers d'entrée" href="/downloads/cp2k-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
