---
title: MOOSE
linkTitle: MOOSE
description: "MOOSE is an object-oriented C++ finite element framework for tightly coupled multiphysics solvers, available as a container on the DIAMOND platform."
tagline: "Multiphysics finite element framework"
scale: macroscopic
website: "https://mooseframework.inl.gov/"
---

Below are the commands to download the container images. If you don't know how to use the container once downloaded, refer to the [How to interact with an Apptainer image?]({{% ref "/documentation/apptainer/apptainer-image" %}}) page.

Two container images are available:

- **moose-dev**: contains the whole C++ code, meant to be used in interactive mode,
- **moose**: contains only the compiled binaries.

All Dockerfiles and built Docker images are available in [this repository](https://github.com/idaholab/moose-containers).

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
For building the moose-dev image (change the version number accordingly):

```bash
apptainer build moose-dev.sif docker://idaholab/moose-dev:latest
```

For building the moose image (latest available version):

```bash
apptainer build moose.sif docker://idaholab/moose:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
moose-dev Docker image:

```bash
docker pull idaholab/moose-dev:latest
```

moose Docker image:

```bash
docker pull idaholab/moose:latest
```
{{< /tab >}}
{{< /tabs >}}

**MOOSE** (Multiphysics Object Oriented Simulation Environment) is an **object-oriented C++ finite element framework** for the development of tightly coupled multiphysics solvers, from Idaho National Laboratory. MOOSE is designed to run on multiple CPUs and to be massively parallel.

## Tutorial

{{< link-card title="Content to be added" href="#bottom" icon="tabler-icons/outline/package" disabled="true" class="mb-0" >}}

## MOOSE documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://mooseframework.inl.gov/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official tutorials" href="https://mooseframework.inl.gov/getting_started/examples_and_tutorials/index.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< link-card title="Official GitHub repository" href="https://github.com/idaholab/moose" target="_blank" icon="tabler-icons/outline/brand-github" class="mb-0" >}}
{{< link-card title="Official images repository" href="https://github.com/idaholab/moose-containers" target="_blank" icon="tabler-icons/outline/brand-docker" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Content to be added" description="<i>Download input files</i>" href="#bottom" icon="tabler-icons/outline/file-export" disabled="true" class="mb-0" >}}
