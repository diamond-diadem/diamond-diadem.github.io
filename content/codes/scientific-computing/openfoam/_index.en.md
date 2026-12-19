---
title: OpenFOAM
linkTitle: OpenFOAM
description: "OpenFOAM is an open-source computational fluid dynamics (CFD) toolbox for simulating fluid flows, available as an Apptainer container on DIAMOND."
tagline: "Computational fluid dynamics"
scale: macroscopic
website: "https://openfoam.org/"
---

Below is the command to download the container image. If you don't know how to use the container once downloaded, refer to the [Usage]({{% ref "/codes/scientific-computing/openfoam/usage" %}}) page.

```bash
apptainer pull openfoam14.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/openfoam14:latest
```

OpenFOAM is an open-source computational fluid dynamics (CFD) software, mainly used to simulate and analyze fluid flows and heat transfer. It can solve complex problems involving turbulence, combustion, multiphase flows and thermal processes.

It supports a wide range of numerical methods and physical models, which allows researchers and engineers to simulate fluid behavior in many fields, from aerospace and automotive engineering to energy and industrial processes.

OpenFOAM is developed and maintained by the OpenFOAM Foundation and distributed as free software under the GNU General Public License (GPL). It is widely used in both academic research and industrial engineering.

## OpenFOAM documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://openfoam.org/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://doc.cfd.direct/openfoam/user-guide-v14/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}
