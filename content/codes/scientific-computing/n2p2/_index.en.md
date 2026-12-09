---
title: n2p2
description: "N2P2 is a machine learning software for generating neural network interatomic potentials (MLIPs), available as an Apptainer container on DIAMOND."
tagline: "Neural network interatomic potentials"
scale: atomic
website: "https://github.com/CompPhysVienna/n2p2"
---

## Retrieve the container image

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull n2p2.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/n2p2.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/n2p2
```
{{< /tab >}}
{{< /tabs >}}

**n2p2** is a software package designed to generate and utilize neural network-based energy potentials for atomistic and molecular modeling. It enables the training of models on data derived from ab initio calculations, such as those from Density Functional Theory (DFT), to accurately predict the energetic and structural properties of atomic systems. The package supports standard data formats, incorporates advanced optimization techniques, and is compatible with high-performance molecular simulations through interfaces with tools like LAMMPS. n2p2 is particularly suitable for research in computational chemistry, materials science, and solid-state physics.

## Tutorial

{{< link-card title="Learn to use this container image" href="/codes/scientific-computing/n2p2/usage" icon="tabler-icons/outline/package" class="mb-0" >}}

## n2p2 documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://github.com/CompPhysVienna/n2p2" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://compphysvienna.github.io/n2p2/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Download input files" href="/downloads/n2p2-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
