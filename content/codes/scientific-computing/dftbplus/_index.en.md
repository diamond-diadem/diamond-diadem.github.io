---
title: DFTB+
linkTitle: DFTB+
description: "DFTB+ is a semi-empirical quantum chemistry code based on the Density Functional Tight-Binding method, available as a container on DIAMOND."
tagline: "Density functional tight binding"
scale: electronic
website: "https://www.dftbplus.org/"
---

Below is the command to download the container image. If you don't know how to use the container once downloaded, refer to the [Usage]({{% ref "/codes/scientific-computing/dftbplus/usage" %}}) page.

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull dftbplus.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/dftbplus.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/dftbplus
docker tag gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/dftbplus dftbplus
```

The second command is not needed to download the image. It gives it the short name `dftbplus`, which the [Usage]({{% ref "/codes/scientific-computing/dftbplus/usage" %}}) tutorial relies on.
{{< /tab >}}
{{< /tabs >}}

**DFTB+ (Density Functional Tight Binding Plus)** is an open-source software designed for computational chemistry and materials physics simulations. It is based on the Tight Binding method derived from Density Functional Theory (DFT), providing an efficient balance between accuracy and computational cost for studying electronic systems. DFTB+ is used to model electronic, geometric, and dynamic properties of molecules and materials, including large atomic structures. The software supports calculations in areas such as energy, forces, vibrations, and electronic transitions. DFTB+ is highly extensible and compatible with a wide range of interaction types through its modular framework and comprehensive documentation.

## DFTB+ documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://www.dftbplus.org/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://www.dftbplus.org/documentation.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Download input files" href="/downloads/dftbplus-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
