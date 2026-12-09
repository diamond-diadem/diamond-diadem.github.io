---
title: Neper
linkTitle: Neper
weight: 7
description: "Neper is a polycrystal generation and meshing software for materials mechanics simulations, available as an Apptainer container on DIAMOND."
tagline: "Polycrystal generation and meshing"
scale: microstructure
website: "https://neper.info/"
---

### Retrieve the container image

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull neper.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/neper.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/neper
```
{{< /tab >}}
{{< /tabs >}}

Neper is an advanced software designed for the modeling and simulation of polycrystalline materials. It facilitates the generation, manipulation, and analysis of polycrystalline microstructures in 2D and 3D, supporting various types of grain structures and orientations. Neper's capabilities include the generation of synthetic microstructures using Voronoi tessellations, the import and meshing of experimental data, and the visualization and analysis of the resulting grain maps. It is extensively used in materials science for studying the mechanical and physical properties of polycrystals, offering features like grain boundary generation, texture analysis, and finite element meshing. Neper is known for its robust algorithms and efficiency in handling large-scale simulations, making it a valuable tool for researchers and engineers in the field of material science.

## Tutorial

{{< link-card title="Learn to use this container image" href="/codes/scientific-computing/neper/usage" icon="tabler-icons/outline/package" class="mb-0" >}}

## Neper documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://neper.info/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://neper.info/doc/index.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}
