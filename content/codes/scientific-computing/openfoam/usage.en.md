---
title: How to use the OpenFOAM Apptainer image?
linkTitle: Usage
weight: 2
aliases:
  - /documentation/by-container/openfoam/
description: "Guide to running the OpenFOAM 14 Apptainer image, testing it with the pitzDailySteady tutorial, and retrieving simulation results."
---

{{< callout context="note" title="" icon="tabler-icons/outline/info-circle" >}}

This guide assumes that Apptainer is already installed and that the OpenFOAM 14 image (`openfoam14.sif`) is available. It explains how to start the container, run a test case provided with OpenFOAM, and retrieve the results.

For more information about Apptainer, see the [dedicated documentation]({{% ref "/documentation/use/apptainer/" %}}) and the [tutorial on Apptainer images]({{% ref "/documentation/use/apptainer-image/" %}}).

{{< /callout >}}

## Preparing a working directory

Simulation files should be written to a directory on the host (the machine on which Apptainer is run), so that they remain available after the container stops.

For example:

```bash
mkdir -p "$HOME/OpenFOAM/run"
cd "$HOME/OpenFOAM/run"
```

The `launch.sh` script is included directly in the image, so there is no need to download it separately.

From the directory containing `openfoam14.sif`, extract the script to the current directory:

```bash
apptainer exec openfoam14.sif cp /opt/launch.sh ./launch.sh
chmod +x ./launch.sh
```

If the image is stored elsewhere, use its full path in the `apptainer exec` command.

## Quick start

From the working directory, run the script and specify the path to the image:

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh
```

If the SIF image is in the same directory as the `launch.sh` script, simply run:

```bash
bash launch.sh
```

The script starts an interactive shell inside the container, initializes the OpenFOAM 14 environment, and mounts the current host directory at `/home/openfoam`. Files created in this directory are therefore preserved on the host.

The `OPENFOAM_SIF` variable specifies the location of the image. It can be omitted if `openfoam14.sif` is in the same directory as `launch.sh`.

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

## Running an OpenFOAM tutorial

OpenFOAM provides tutorial cases in the directory specified by `$FOAM_TUTORIALS`. The `pitzDailySteady` case is used here to check mesh generation and run a simulation.

All commands in this section must be run **inside the container**.

### Copying the tutorial case

Copy the tutorial case to the mounted working directory to avoid modifying the files provided with OpenFOAM:

```bash
cp -r "$FOAM_TUTORIALS/incompressibleFluid/pitzDailySteady" .
cd pitzDailySteady
```

### Generating the mesh

`blockMesh` generates the mesh from the case's geometric description:

```bash
blockMesh
```

To save the output to a log file:

```bash
blockMesh > log.blockMesh 2>&1
tail -n 30 log.blockMesh
```

### Checking the mesh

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

### Running the simulation

The solver configured for this case is run with `foamRun`:

```bash
foamRun
```

To save the output:

```bash
foamRun > log.foamRun 2>&1
tail -n 40 log.foamRun
```

A successful run usually ends with the line `End`. Also check that no `FOAM FATAL ERROR` message was reported.

The results are written to directories corresponding to the simulation time steps. To list them:

```bash
find . -maxdepth 1 -type d -printf '%f\n' | sort -V
```

The test is successful if the mesh has been generated, `checkMesh` has finished without a fatal error, and `foamRun` has completed normally.

## Visualizing the results with ParaView

If graphical display is available, start the container with the X11 forwarding support provided by `launch.sh`, then launch ParaView from the case directory:

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh
```

When using a remote connection with `ssh -X`, the `-x` option of `launch.sh` creates a suitable X11 authorization file:

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" /path/to/launch.sh -x
```

Once inside the container:

```bash
cd pitzDailySteady
paraFoam
```

ParaView can be used to inspect the mesh and the computed fields. Display access depends on the host machine's graphical configuration and X11 forwarding.

On a compute node without a graphical server, ParaView will normally be unable to open a window. The results remain available in the working directory and can be visualized from a machine with ParaView installed.

## Retrieving results from a remote machine

If the simulation was run on a cluster or remote machine, the results can be copied to the local PC using `scp`. Run this command **from a terminal on the local PC**:

```bash
scp -r username@cluster.example.org:/path/to/OpenFOAM/run/pitzDailySteady \
  "$HOME/OpenFOAM/"
```

Replace `username`, `cluster.example.org`, and `/path/to/OpenFOAM/run/` with the actual username, hostname, and path on the remote machine. The files are copied to `$HOME/OpenFOAM/` on the local PC.

If SSH uses a port other than the default port, add `-P <port>` to the `scp` command.

Once the files have been retrieved, open the case with ParaView installed on the local PC.

## Running a command without an interactive shell

The `-c` option of `launch.sh` allows you to run a command inside the container without opening an interactive shell:

```bash
OPENFOAM_SIF="path/to/openfoam14.sif" \
  /path/to/launch.sh -c 'cd pitzDailySteady && foamRun'
```

The script mounts the current host directory at `/home/openfoam`, so the results remain accessible after the container exits.

## References

- [OpenFOAM Foundation — OpenFOAM 14 on Ubuntu](https://openfoam.org/download/14-ubuntu/) — installation and first-run tutorial.
- [OpenFOAM User Guide v14 — Tutorials](https://doc.cfd.direct/openfoam/user-guide-v14/tutorials) — tutorial cases and their organization.
- [OpenFOAM User Guide v14 — Case management](https://doc.cfd.direct/openfoam/user-guide-v14/case-management) — working with simulation cases.
