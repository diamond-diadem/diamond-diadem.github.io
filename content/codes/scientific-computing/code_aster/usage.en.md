---
title: How to use the Code_Aster Apptainer image ?
linkTitle: Usage
description: "Launch the Code_Aster Apptainer image and try the forma00a test case."
---

# Using Code_Aster

## Documentation

- [Official Code_Aster 17 documentation](https://code-aster.org/doc/v17/manuals/man_u/other_pages/home/)
- [Official Code_Aster website](https://code-aster.org/fr)

This guide uses the Code_Aster 17.4.0 Apptainer image (`code_aster_17.4.0.sif`) and a test case provided directly with the Code_Aster installation: `forma00a`.

The container already exposes the Code_Aster commands in its environment: **no manual modification of `PATH` is required**.

## 1. Prepare the working directory

On the host machine, create a directory that will contain the input files and results:

```bash
mkdir -p code_aster_work
cd code_aster_work
```

## 2. Open the container

From the directory containing the SIF image, run:

```bash
apptainer shell --bind "$PWD:/home/user/data" --pwd /home/user/data path/to/code_aster_17.4.0.sif
```

This command:

- opens an interactive shell inside the container;
- mounts the host's `code_aster_work` directory at `/home/user/data`;
- places the terminal directly in `/home/user/data`;
- keeps files created in this directory on the host machine.

Check that the launcher is available:

```bash
which run_aster
run_aster --help
```

## 3. Copy the test case files provided in the container

In this image, the `forma00a` test case is located here:

```text
/opt/spack/opt/spack/linux-zen2/code-aster-17.4.0-ecm2bfgr5obydotnlte6xilvggppqnap/share/aster/tests/
```

It notably contains the following files:

| File | Purpose |
|---|---|
| `forma00a.comm` | Code_Aster commands for the calculation |
| `forma00a.export` | Launch file that references the input and output files |
| `forma00a.mmed` | Mesh in MED format |
| `forma00a.datg` | File associated with generating the test case |

From the Apptainer shell, copy these files into the working directory:

```bash
cp /opt/spack/opt/spack/linux-zen2/code-aster-17.4.0-ecm2bfgr5obydotnlte6xilvggppqnap/share/aster/tests/forma00a.* .
```

Check that the files have been copied:

```bash
ls -lh /home/user/data/forma00a.*
```

You should find all four files in `/home/user/data`.

## 4. Run the calculation

From the container shell:

```bash
run_aster forma00a.export
```

The `.export` file tells `run_aster` which input and output files to use for the calculation. The calculation is run using the test case provided with the version of Code_Aster installed in the container.

After execution, inspect the generated files:

```bash
ls -lah /home/user/data
```

In particular, check the message file (`.mess`) or the results directory created by `run_aster` to verify how the calculation proceeded.

## 5. Visualize the MED mesh

The `forma00a.mmed` file is in MED format. The `.mmed` extension is used for MED files; it does not designate a different mesh format.

To visualize the mesh, use software that supports MED, for example SALOME with its Mesh module, or ParaView with the `MEDReader` reader installed and loaded.

In ParaView, if `MEDReader` is available:

1. Open **File → Open**.
2. Select `forma00a.mmed`. If the file filter hides this extension, choose to display all files.
3. Click **Apply** to display the mesh.

The availability of `MEDReader` depends on the ParaView distribution and build. Some versions installed from the Ubuntu repositories do not provide this reader.

## 6. Close the container

When you are finished:

```bash
exit
```

The files in `/home/user/data` remain accessible on the host machine in `code_aster_work`, because this directory was mounted into the container.

## 7. References

- [Official Code_Aster documentation](https://code-aster.org/doc/v17/manuals/man_u/other_pages/home/)
- [Official Code_Aster website](https://code-aster.org/fr)
- [Official Code_Aster 17.4.0 image repository](https://open-simulation-center.org/fr/downloads/code_aster/code_aster/17.4)
