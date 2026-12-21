---
title: Compute the band structure of silicon
linkTitle: Band structure of silicon
weight: 1
description: "Compute the band structure of silicon with Quantum ESPRESSO in a DIAMOND container, find its indirect gap and learn to adapt it to your material."
example:
  group: textbook
  weight: 2
  summary: Find out whether the gap of silicon is direct, and how wide it is.
  codes: [quantum-espresso]
  runtime: 30 s
  check: "An indirect gap, of 0.5 eV with LDA against 1.17 eV measured: a known gap"
  image: bands.png
---

Is this material a metal or a semiconductor? Is its gap direct? The band structure answers both questions. Here you compute that of silicon with Quantum ESPRESSO, in three short runs: about 30 seconds in total on a laptop.

![Band structure of silicon along L, Γ, X, U, K, Γ: occupied bands below zero, empty bands above, separated by an indirect gap](bands.png)

## Prerequisites

- Apptainer available on your system (see [our installation guide]({{% ref "/documentation/apptainer/install-apptainer" %}}) or [the official documentation](https://apptainer.org/docs/user/latest/quick_start.html#installation))
- The `quantum-espresso.sif` image, downloaded from the [Quantum ESPRESSO page]({{% ref "/codes/scientific-computing/quantum-espresso" %}})
- The input files, downloaded as [an archive](/downloads/silicon-bands-tutorial-inputs.tar.gz)

Extract the archive, and move the image into the directory it creates:

```bash
tar -xzf silicon-bands-tutorial-inputs.tar.gz
mv quantum-espresso.sif silicon-bands/
cd silicon-bands
```

## 1. Compute the electron density

```bash
apptainer exec quantum-espresso.sif mpirun -np 2 pw.x -in scf.in > scf.out
grep '!' scf.out
```

```txt
!    total energy              =     -15.84588607 Ry
```

The exclamation mark means that the calculation has converged. The density is saved in `out/`, where the next step reads it.

## 2. Compute the bands along a path

`bands.in` describes the same crystal, but asks for energies along lines that join the points of high symmetry of the Brillouin zone:

```txt
K_POINTS crystal_b
 5
 0.500 0.500 0.500 30   ! L
 0.000 0.000 0.000 30   ! Gamma
 0.500 0.000 0.500 15   ! X
 0.625 0.250 0.625 30   ! U
 0.000 0.000 0.000  1   ! Gamma
```

```bash
apptainer exec quantum-espresso.sif mpirun -np 2 pw.x -in bands.in > bands.out
apptainer exec quantum-espresso.sif bands.x -in bands-plot.in > bands-plot.out
```

## 3. Read the band structure

`silicon-bands.dat.gnu` holds the position along the path and the energy, in eV. With Gnuplot:

```bash
gnuplot -persist -e "plot 'silicon-bands.dat.gnu' using 1:(\$2-6.253) with lines"
```

The value `6.253` is the top of the occupied bands, taken as the zero of energy. The figure at the top of the page shows that:

- **Silicon is a semiconductor**: four occupied bands, then a range without any state.
- **Its gap is indirect**: the top of the occupied bands is at Γ, the bottom of the empty ones at about 83% of the way from Γ to X. This is why silicon emits light poorly.
- **The computed gap is 0.49 eV, against 1.17 eV measured at low temperature.** This is not a mistake in your calculation: the local density approximation (LDA) used here is known to underestimate gaps. Hybrid functionals or the GW method correct most of the difference.

## 4. Adapt it to your material

1. Replace the structure: `ibrav`, `celldm`, `ATOMIC_SPECIES` and `ATOMIC_POSITIONS`, in both `scf.in` and `bands.in`.
2. Put the matching pseudopotentials in `pseudo/`, for example from the [SSSP library](https://www.materialscloud.org/discover/sssp).
3. Increase `ecutwfc` and the `K_POINTS` grid until the total energy no longer changes: the values given here are chosen for speed.
4. Set `nbnd` to at least the number of occupied bands plus four, so as to see the empty ones.
5. Choose the path for your crystal with [SeeK-path](https://www.materialscloud.org/work/tools/seekpath).

## What next?

- [Interpolate the bands and draw a Fermi surface with Wannier90]({{% ref "/codes/scientific-computing/wannier90/usage" %}})
- [Run Quantum ESPRESSO in parallel, or on a cluster]({{% ref "/codes/scientific-computing/quantum-espresso/usage" %}})
- [Automate the same calculation for many materials]({{% ref "/workflows" %}})
