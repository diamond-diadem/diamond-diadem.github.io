---
title: Your first calculation in 15 minutes
linkTitle: Your first calculation
weight: 1
description: "Pull a DIAMOND container and stretch a copper crystal until it yields: stress-strain curve, defect pictures and Young's modulus in 15 minutes."
example:
  group: textbook
  weight: 1
  start: true
  summary: Stretch a copper crystal until it yields, and read its stiffness on the curve.
  codes: [lammps]
  runtime: 1 min
  check: "A stiffness of 67 GPa, from the measured elastic constants of copper"
  image: crystal.png
  anchor: Right
---

In this tutorial, you stretch a copper crystal, atom by atom, until it gives way. You end up with its stress-strain curve, its stiffness and pictures of the defects that form, without compiling anything.

![Copper crystal at 0%, 14% and 20% strain: perfect, then disordered, then crossed by orange planes of stacking faults](crystal.png)

## Prerequisites

- Apptainer available on your system (see [our installation guide]({{% ref "/documentation/apptainer/install-apptainer" %}}) or [the official documentation](https://apptainer.org/docs/user/latest/quick_start.html#installation))
- The input file, downloaded as [an archive](/downloads/lammps-tensile-tutorial-inputs.tar.gz)
- About 1 GB of free disk space, and four processor cores

## 1. Get the code

Extract the archive listed in the [prerequisites](#prerequisites), then download LAMMPS, the molecular dynamics code used here:

```bash
tar -xzf lammps-tensile-tutorial-inputs.tar.gz
cd lammps-tensile
apptainer pull lammps.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/lammps.sif:latest
```

`lammps.sif` is an ordinary file that holds LAMMPS, its libraries and its standard interatomic potentials. Check that it works:

```bash
apptainer inspect lammps.sif
```

Among other lines, you should see the version of the code:

```txt
Label: LAMMPS_stable_29Aug2024_update1
```

## 2. Run the tensile test

```bash
apptainer exec lammps.sif mpirun -np 4 lmp_mpi -in tensile.in
```

The run takes about one minute on a four-core laptop. It brings 2,048 copper atoms to 300 K, then pulls the crystal along [100] up to 20% strain. The table on screen shows the temperature, the strain and the stress (in GPa):

```txt
   Step          Temp         v_strain       v_stress
         0   298.7267       6.1136915e-16  0.012393437
      1000   302.43869      0.02           1.2001092
      2000   297.02037      0.04           3.0940969
```

Your last digits will differ, as atomic motion is chaotic. The overall curve should not.

## 3. Read the results

The run writes two kinds of results in the current directory.

**`stress-strain.txt`** holds the strain (column 2) and the stress (column 3). Plot it with any tool, for example Gnuplot:

```bash
gnuplot -persist -e "plot 'stress-strain.txt' using 2:3 with lines"
```

![Stress-strain curve: stress rises to 9 GPa near 12% strain, then drops sharply](stress-strain.png)

- **The slope at the origin is the stiffness**: about 70 GPa, close to the 67 GPa expected for copper along [100].
- **The peak, about 9 GPa near 12% strain, is the ideal strength**: the crystal has no defect to start from, so it resists far more than real copper.
- **The drop is the onset of plasticity**: the first defects appear and release the stress.

**`crystal-*.png`** shows the crystal every 2% of strain. Blue atoms keep the fcc structure of copper, orange atoms are in stacking faults, and grey atoms are in disordered areas.

{{< callout context="caution" title="What this model does not tell you" icon="tabler-icons/outline/alert-triangle" >}}
The crystal is 3 nm wide and is pulled at least ten orders of magnitude faster than in a laboratory. The stiffness can be compared with experiment; the strength cannot.
{{< /callout >}}

## 4. Make it your own

Open `tensile.in`: its 35 lines are commented. Each of these changes answers a different question, and needs only one edit:

| Question | Change |
|---|---|
| Does copper soften when hot? | Replace every `300` with `900`, and `create 600` with `create 1800` |
| Does the strain rate matter? | Set `erate 0.005` and the last `run` to `20000` |
| Does the size of the crystal matter? | Replace each `0 8` with `0 12` (about three times longer) |
| What about aluminum? | Use `Al_zhou.eam.alloy Al`, `lattice fcc 4.05` and `cna/atom 3.46` |

## What next?

{{< card-grid >}}
{{< link-card title="Run it on a cluster" description="The same file, on more cores" href="/documentation/getting-started/laptop-to-cluster" icon="tabler-icons/outline/server" >}}
{{< link-card title="Predict the stiffness of a polycrystal" description="From grains to an engineering value" href="/documentation/tutorials/polycrystal-stiffness" icon="tabler-icons/outline/topology-star" >}}
{{< link-card title="Compute the band structure of silicon" description="Find the gap of a semiconductor" href="/documentation/tutorials/silicon-band-structure" icon="tabler-icons/outline/chart-line" >}}
{{< /card-grid >}}
