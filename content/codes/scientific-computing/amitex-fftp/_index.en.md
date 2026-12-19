---
title: AMITEX_FFTP
linkTitle: AMITEX_FFTP
description: "AMITEX-FFTP is an FFT-based computational mechanics code for multi-scale simulation of mechanical behavior in heterogeneous materials on DIAMOND."
tagline: "FFT-based mechanics of heterogeneous materials"
scale: microstructure
website: "https://amitexfftp.github.io/AMITEX/index.html"
---

Below is the command to download the container image. If you don't know how to use the container once downloaded, refer to the [Usage]({{% ref "/codes/scientific-computing/amitex-fftp/usage" %}}) page.

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull amitex_fftp.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/amitex_fftp.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/amitex_fftp
docker tag gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/amitex_fftp amitex_fftp
```

The second command is not needed to download the image. It gives it the short name `amitex_fftp`, which the [Usage]({{% ref "/codes/scientific-computing/amitex-fftp/usage" %}}) tutorial relies on.
{{< /tab >}}
{{< /tabs >}}

**AMITEX_FFTP** is a **distributed** solver based on **FFTs** for **non-linear** mechanical simulations on **heterogeneous unit-cells** (described by regular 3D images). **AMITEX_FFTP** can be run either on individual PC, local clusters or on large **High Performance Computing** platforms to perform large scale simulations.

The code combines **massively parallel implementation** with a **versatile user interface** :

- various complex geometries,
- various loadings conditions,
- various behavior laws (user defined),
- small strain and finite strain simulations,
- possibility to finely tune the outputs.

### Main content of the image

- **amitex_fftp v8.17.14** : `/bin/amitex_fftp`
```
     ├── openmpi
     └── fftw
```

- **LICENCE_AMITEX.pdf** : `/share/doc/amitex_fftp-8.17.14/LICENCE_AMITEX.pdf`
- **gnuplot** : `/bin/gnuplot`
- **mfront** : `/bin/mfront`
```
     ├── gcc
     ├── g++
     └── gfortran
```

## AMITEX_FFTP documentation

{{< card-grid >}}
{{< link-card title="Official website" href="https://amitexfftp.github.io/AMITEX/index.html" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Official documentation" href="https://amitexfftp.github.io/AMITEX/user_guide/map-site-user.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Examples

{{< link-card title="Download input files" href="/downloads/amitex-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
