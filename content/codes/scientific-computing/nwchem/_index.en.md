---
title: NWChem
linkTitle: NWChem
description: "NWChem is a high-performance computational quantum chemistry suite for molecular and electronic property calculations, available as a container on DIAMOND."
tagline: "Computational quantum chemistry"
scale: electronic
website: "https://www.nwchem-sw.org/"
---

Below is the command to download the container image. If you don't know how to use the container once downloaded, refer to the [Usage]({{% ref "/codes/scientific-computing/nwchem/usage" %}}) page.

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull nwchem.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/nwchem.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/nwchem
```
{{< /tab >}}
{{< /tabs >}}

**NWChem** is a computational chemistry software designed to perform calculations on chemical systems ranging from small molecules to solid-state materials and macromolecules. This open-source program provides a comprehensive suite of computational methods, including quantum mechanics (ab initio, DFT), molecular dynamics, and multi-scale simulations. NWChem is optimized for parallel and scalable computing architectures, enabling efficient handling of complex problems. It is primarily used for modeling structures, analyzing chemical interactions, and predicting electronic, spectroscopic, and thermodynamic properties.

## NWChem documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://nwchemgit.github.io/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://github.com/nwchemgit/nwchem/wiki" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Download input files" href="/downloads/nwchem-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
