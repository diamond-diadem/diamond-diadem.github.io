---
title: About Apptainer
seo:
  description: Apptainer (Singularity) containers for high-performance computing, delivering
    portable, reproducible scientific workflows through modern containerization.
weight: 2
aliases:
  - /documentation/use/apptainer/
  - /about/apptainer/
---

Apptainer (formerly Singularity) runs containers on your computer and on clusters. It is free, open source and designed for high-performance computing, which is why DIAMOND distributes its codes in this format.

## Four commands to know

| Command | What it does |
|---|---|
| `apptainer pull` | Downloads an image: an ordinary `.sif` file that you can copy, rename or archive |
| `apptainer exec <image>.sif <command>` | Runs a command in the container |
| `apptainer shell <image>.sif` | Opens a terminal in the container, to explore it |
| `apptainer inspect <image>.sif` | Shows what the image holds, including the version of the code |

[Practice them]({{% ref "/documentation/apptainer/apptainer-image" %}}), or go straight to [a first calculation]({{% ref "/documentation/getting-started/first-calculation" %}}).

## Why Apptainer rather than Docker?

- **No administrator rights**: containers run under your own account, as clusters require.
- **Your files are there**: your home directory and the current directory are available in the container without any setup.
- **It works with schedulers**: a container started by SLURM or OAR respects the cores, memory and time given to your job.
- **It works with MPI**: the launcher of the cluster can start one container per process, [across several nodes]({{% ref "/documentation/apptainer/apptainer-hpc" %}}).

Docker remains a good choice on your own computer, and most of our code pages also give its commands. [Read the full comparison]({{% ref "/faqs" %}}#why-not-docker).

## What next?

- [Install Apptainer]({{% ref "/documentation/apptainer/install-apptainer" %}})
- [Choose a code]({{% ref "/codes" %}})
