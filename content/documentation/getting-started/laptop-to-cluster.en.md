---
title: From your laptop to a cluster
weight: 2
description: "Move a container calculation from your laptop to an HPC cluster: copy the image, write the job script, choose the number of cores and check it."
---

A calculation that works in a container on your laptop can run on a cluster with the same image and the same input files. Only the launch command changes. This page takes the [tensile test of the first tutorial]({{% ref "/documentation/getting-started/first-calculation" %}}) as its example.

## 1. Check what the cluster offers

Once connected, look for Apptainer, or Singularity, its former name. The commands on this page work with both:

```bash
apptainer --version || singularity --version
module avail 2>&1 | grep -iE "apptainer|singularity"
```

Some centers ask for an extra step before an image may run: see [Computing centers]({{% ref "/documentation/getting-started/computing-centers" %}}).

## 2. Copy the image and the inputs

Images weigh from a few hundred megabytes to about 1 GB. Put them in a work or scratch space rather than in your home directory, where quotas are often small:

```bash
rsync -avP lammps.sif tensile.in <login>@<cluster>:<work-directory>/
```

If the cluster has Internet access, you can run `apptainer pull` there instead. Move its cache out of your home directory first:

```bash
export APPTAINER_CACHEDIR=<work-directory>/.apptainer-cache
```

## 3. Submit a job on one node

Start with the `mpirun` of the container. It does not depend on the MPI library of the cluster, so it is the safest first test. Save this script as `job.sh` and adapt it to your cluster:

```bash
#!/bin/bash
#SBATCH --job-name=tensile
#SBATCH --nodes=1
#SBATCH --ntasks=16
#SBATCH --time=00:10:00
#SBATCH --output=%x-%j.out

export OMP_NUM_THREADS=1
apptainer exec lammps.sif mpirun -np $SLURM_NTASKS lmp_mpi -in tensile.in
```

```bash
sbatch job.sh
squeue -u $USER
```

## 4. Choose the number of cores

More cores do not always mean a faster result. Run a short version of your calculation on 1, 2, 4, 8… cores and compute the efficiency: the time on one core, divided by the time on *N* cores, divided by *N*.

Here is the tensile test, measured over 400 steps on a four-core laptop (AMD Ryzen 5 3500U):

| Cores | Time (s) | Speed-up | Efficiency |
|---:|---:|---:|---:|
| 1 | 2.00 | 1.0 | 100% |
| 2 | 1.01 | 2.0 | 99% |
| 4 | 0.76 | 2.6 | 65% |

A common rule is to stop adding cores when efficiency falls below about 70%. With only 2,048 atoms, this case stops being worthwhile after a few cores; a larger crystal would use many more.

## 5. Go beyond one node

To use several nodes, let the scheduler start the processes, each in its own container:

```bash
srun apptainer exec lammps.sif lmp_mpi -in tensile.in
```

Then check that the processes work together. In the LAMMPS output, look at the processor grid:

- `2 by 4 by 4 MPI processor grid`: the 32 processes share the work.
- `1 by 1 by 1 MPI processor grid`, repeated 32 times: you are running 32 separate copies. See [Troubleshooting]({{% ref "/documentation/getting-started/troubleshooting" %}}#the-same-calculation-runs-several-times).

How the two modes work, and how to tune them, is explained in [Using containers on HPC clusters]({{% ref "/documentation/apptainer/apptainer-hpc" %}}).

## What next?

- [Instructions for your computing center]({{% ref "/documentation/getting-started/computing-centers" %}})
- [Use a GPU]({{% ref "/documentation/apptainer/apptainer-gpu" %}})
- [Let a workflow submit and monitor the jobs for you]({{% ref "/workflows" %}})
