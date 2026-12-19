---
title: Des résultats reproductibles et citables
linkTitle: Résultats reproductibles
weight: 4
description: "Fixez la version d'un conteneur DIAMOND, notez ce qui a produit vos résultats, archivez-le avec vos données et citez-le dans vos publications."
---

Un relecteur demande quelle version du code a produit la figure 3. Une collègue veut prolonger votre étude deux ans plus tard. Avec un conteneur, la réponse tient en quatre lignes, à condition de les avoir notées à temps. Cette page montre lesquelles.

## 1. Fixer la version de l'image

L'étiquette `:latest` de nos pages de codes désigne toujours l'image la plus récente : pratique pour découvrir, inadapté à une publication. La plupart des images ont aussi une étiquette qui désigne une construction précise. Pour les lister :

```bash
skopeo list-tags docker://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/lammps.sif
```

```json
"Tags": [
    "746acccc",
    "latest"
]
```

`skopeo` est disponible dans la plupart des distributions Linux. Téléchargez ensuite cette construction par son nom :

```bash
apptainer pull lammps-746acccc.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/lammps.sif:746acccc
```

## 2. Noter ce que vous avez lancé

Exécutez ces commandes à côté de vos résultats :

```bash
sha256sum lammps-746acccc.sif > environment.txt
apptainer inspect lammps-746acccc.sif >> environment.txt
apptainer --version >> environment.txt
```

La première ligne est l'empreinte de l'image : deux fichiers de même empreinte sont identiques, quel que soit leur nom.

## 3. Archiver l'image avec vos données

Un registre est un service de distribution, pas une archive. Pour une publication, déposez dans un entrepôt qui attribue un DOI, comme [Recherche Data Gouv](https://recherche.data.gouv.fr/fr) ou [Zenodo](https://zenodo.org/) :

- les fichiers d'entrée et le script de soumission ;
- `environment.txt` ;
- l'image `.sif` elle-même, si sa licence et celle du code le permettent ;
- les résultats derrière chaque figure.

## 4. Citer les logiciels

Citez le code comme le demandent ses auteurs, en général sur son site web, indiqué sur [sa page dans Codes]({{% ref "/codes" %}}). Pour citer les conteneurs, utilisez l'article qui les décrit :

> D. Bissuel *et al.*, « Reproducible Container Solutions for Codes and Workflows in Materials Science », *Advanced Engineering Materials* (2026). [doi:10.1002/adem.202503185](https://doi.org/10.1002/adem.202503185)

Exemple pour une section « Méthodes » :

> Les simulations de dynamique moléculaire ont été réalisées avec LAMMPS (version stable du 29 août 2024), dans l'image de conteneur distribuée par DIAMOND (PEPR DIADEM), étiquette 746acccc. L'image, les fichiers d'entrée et les résultats sont disponibles à l'adresse [DOI de votre dépôt].

## Reconstruire l'image depuis les sources

Les images sont construites avec Guix, à partir d'une description qui fixe chaque dépendance. Pour l'examiner ou la modifier, [reconstruisez l'image depuis notre canal]({{% ref "/documentation/guix/guix-package" %}}).

## Et ensuite ?

- [Enregistrer automatiquement chaque étape avec un workflow]({{% ref "/workflows" %}})
- [Stocker et partager vos données sur la plateforme DIAMOND]({{% ref "/data" %}})
