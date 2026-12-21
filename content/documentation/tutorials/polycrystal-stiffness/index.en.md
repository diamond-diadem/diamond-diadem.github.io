---
title: Predict the stiffness of a polycrystal
linkTitle: Stiffness of a polycrystal
weight: 2
description: "Generate a copper polycrystal with Neper, compute its Young's modulus and stress map with AMITEX_FFTP, and compare the result with known bounds."
example:
  group: textbook
  weight: 3
  summary: Go from a copper crystal, stiffer in some directions, to the single modulus of a part.
  codes: [neper, amitex-fftp]
  runtime: a few seconds
  check: "The Voigt and Reuss bounds, 109 and 145 GPa, which the result must lie between"
  image: stress-map.png
  anchor: Right
---

A copper crystal is almost three times stiffer along one direction than along another. A copper part, made of many crystals, has a single Young's modulus. Here you go from one to the other: Neper generates the grains, AMITEX_FFTP loads them, and the modulus comes out in a few seconds.

![Left: section of a polycrystal, one color per grain. Right: map of the axial stress in the same section, from 75 to 225 MPa](stress-map.png)

## Prerequisites

- Apptainer available on your system (see [our installation guide]({{% ref "/documentation/apptainer/install-apptainer" %}}) or [the official documentation](https://apptainer.org/docs/user/latest/quick_start.html#installation))
- The `neper.sif` image, downloaded from the [Neper page]({{% ref "/codes/scientific-computing/neper" %}})
- The `amitex_fftp.sif` image, downloaded from the [AMITEX_FFTP page]({{% ref "/codes/scientific-computing/amitex-fftp" %}})
- The input files, downloaded as [an archive](/downloads/copper-polycrystal-tutorial-inputs.tar.gz)

Extract the archive, and move both images into the directory it creates:

```bash
tar -xzf copper-polycrystal-tutorial-inputs.tar.gz
mv neper.sif amitex_fftp.sif copper-polycrystal/
cd copper-polycrystal
```

## 1. Generate the polycrystal

```bash
apptainer exec neper.sif neper -T -n 50 -id 1 -periodicity all \
    -tesrsize 48 -oridescriptor rotmat:passive \
    -format tess,tesr,ori,vtk -o polycrystal
```

Neper divides a cube into 50 grains and gives each a random orientation. Two files matter for what follows:

- `polycrystal.vtk`: a 48 × 48 × 48 grid, with the number of the grain at each point. AMITEX_FFTP reads it as it is.
- `polycrystal.ori`: the orientation of each grain, one per line.

The option `-periodicity all` makes opposite faces match, as the FFT method requires.

## 2. Give each grain its properties

```bash
bash make-materials.sh
```

This short script writes `material.xml`: one material per grain, with the elastic constants of copper (C₁₁ = 168.4, C₁₂ = 121.4, C₄₄ = 75.4 GPa) turned along the axes that Neper chose.

## 3. Stretch it

`loading.xml` imposes a strain of 0.1% along *x* and leaves the other directions free, as in a tensile test:

```bash
mkdir -p results
apptainer exec amitex_fftp.sif mpirun -np 4 amitex_fftp -nm polycrystal.vtk \
    -m material.xml -c loading.xml -a algorithm.xml -s results/copper
```

## 4. Read the result

`results/copper.std` holds the averages over the polycrystal: the stress along *x* is in column 2, the strain along *x* in column 8. Their ratio is the Young's modulus:

```bash
awk '!/^#/ && $8 > 0 {printf "E = %.0f GPa\n", $2 / $8 / 1e9}' results/copper.std
```

```txt
E = 135 GPa
```

**Is it right?** Two simple estimates frame the answer. If every grain had the same stress (Reuss), the modulus would be 109 GPa; the same strain (Voigt), 145 GPa. The result lies between the two, and near the usual values for copper, between 110 and 130 GPa. With only 50 grains, it still depends on the orientations drawn: more grains would reduce this effect.

**Where does the material suffer most?** The average stress is 135 MPa, but it ranges from 32 to 267 MPa within the sample, as the map at the top of the page shows. These are the places where damage may start, which an average cannot reveal. To explore them in 3D, open `results/copper_sig1_1.vtk` with [ParaView]({{% ref "/codes/visualisation/paraview/usage" %}}).

## 5. Adapt it to your material

| Question | Change |
|---|---|
| Another cubic metal? | The elastic constants in `make-materials.sh` |
| Is the sample large enough? | `-n 200 -tesrsize 96`, then compare several values of `-id` |
| What if the grains are elongated? | Add `-morpho "graingrowth,aspratio(3,1,1)"` to the Neper command |
| What about shear? | In `loading.xml`, impose `xy` instead of `xx` |

## What next?

- [Mesh the same grains for finite elements with Neper]({{% ref "/codes/scientific-computing/neper/usage" %}})
- [Write your own material law for AMITEX_FFTP]({{% ref "/codes/scientific-computing/amitex-fftp/usage" %}})
- [Look at copper atom by atom]({{% ref "/documentation/getting-started/first-calculation" %}})
