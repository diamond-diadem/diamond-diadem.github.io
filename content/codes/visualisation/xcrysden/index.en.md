---
title: XCrySDen
linkTitle: XCrySDen
description: "XCrySDen is a crystal and molecular structure visualization software for electronic structure calculations, available as a container on DIAMOND."
tagline: "Crystal and electronic structure viewer"
scale: electronic
website: "http://www.xcrysden.org/"
---

Below is the command to download the container image. If you don't know how to use the container once downloaded, refer to the [How to interact with an Apptainer image?]({{% ref "/documentation/apptainer/apptainer-image" %}}) page.

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull xcrysden.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/xcrysden.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/xcrysden
```
{{< /tab >}}
{{< /tabs >}}

**XCrySDen** is a graphical software application designed for the visualization of crystal structures, molecular systems, and electronic properties within computational material science. It is widely used in conjunction with density functional theory (DFT) software such as Quantum ESPRESSO, VASP, and Wien2k. XCrySDen supports 3D visualization of crystal lattices, unit cells, and molecular geometries and provides tools for analyzing symmetry properties and k-point paths in reciprocal space. The software is compatible with several file formats, such as CIF, POSCAR, and XSF, ensuring flexibility in working with diverse datasets. Built on Tcl/Tk, XCrySDen is lightweight and platform-independent, running on Linux and macOS systems. Its user-friendly interface and interactive graphics make it an effective tool for researchers in solid-state physics, chemistry, and materials science.

## Tutorial

{{< link-card title="Content to be added" description="<i>Learn to use this container image</i>" href="#bottom" icon="tabler-icons/outline/package" disabled="true" class="mb-0" >}}

## XCrySDen documentation

{{< card-grid >}}
{{< link-card title="Official website" href="http://www.xcrysden.org/" target="_blank" icon="tabler-icons/outline/world-www"  class="mb-0" >}}
{{< link-card title="Official documentation" href="http://www.xcrysden.org/Documentation.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Content to be added" description="<i>Download input files</i>" href="#bottom" icon="tabler-icons/outline/file-export" disabled="true" class="mb-0" >}}
