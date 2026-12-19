---
title: About Containers
seo:
  description: Scientific containers powering DIAMOND with portable HPC environments,
    reproducible simulations, and Apptainer-based workflows.
weight: 1
lead: "One file that holds a scientific code and everything it needs, ready to run on your laptop as on a supercomputer."
aliases:
  - /documentation/use/containers/
  - /about/containers/
---

## What it changes for you

| Without a container | With a container |
|---|---|
| Find the right compiler, MPI and mathematical libraries, then build the code | Download one file |
| Start again on every new machine | Copy the file |
| A system update can change or break the code | The file never changes |
| "Which version did I use?" | The version is written in the file |

In practice, this command runs a parallel LAMMPS simulation on a machine where LAMMPS was never installed:

```bash
apptainer exec lammps.sif mpirun -np 4 lmp_mpi -in tensile.in
```

[Try it: your first calculation takes 15 minutes]({{% ref "/documentation/getting-started/first-calculation" %}}).

## How it works

A container image holds the code, its libraries and its settings. Unlike a virtual machine, it does not include a whole operating system: programs talk directly to the kernel of your machine. The image is therefore lighter, and the code as fast: in [our measurements]({{% ref "/documentation/apptainer/container-num-cost" %}}), LAMMPS takes the same time with and without a container.

Two limits are worth knowing:

- An image is built for one type of processor: ours target 64-bit Intel and AMD processors (x86-64).
- Containers need Linux. On Windows, [WSL2 provides it]({{% ref "/documentation/apptainer/apptainer-windows" %}}).

## Where you can use one

{{< figure src="images/cluster-map/cluster-map-light-en.png" alt="Map of container and Guix availability in French computing centers" dark="images/cluster-map/cluster-map-dark-en.png" >}}

Almost half of the French mesocenters and national centers offer a container system as a standard command; the others provide one through `module load`. Guix, which we also use, is available in fewer than 30% of them. [MESONET](https://www.mesonet.fr/), which pools computing resources across the country, has deployed containers on its prototyping cluster.

[See the instructions for your computing center]({{% ref "/documentation/getting-started/computing-centers" %}}).
