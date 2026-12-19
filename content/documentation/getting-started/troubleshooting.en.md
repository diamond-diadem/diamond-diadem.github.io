---
title: Troubleshooting
weight: 5
description: "Solutions to the usual errors with DIAMOND containers: missing files, MPI processes, graphical display, disk quota, GPU and Apptainer versions."
---

Look for the message you see on screen. If it is not here, [write to us]({{% ref "/contact" %}}) with the command, the full message and the output of `apptainer inspect <image>.sif`.

## The container does not find my file

By default, the container sees your home directory and the directory you launch it from, but not always the other disks, such as a scratch space. Share the missing directory with `--bind`:

```bash
apptainer exec --bind /scratch/my-project <image>.sif <command>
```

With `--contain` or `--containall`, share the current directory too: see [isolation options]({{% ref "/documentation/apptainer/apptainer-isolation-flags" %}}).

## `executable file not found in $PATH`

The command has another name in this image. For example, LAMMPS is `lmp_mpi`, not `lmp`. Display the help message of the image, which names its main command:

```bash
apptainer run-help <image>.sif
```

## `Read-only file system`

An image cannot be changed, which is what makes it reproducible. Write your files in the current directory, or in one shared with `--bind`, rather than in a system directory such as `/usr` or `/opt`.

## `There are not enough slots available in the system`

You asked `mpirun` for more processes than there are physical cores. Lower the number after `-np`; `lscpu` shows how many cores you have.

## The same calculation runs several times {#the-same-calculation-runs-several-times}

Each result appears as many times as there are processes: they were started, but cannot talk to each other. The launcher of the cluster and the MPI library of the image do not use the same protocol. List what your scheduler supports, then try the PMIx and PMI-2 options:

```bash
srun --mpi=list
srun --mpi=pmix apptainer exec <image>.sif <command>
srun --mpi=pmi2 apptainer exec <image>.sif <command>
```

If none works, use the `mpirun` of the container, [on a single node]({{% ref "/documentation/apptainer/apptainer-hpc" %}}#embedded_mode).

## No window opens, or Qt lists its `platform plugins`

The container cannot reach your screen. On a remote machine, connect with `ssh -X`. Then follow the answer for your case:

- [on a cluster front-end]({{% ref "/faqs" %}}#visualisation-on-hpc-frontends);
- [on your own computer, without administrator rights]({{% ref "/faqs" %}}#visualisation-without-superuser-rights).

## `No space left on device` or `Disk quota exceeded`

Apptainer keeps a copy of downloaded images in `~/.apptainer/cache`. See how much it uses, empty it, and move it to a larger disk:

```bash
apptainer cache list
apptainer cache clean
export APPTAINER_CACHEDIR=<large-disk>/.apptainer-cache
```

## The image does not download, or does not open

Check your version with `apptainer --version`. Our images are built with Apptainer 1.4, and versions 1.2 and older may refuse them. [Install a recent version]({{% ref "/documentation/apptainer/install-apptainer" %}}), without administrator rights if need be.

## The GPU is not used

Add `--nv` (NVIDIA) or `--rocm` (AMD), and check that the image is built for GPU: see [Using a GPU]({{% ref "/documentation/apptainer/apptainer-gpu" %}}).

## The calculation is slower than expected

Processes and threads may be competing for the same cores. Set the number of threads, then compare:

```bash
apptainer exec --env OMP_NUM_THREADS=1 <image>.sif mpirun -np <cores> <command>
```

The container itself is rarely the cause: in [our measurements]({{% ref "/documentation/apptainer/container-num-cost" %}}), it costs nothing.
