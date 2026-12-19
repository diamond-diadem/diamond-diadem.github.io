---
title: Make your results reproducible and citable
linkTitle: Reproducible results
weight: 4
description: "Pin the version of a DIAMOND container, record what produced your results, archive it with your data and cite the software in your publications."
---

A reviewer asks which version of the code gave Figure 3. A colleague wants to extend your study two years later. With a container, the answer fits in four lines, provided you recorded them at the time. This page shows what to record.

## 1. Pin the version of the image

The `:latest` tag on our code pages always points to the newest image: convenient for discovery, unsuitable for a publication. Most images also have a tag that names one precise build. List them with:

```bash
skopeo list-tags docker://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/lammps.sif
```

```json
"Tags": [
    "746acccc",
    "latest"
]
```

`skopeo` is available in most Linux distributions. Then download that build by name:

```bash
apptainer pull lammps-746acccc.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/lammps.sif:746acccc
```

## 2. Record what you ran

Run these commands next to your results:

```bash
sha256sum lammps-746acccc.sif > environment.txt
apptainer inspect lammps-746acccc.sif >> environment.txt
apptainer --version >> environment.txt
```

The first line is the fingerprint of the image: two files with the same one are identical, whatever their names.

## 3. Archive the image with your data

A registry is a distribution service, not an archive. For a publication, deposit in a repository that issues a DOI, such as [Recherche Data Gouv](https://recherche.data.gouv.fr/en) or [Zenodo](https://zenodo.org/):

- the input files and the job script;
- `environment.txt`;
- the `.sif` image itself, if its license and the license of the code allow it;
- the results behind each figure.

## 4. Cite the software

Cite the code as its authors ask, usually on its website, linked from [its page in Codes]({{% ref "/codes" %}}). To cite the containers, use the article that describes them:

> D. Bissuel *et al.*, "Reproducible Container Solutions for Codes and Workflows in Materials Science", *Advanced Engineering Materials* (2026). [doi:10.1002/adem.202503185](https://doi.org/10.1002/adem.202503185)

Example for a "Methods" section:

> Molecular dynamics simulations were run with LAMMPS (stable release of 29 August 2024), using the container image distributed by DIAMOND (PEPR DIADEM), tag 746acccc. The image, input files and results are available at [DOI of your deposit].

## Rebuild the image from source

The images are built with Guix, from a description that fixes every dependency. If you need to inspect or change it, [rebuild it from our channel]({{% ref "/documentation/guix/guix-package" %}}).

## What next?

- [Record every step automatically with a workflow]({{% ref "/workflows" %}})
- [Store and share your data on the DIAMOND platform]({{% ref "/data" %}})
