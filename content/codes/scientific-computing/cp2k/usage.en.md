---
title: How to use CP2K container image
linkTitle: Usage
aliases:
  - /documentation/by-container/cp2k/
description: "Tutorial on using the DIAMOND CP2K container image with Apptainer or Docker: pulling the image and usage example for DFT computations."
---

{{< callout context="note" title="Prerequisites" >}}

- Apptainer (see either [our installation guide]({{% ref "/documentation/apptainer/install-apptainer" %}}) or [the official documentation](https://apptainer.org/docs/user/latest/quick_start.html#installation)) or Docker (see [the official installation guide](https://docs.docker.com/engine/install/))
- The [input files](/downloads/cp2k-tutorial-inputs.tar.gz)

{{< /callout >}}

For more information on Apptainer containers and their use, we provide [a description of Apptainer]({{% ref "/documentation/apptainer/apptainer" %}}), a crash course on [how to use Apptainer]({{% ref "/documentation/apptainer/apptainer-image" %}}), and of course there's also the [official Apptainer's documentation](https://apptainer.org/docs/user/latest/).

{{< callout context="tip" title="Apptainer or Docker?" icon="tabler-icons/outline/help-circle" >}}

Every command on this page is given for both Apptainer and Docker: pick your tool in any of the tabs below and the whole page follows your choice. Docker is fine for trying the image on your own computer, but on clusters you should use Apptainer ([why?]({{% ref "/faqs" %}}#why-not-docker)).

{{< /callout >}}

## Container image

Retrieve the CP2K image:

{{< tabs "cp2k-pull" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull cp2k.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/cp2k.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/cp2k
docker tag gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/cp2k cp2k
```

The second command gives the image the short name `cp2k`, which is used in the rest of this tutorial.
{{< /tab >}}
{{< /tabs >}}

## Input files

To illustrate the various commands, a set of CP2K input files is available in the form of an archive via [this link](/downloads/cp2k-tutorial-inputs.tar.gz).

Those files correspond to a tutorial example from the CP2K [official documentation](https://www.cp2k.org/howto:static_calculation). The archive contains the following files:

- `Si_bulk8.inp`: the main input file,
- `BASIS_SET`: contains parameters for the basis set used for this calculation,
- `GTH_POTENTIALS`: contains pseudopotentials parameters.

In this tutorial, we will assume that the input files contained in this archive are in the current directory. To extract them:

```bash
tar -xzf cp2k-tutorial-inputs.tar.gz
```

## Quickstart

For impatient folks, here is how to launch a parallel CP2K computation on `N` cores using the container image in the case where the current directory contains all necessary CP2K input files:

{{< tabs "cp2k-quickstart" >}}
{{< tab "Apptainer" >}}
The `cp2k.sif` image is assumed to be in the current directory.

```bash
apptainer exec cp2k.sif mpirun -np <N> cp2k.psmp Si_bulk8.inp
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k mpirun -np <N> cp2k.psmp Si_bulk8.inp
```

Here, `-v "$PWD":/work -w /work` makes the current directory available inside the container and runs the computation from there, `-u $(id -u):$(id -g)` ensures output files belong to you rather than to `root`, and `--rm` deletes the container once the computation is over. On systems using SELinux (Fedora, RHEL…), append `:z` to the volume (`-v "$PWD":/work:z`) if you get "Permission denied" errors.
{{< /tab >}}
{{< /tabs >}}

## Detailed usage for the CP2K container

This section explains how to use the CP2K image. For more details about Apptainer commands, please look at [this tutorial]({{% ref "/documentation/apptainer/apptainer-image/#apptainer--crash-course" %}}).

### Introduction

CP2K is a parallelized open-source software suite designed for atomistic simulations in the fields of chemistry, physics, and materials science. It is primarily used for molecular dynamics, electronic structure calculations, and other multi-scale methods such as QM/MM (quantum mechanics/molecular mechanics). The software supports both multi-threading with OpenMP and parallel execution on multiple cores with MPI.

The main executable in the image is the `cp2k.psmp` executable. The following command displays the version of the executable:

{{< tabs "cp2k-license" >}}
{{< tab "Apptainer" >}}
```bash
apptainer exec cp2k.sif cp2k.psmp --version
```

The code license can be accessed from outside the container as follows:

```bash
cp2k_exe=$(apptainer exec cp2k.sif readlink -f /bin/cp2k.psmp)
cp2k_bin=$(apptainer exec cp2k.sif dirname $cp2k_exe)
cp2k_license=$(apptainer exec cp2k.sif find $cp2k_bin/.. -name "LICENSE")
apptainer exec cp2k.sif cat $cp2k_license
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker run --rm --entrypoint "" cp2k cp2k.psmp --version
```

The code license can be accessed from outside the container as follows:

```bash
cp2k_exe=$(docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k readlink -f /bin/cp2k.psmp)
cp2k_bin=$(docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k dirname $cp2k_exe)
cp2k_license=$(docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k find $cp2k_bin/.. -name "LICENSE")
docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k cat $cp2k_license
```
{{< /tab >}}
{{< /tabs >}}

### Description of the example

The input files provided in the current tutorial are extracted from a CP2K [official documentation example](https://www.cp2k.org/howto:static_calculation) titled *How to Calculate Energy and Forces*. The example demonstrates a static self-consistent Kohn-Sham Density Functional Theory (DFT) energy and force calculation for a face-centered cubic bulk silicon system with 8 atoms in a cubic unit cell. The main input file, `Si_bulk8.inp`, defines the system and job parameters, including:
- **GLOBAL**: Project name (`Si_bulk8`), run type (`ENERGY_FORCE`), and print level (`LOW`).
- **FORCE_EVAL**: Uses the QUICKSTEP method for DFT calculations with:
  - **SUBSYS**: Specifies the silicon (`Si`) element, its basis set (`DZVP-GTH-PADE`), pseudopotential (`GTH-PADE-q4`), cell vectors, and atomic coordinates.
  - **DFT**: Configures basis set and pseudopotential files, grid settings (`NGRIDS 4`, `CUTOFF 300`, `REL_CUTOFF 60`), exchange-correlation functional (`PADE`), and SCF parameters (e.g., `SCF_GUESS ATOMIC`, `EPS_SCF 1.0E-7`).
  - **PRINT**: Enables output of atomic forces.

The other input files, `BASIS_SET` and `GTH_POTENTIALS`, contain parameters for the basis sets and pseudopotentials, respectively. Note that these files are also present in the container, in the `/share/cp2k/data` directory. As an example, the following command copies the `BASIS_SET` file embedded in the container image in the current directory:

{{< tabs "cp2k-basisset" >}}
{{< tab "Apptainer" >}}
```bash
apptainer exec cp2k.sif cp /share/cp2k/data/BASIS_SET ./
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k cp /share/cp2k/data/BASIS_SET ./
```
{{< /tab >}}
{{< /tabs >}}

### Running the simulation

The following command runs the CP2K simulation on two cores using MPI library. The output of the simulation is written in the `Si_bulk8.out` file, as specified by the `-o` option. Note that this option appends output of successive runs to the `Si_bulk8.out` output file. This file should therefore be deleted before running a new computation.

{{< tabs "cp2k-run" >}}
{{< tab "Apptainer" >}}
```bash
apptainer exec cp2k.sif mpirun -np 2 cp2k.psmp -o Si_bulk8.out Si_bulk8.inp
```

The command above uses Apptainer "embedded" parallel mode. More information on using Apptainer containers in parallel, including usage on clusters and the difference between embedded and hybrid parallel modes, can be found on [this page]({{% ref "/documentation/apptainer/apptainer-hpc" %}}).
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker run --rm --entrypoint "" -u $(id -u):$(id -g) -v "$PWD":/work -w /work cp2k mpirun -np 2 cp2k.psmp -o Si_bulk8.out Si_bulk8.inp
```

{{< callout context="caution" icon="tabler-icons/outline/alert-triangle" >}}
With Docker, parallel runs are limited to the cores of a single machine. Docker is not integrated with job schedulers such as SLURM or OAR, so it cannot be used for computations on clusters: use Apptainer instead ([why?]({{% ref "/faqs" %}}#why-not-docker)).
{{< /callout >}}
{{< /tab >}}
{{< /tabs >}}

### Reading the results

After the job completes, the following output files are generated:
- `Si_bulk8.out`: Main output file containing energy, forces, and convergence details.
- `Si_bulk8-RESTART.wfn`: Final Kohn-Sham wavefunctions.
- `Si_bulk8-RESTART.wfn.bak-1`: Wavefunctions from the previous SCF step.

The output file (`Si_bulk8.out`) includes:
- **SCF Convergence**: Number of steps, total energy, and energy changes per iteration.
- **Final Energies**: Breakdown of electronic, core, Hartree, exchange-correlation, and total energy.
- **Atomic Forces**: Forces on each atom (should sum to near-zero for a relaxed system).

The total energy and forces are printed in atomic units (a.u.). For metallic systems or those with small band gaps, smearing can be added to stabilize the calculation, introducing an electronic entropic energy term in the output. The [official example page](https://www.cp2k.org/howto:static_calculation) explains how to do so for the current simulation. The commands presented in the present tutorial can be easily extrapolated to run this additional section.

