---
title: Using a GPU
weight: 8
description: "Run a DIAMOND container on an NVIDIA or AMD GPU: images available, --nv and --rocm options, checks to make and an example of SLURM job script."
---

Some codes run much faster on a GPU. The container brings the code; the driver comes from the machine. One option connects the two.

## 1. Choose an image built for GPU

A CPU image does not use the GPU, whatever the options. These images are built for it:

| Code | Image | Typical use |
|---|---|---|
| [GPUMD]({{% ref "/codes/scientific-computing/gpumd" %}}) | `gpumd.sif` | Molecular dynamics with machine-learned potentials |
| [GROMACS]({{% ref "/codes/scientific-computing/gromacs" %}}) | `gromacs-cuda.sif` | Molecular dynamics |
| [LAMMPS]({{% ref "/codes/scientific-computing/lammps" %}}) | `lammps-gpu.sif` | Molecular dynamics; built for Kraken, at GRICAD |
| [PtyRAD]({{% ref "/codes/scientific-computing/ptyrad" %}}) | `ptyrad-cuda.sif` | Ptychographic reconstruction |

## 2. Check that the container sees the GPU

With an NVIDIA GPU:

```bash
nvidia-smi                                  # on the machine
apptainer exec --nv <image>.sif nvidia-smi  # in the container
```

Both commands should show the same table, with the name of your GPU. If the first one fails, the problem is the driver of the machine, not the container.

With an AMD GPU, replace `--nv` with `--rocm`; the code must also support ROCm.

## 3. Run the calculation

Add the same option to your usual command:

```bash
apptainer exec --nv <image>.sif <command>
```

On a cluster, also ask the scheduler for a GPU. Names of partitions and options vary: check the documentation of [your center]({{% ref "/documentation/getting-started/computing-centers" %}}).

```bash
#!/bin/bash
#SBATCH --job-name=gpu-test
#SBATCH --ntasks=1
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=8
#SBATCH --time=00:10:00

apptainer exec --nv <image>.sif <command>
```

While the calculation runs, `nvidia-smi` shows the GPU load. If it stays near zero, the code is running on the CPU.

## What next?

- [Melt indium with GPUMD]({{% ref "/codes/scientific-computing/gpumd/usage" %}})
- [Reconstruct an image with PtyRAD]({{% ref "/codes/scientific-computing/ptyrad/usage" %}})
