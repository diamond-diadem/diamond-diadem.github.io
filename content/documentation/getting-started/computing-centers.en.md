---
title: Computing centers
weight: 3
description: "How to run DIAMOND containers at GRICAD, TGCC, IDRIS (Jean Zay) and CINES (Adastra): the steps and commands specific to each computing center."
---

The images are the same everywhere; the way to launch them depends on the center. Find yours below. DIAMOND does not give access to computing time: that goes through each center, or through [GENCI](https://www.genci.fr/en) for the national ones.

| Center | Machine | Launcher | Before the first run |
|---|---|---|---|
| [GRICAD](#gricad) | Dahu, Bigfoot, Kraken | `apptainer` | Nothing |
| [TGCC](#tgcc) | Irene | `pcocc-rs` | Import the image |
| [IDRIS](#idris-jean-zay) | Jean Zay | `singularity` | Have the image authorized |
| [CINES](#cines-adastra) | Adastra | `singularity` | Submit the image to a security scan |

Rules change: when in doubt, the center's own documentation, linked in each section, prevails.

## GRICAD

Follow [From your laptop to a cluster]({{% ref "/documentation/getting-started/laptop-to-cluster" %}}), adapting the job script to the scheduler of your cluster, and the [GRICAD documentation on containers](https://gricad-doc.univ-grenoble-alpes.fr/hpc/softenv/container/). The LAMMPS image for GPU is [built for Kraken]({{% ref "/codes/scientific-computing/lammps" %}}).

## TGCC

Running DIAMOND containers at TGCC is a bit different since `pcocc-rs` container launcher replaces Apptainer on the clusters. The user should first download the container `<image>.sif` from the DIAMOND website, and copy it to the cluster with `rsync`

Then, as described in the official documentation you should first import the container with:

```bash
pcocc-rs image import sif:<image>.sif <image>
```

It is then possible to run containers with:

- `pcocc-rs run --no-ep <image> <command>` equivalent to `apptainer exec <image>.sif <command>`

- `pcocc-rs run <image> <args>` equivalent to `apptainer run <image>.sif <args>`

To run MPI containers from the DIAMOND project, you can use the dedicated command `ccc_mprun -C` with two specific modules: `openmpi-4.1.4` and `guix`. Here is an example of a minimal script that can be submitted with `ccc_msub`:

```bash {frame="none"}
#!/usr/bin/env bash
#MSUB -r test_containers           # Job name
#MSUB -n 2                         # Number of tasks to use
#MSUB -T 3600                      # Elapsed time limit in seconds of the job
#MSUB -q milan                     # Partition name
#MSUB -m work,scratch              # To access storage

module load mpi/openmpi/4.1.4
module load pcocc-module/guix

ccc_mprun -C <image> -E '--ctr-module openmpi-4.1.4,guix' -- <command>
```

Reference: [TGCC documentation on virtualization](https://www-hpc.cea.fr/tgcc-public/en/html/toc/fulldoc/Virtualization.html?highlight=singularity).

## IDRIS: Jean Zay {#idris-jean-zay}

Images must be in an authorized space before they can run on the compute nodes. From your `$WORK` or `$SCRATCH` directory:

```bash
module load singularity
idr_cont_mgr cp lammps.sif   # checks the image, then copies it to $SINGULARITY_ALLOWED_DIR
idr_cont_mgr ls              # lists the authorized images (20 at most)
```

Then submit a job with, for example:

```bash
#!/bin/bash
#SBATCH --job-name=tensile
#SBATCH --ntasks=40
#SBATCH --ntasks-per-node=40
#SBATCH --hint=nomultithread
#SBATCH --time=00:10:00
#SBATCH --output=%x-%j.out

module purge
module load singularity
srun --mpi=pmix_v3 singularity exec $SINGULARITY_ALLOWED_DIR/lammps.sif lmp_mpi -in tensile.in
```

IDRIS advises `--mpi=pmix_v2` or `--mpi=pmix_v3`, depending on the MPI library of the image. DIAMOND images hold Open MPI 4.1, with PMIx 3: start with `pmix_v3`.

Reference: [IDRIS documentation on containers](http://www.idris.fr/en/docs/jean-zay/environnement/conteneurs).

## CINES: Adastra {#cines-adastra}

Submit the image from a login node. It is scanned, then placed in a shared directory if no critical vulnerability is found; otherwise, you receive an email naming the components concerned:

```bash
container_submit.py lammps.sif -P <project>
```

Singularity is available on the compute nodes only, so run it from a job:

```bash
singularity exec -B /lus /opt/software/containers/images/users/<project>/lammps.sif <command>
```

Reference: [CINES documentation on containers](https://dci.dci-gitlab.cines.fr/webextranet/software_stack/containers/index.html).

## Your center is not listed?

[Tell us which one you use]({{% ref "/contact" %}}): we will help you with the first run, and add what we learn to this page.
