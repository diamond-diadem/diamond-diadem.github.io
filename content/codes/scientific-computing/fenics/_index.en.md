---
title: FEniCS
linkTitle: FEniCS
description: "FEniCS is an open-source finite element library for solving partial differential equations, available as a container on the DIAMOND platform."
tagline: "Finite elements for partial differential equations"
scale: macroscopic
website: "https://fenicsproject.org/"
---

Below is the command to download the container image. If you don't know how to use the container once downloaded, refer to the [Usage]({{% ref "/codes/scientific-computing/fenics/usage" %}}) page.

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull fenics.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/fenics.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/fenics
docker tag gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/fenics fenics
```

The second command is not needed to download the image. It gives it the short name `fenics`, which the [Usage]({{% ref "/codes/scientific-computing/fenics/usage" %}}) tutorial relies on.
{{< /tab >}}
{{< /tabs >}}

**FEniCS** is an open-source software platform designed for the numerical solution of partial differential equations (PDEs) using finite element methods. It provides a comprehensive environment for defining, discretizing, and solving complex problems in applied mathematics, physics, and engineering. FEniCS adopts an automated approach that allows users to specify high-level mathematical equations while leveraging efficient, optimized computations. The software comprises several integrated modules, including **DOLFIN**, a library for computation and mesh handling, and **UFL**, a language for defining weak forms. It is primarily written in C++ with user-friendly Python interfaces and supports parallel computing environments.

## FEniCS documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://fenicsproject.org/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://fenicsproject.org/documentation/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Download input files" href="/downloads/fenics-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
