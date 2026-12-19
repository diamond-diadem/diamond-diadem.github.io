---
title: CP2K
linkTitle: CP2K
description: "CP2K is a quantum chemistry and molecular dynamics software for molecular and periodic systems, available as an Apptainer container on DIAMOND."
tagline: "Quantum chemistry and ab initio molecular dynamics"
scale: electronic
website: "https://www.cp2k.org/"
---

Below is the command to download the container image. If you don't know how to use the container once downloaded, refer to the [Usage]({{% ref "/codes/scientific-computing/cp2k/usage" %}}) page.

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

The second command is not needed to download the image. It gives it the short name `cp2k`, which the [Usage]({{% ref "/codes/scientific-computing/cp2k/usage" %}}) tutorial relies on.
{{< /tab >}}
{{< /tabs >}}

**CP2K** is an open-source scientific software designed for atomistic simulations in the fields of chemistry, physics, and materials science. It is primarily used for molecular dynamics, electronic structure calculations, and other multi-scale methods such as QM/MM (quantum mechanics/molecular mechanics). CP2K is optimized for operation on high-performance parallel systems, making it efficient for large-scale complex simulations.

The software supports various methodologies, including density functional theory (DFT), classical force fields, and semi-empirical approaches. It provides flexibility in modeling through a modular infrastructure that allows the combination of different theoretical approaches and computational techniques. Typical applications include studying electronic properties, modeling chemical reactions, and simulating condensed matter and biological systems.

## CP2K documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://www.cp2k.org/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://manual.cp2k.org/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Download input files" href="/downloads/cp2k-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
