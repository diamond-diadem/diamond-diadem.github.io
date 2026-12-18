---
title: MOOSE
linkTitle: MOOSE
description: "MOOSE est un framework C++ orienté objet d'éléments finis pour développer des solveurs multiphysiques couplés, disponible en conteneur sur DIAMOND."
tagline: "Framework multiphysique par éléments finis"
scale: macroscopic
website: "https://mooseframework.inl.gov/"
---

Voici les commandes pour télécharger les images des conteneurs. Si vous ne savez pas comment utiliser le conteneur une fois téléchargé, consultez la page [Comment interagir avec une image Apptainer ?]({{% ref "/documentation/apptainer/apptainer-image" %}}).

Deux images de conteneur sont disponibles :

- **moose-dev** : contient l'ensemble du code C++, destinée à une utilisation en mode interactif,
- **moose** : contient uniquement les binaires compilés.

Tous les Dockerfiles et les images Docker construites sont disponibles dans [ce dépôt](https://github.com/idaholab/moose-containers).

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
Pour construire l'image moose-dev (adaptez le numéro de version) :

```bash
apptainer build moose-dev.sif docker://idaholab/moose-dev:latest
```

Pour construire l'image moose (dernière version disponible) :

```bash
apptainer build moose.sif docker://idaholab/moose:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
Image Docker moose-dev :

```bash
docker pull idaholab/moose-dev:latest
```

Image Docker moose :

```bash
docker pull idaholab/moose:latest
```
{{< /tab >}}
{{< /tabs >}}

**MOOSE** (*Multiphysics Object Oriented Simulation Environment*) est un **framework C++ orienté objet d'éléments finis** pour le développement de solveurs multiphysiques fortement couplés, issu de l'Idaho National Laboratory. MOOSE est conçu pour s'exécuter sur plusieurs CPU et pour être massivement parallèle.

## Tutoriel

{{< link-card title="Contenu à venir" href="#bottom" icon="tabler-icons/outline/package" disabled="true" class="mb-0" >}}

## Documentation MOOSE

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://mooseframework.inl.gov/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Tutoriels officiels" href="https://mooseframework.inl.gov/getting_started/examples_and_tutorials/index.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< link-card title="Dépôt GitHub officiel" href="https://github.com/idaholab/moose" target="_blank" icon="tabler-icons/outline/brand-github" class="mb-0" >}}
{{< link-card title="Dépôt officiel des images" href="https://github.com/idaholab/moose-containers" target="_blank" icon="tabler-icons/outline/brand-docker" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Contenu à venir" description="<i>Téléchargez des fichiers d'entrée</i>" href="#bottom" icon="tabler-icons/outline/file-export" disabled="true" class="mb-0" >}}
