---
title: Zeo++
linkTitle: Zeo++
weight: 10
description: "Zeo++ est un logiciel d'analyse de la structure des pores dans les matériaux nanoporeux pour les applications de stockage de gaz, disponible sur DIAMOND."
tagline: "Analyse des pores des matériaux nanoporeux"
scale: atomic
website: "https://www.zeoplusplus.org/"
---

### Récupérez l'image de conteneur

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull zeoplusplus.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/zeoplusplus.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/zeoplusplus
```
{{< /tab >}}
{{< /tabs >}}

Zeo++ est un outil informatique conçu pour l’analyse et la caractérisation des matériaux poreux. Il est particulièrement utilisé en science des matériaux, où il fournit des informations sur les propriétés structurelles de matériaux tels que les zéolithes, les cadres organométalliques (MOFs) et d’autres structures nanoporeuses. Zeo++ calcule diverses propriétés géométriques, y compris les surfaces accessibles, les distributions de tailles de pores et le volume libre au sein du matériau. Le logiciel utilise des algorithmes basés sur la décomposition de Voronoï pour identifier les espaces vides et leur connectivité. Ses résultats aident les chercheurs à optimiser les matériaux pour des applications telles que le stockage de gaz, la séparation et la catalyse. Zeo++ prend en charge les formats de fichiers couramment utilisés dans les simulations moléculaires, tels que CIF et XYZ, garantissant une compatibilité avec d’autres outils de modélisation.

## Tutoriel

{{< link-card title="Apprenez à utiliser cette image de conteneur" href="/codes/scientific-computing/zeo++/usage" icon="tabler-icons/outline/package" class="mb-0" >}}

## Documentation Zeo++

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://www.zeoplusplus.org/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://www.zeoplusplus.org/docs.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Téléchargez des fichiers d'entrée" href="/downloads/zeo++-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
