---
title: Openfoam
linkTitle: Openfoam
weight: 1
description: "OpenFOAM is an open-source computational fluid dynamics (CFD) software for simulating and analyzing fluid flows, available as an Apptainer container on the DIAMOND platform."
tagline: "Simulate and analyse fluid flows"
scale: macroscopic
website: "https://www.openfoam.com/"
---

### Retrieve the container image

```bash
apptainer pull openfoam.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/openfoam.sif:latest
```

OpenFOAM is an open-source computational fluid dynamics (CFD) software primarily used for simulating and analyzing fluid flows and heat transfer. It offers advanced capabilities for solving complex problems involving fluid mechanics, turbulence, combustion, multiphase flows, and thermal processes. OpenFOAM supports a wide range of numerical methods and physical models, allowing researchers and engineers to simulate and analyze fluid behavior in various applications, from aerospace and automotive engineering to energy and industrial processes.

OpenFOAM is developed and maintained by the OpenFOAM Foundation and distributed as free, open-source software under the GNU General Public License (GPL). It is widely used in both academic research and industrial engineering for computational fluid dynamics simulations.

## Tutorial

{{< link-card title="Learn to use this container image" href="/codes/scientific-computing/openfoam/usage" icon="tabler-icons/outline/package" class="mb-0" >}}

## OpenFOAM documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://www.openfoam.com/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://doc.openfoam.com/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Content to be added" description="Download input files" href="#bottom" icon="tabler-icons/outline/file-export" disabled="true" class="mb-0" >}}
