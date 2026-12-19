---
title: How to use the OpenFOAM Apptainer image?
linkTitle: Usage
description: "Run the OpenFOAM 14 Apptainer image, test it with the pitzDailySteady tutorial case, visualize the results with ParaView and retrieve them."
---

## Prerequisites

- Apptainer available on your system (see [our installation guide]({{% ref "/documentation/apptainer/install-apptainer" %}}) or [the official documentation](https://apptainer.org/docs/user/latest/quick_start.html#installation))
- The `openfoam14.sif` image, downloaded from the [OpenFOAM page]({{% ref "/codes/scientific-computing/openfoam/" %}})

For more information on Apptainer containers and their use, we provide [a description of Apptainer]({{% ref "/documentation/apptainer/apptainer" %}}), a crash course on [how to use Apptainer]({{% ref "/documentation/apptainer/apptainer-image" %}}), and of course there's also the [official Apptainer's documentation](https://apptainer.org/docs/user/latest/).

## Quickstart

To open a shell with the OpenFOAM environment, run the following commands, assuming that the current directory contains the `openfoam14.sif` image:

```bash
apptainer exec openfoam14.sif cp /opt/launch.sh ./launch.sh
bash launch.sh
```

## Detailed usage for the OpenFOAM container

This section explains how to use the OpenFOAM 14 image: running a test case provided with OpenFOAM and retrieving the results.

### Preparing a working directory

Write the simulation files to a directory on the host (the machine on which Apptainer runs), so that they remain available after the container stops.

For example:

```bash
mkdir -p "$HOME/OpenFOAM/run"
cd "$HOME/OpenFOAM/run"
```

The `launch.sh` script is included in the image, so there is no need to download it separately. From the directory containing `openfoam14.sif`, extract it to the current directory:

```bash
apptainer exec openfoam14.sif cp /opt/launch.sh ./launch.sh
chmod +x ./launch.sh
```

If the image is stored elsewhere, use its full path in the `apptainer exec` command.

### Starting the container

From the working directory, run the script and give it the path to the image:

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh
```

If `openfoam14.sif` is in the same directory as `launch.sh`, the variable is not needed:

```bash
bash launch.sh
```

The script starts an interactive shell inside the container, initializes the OpenFOAM 14 environment and mounts the current host directory at `/home/openfoam`. Files created in this directory are therefore preserved on the host.

To check the installation, run the following commands inside the container:

```bash
echo "$WM_PROJECT_VERSION"
foamRun -help
```

The displayed version should be `14`.

To exit the container:

```bash
exit
```

### Running an OpenFOAM tutorial

OpenFOAM provides tutorial cases in the directory given by `$FOAM_TUTORIALS`. The `pitzDailySteady` case is used here to check mesh generation and run a simulation.

All commands in this section must be run **inside the container**.

#### Copying the tutorial case

Copy the tutorial case to the mounted working directory, so that the files provided with OpenFOAM stay unchanged:

```bash
cp -r "$FOAM_TUTORIALS/incompressibleFluid/pitzDailySteady" .
cd pitzDailySteady
```

#### Generating the mesh

`blockMesh` generates the mesh from the case's geometric description:

```bash
blockMesh
```

To save the output to a log file:

```bash
blockMesh > log.blockMesh 2>&1
tail -n 30 log.blockMesh
```

#### Checking the mesh

`checkMesh` checks the consistency and quality of the mesh:

```bash
checkMesh
```

To save and inspect the log:

```bash
checkMesh > log.checkMesh 2>&1
tail -n 40 log.checkMesh
```

Make sure the command finishes without a fatal error (`FOAM FATAL ERROR`).

#### Running the simulation

`foamRun` runs the solver configured for this case:

```bash
foamRun
```

To save the output:

```bash
foamRun > log.foamRun 2>&1
tail -n 40 log.foamRun
```

A successful run usually ends with the line `End`. Also check that no `FOAM FATAL ERROR` message was reported.

The results are written to one directory per saved time step. To list them:

```bash
find . -maxdepth 1 -type d -printf '%f\n' | sort -V
```

The test is successful if the mesh was generated, `checkMesh` finished without a fatal error and `foamRun` completed normally.

### Visualizing the results with ParaView

If a graphical display is available, start the container as usual, then launch ParaView from the case directory.

When connected to a remote machine with `ssh -X`, add the `-x` option of `launch.sh`, which creates a suitable X11 authorization file:

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh -x
```

Once inside the container:

```bash
cd pitzDailySteady
paraFoam
```

ParaView lets you inspect the mesh and the computed fields. Whether the display works depends on the graphical configuration of the host machine and on X11 forwarding.

On a compute node without a graphical server, ParaView cannot open a window. The results remain in the working directory and can be visualized from a machine with ParaView installed.

### Retrieving results from a remote machine

If the simulation was run on a cluster or remote machine, the results can be copied to your local PC with `scp`. Run this command **from a terminal on the local PC**:

```bash
scp -r username@cluster.example.org:/path/to/OpenFOAM/run/pitzDailySteady \
  "$HOME/OpenFOAM/"
```

Replace `username`, `cluster.example.org` and `/path/to/OpenFOAM/run/` with your username, the hostname and the path on the remote machine. The files are copied to `$HOME/OpenFOAM/` on the local PC.

If SSH listens on a port other than the default one, add `-P <port>` to the `scp` command.

Once the files are retrieved, open the case with ParaView on the local PC.

### Running a command without an interactive shell

The `-c` option of `launch.sh` runs a command inside the container without opening an interactive shell:

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" \
  /path/to/launch.sh -c 'cd pitzDailySteady && foamRun'
```

As before, the current host directory is mounted at `/home/openfoam`, so the results remain accessible after the container exits.

## References

- [OpenFOAM Foundation — OpenFOAM 14 on Ubuntu](https://openfoam.org/download/14-ubuntu/) — installation and first run.
- [OpenFOAM User Guide v14 — Tutorials](https://doc.cfd.direct/openfoam/user-guide-v14/tutorials) — the tutorial cases and how they are organized.
- [OpenFOAM User Guide v14 — Case management](https://doc.cfd.direct/openfoam/user-guide-v14/case-management) — how a simulation case is structured and managed.
