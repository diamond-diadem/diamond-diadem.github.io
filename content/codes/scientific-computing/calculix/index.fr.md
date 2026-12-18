---
title: CalculiX
linkTitle: CalculiX
description: "CalculiX est un logiciel d'éléments finis conçu pour résoudre des problèmes de champs (mécanique, thermique), disponible en conteneur sur DIAMOND."
tagline: "Analyse structurelle par éléments finis"
scale: macroscopic
website: "https://www.calculix.de/"
---

Voici les commandes pour télécharger les images des conteneurs. Si vous ne savez pas comment utiliser le conteneur une fois téléchargé, consultez la page [Comment interagir avec une image Apptainer ?]({{% ref "/documentation/apptainer/apptainer-image" %}}).

CalculiX a deux composants indépendants : CrunchiX et GraphiX.

## CrunchiX

{{< tabs "calculix-crunchix" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull calculix-crunchix.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/calculix-crunchix.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/calculix-crunchix
```
{{< /tab >}}
{{< /tabs >}}

## GraphiX

{{< tabs "calculix-graphix" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull calculix-graphix.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/calculix-graphix.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/calculix-graphix
```
{{< /tab >}}
{{< /tabs >}}

**CalculiX** est un **logiciel conçu pour résoudre des problèmes de champs**. Il permet de créer, de calculer et de traiter des modèles par éléments finis (FEM). Le pré- et post-processeur est un outil 3D interactif (GraphiX) utilisant l'API OpenGL. Le solveur (CrunchiX) est capable d'effectuer des calculs linéaires et non linéaires. Des solutions statiques, dynamiques et thermiques sont disponibles. Les deux programmes peuvent être utilisés indépendamment l’un de l’autre. Le solveur utilisant le format d’entrée Abaqus, il est également possible d’utiliser des pré-processeurs commerciaux. De son côté, le pré-processeur est capable de générer des données de maillage pour NASTRAN, Abaqus, ANSYS, Code-Aster ainsi que pour les codes CFD libres Dolfyn, DUNS, ISAAC et OpenFOAM. Un lecteur de fichiers STEP simple est inclus. De plus, des interfaces CAO externes sont disponibles.

## Tutoriel

{{< link-card title="Contenu à venir" href="#bottom" icon="tabler-icons/outline/package" disabled="true" class="mb-0" >}}

## Documentation CalculiX

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://www.calculix.de/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://www.calculix.de/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Contenu à venir" description="<i>Téléchargez des fichiers d'entrée</i>" href="#bottom" icon="tabler-icons/outline/file-export" disabled="true" class="mb-0" >}}
