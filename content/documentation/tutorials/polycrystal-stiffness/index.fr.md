---
title: Prédire la rigidité d'un polycristal
linkTitle: Rigidité d'un polycristal
weight: 2
description: "Générez un polycristal de cuivre avec Neper, calculez son module d'Young et ses contraintes avec AMITEX_FFTP, puis comparez-les aux bornes connues."
example:
  group: textbook
  weight: 3
  summary: Passez d'un cristal de cuivre, plus rigide dans certaines directions, au module unique d'une pièce.
  codes: [neper, amitex-fftp]
  runtime: quelques secondes
  check: "Les bornes de Voigt et de Reuss, 109 et 145 GPa, entre lesquelles le résultat doit se trouver"
  image: stress-map.png
  anchor: Right
---

Un cristal de cuivre est presque trois fois plus rigide dans une direction que dans une autre. Une pièce en cuivre, faite de nombreux cristaux, a un seul module d'Young. Vous passez ici de l'un à l'autre : Neper génère les grains, AMITEX_FFTP les sollicite et le module est obtenu en quelques secondes.

![À gauche : coupe d'un polycristal, une couleur par grain. À droite : carte de la contrainte axiale dans la même coupe, de 75 à 225 MPa](stress-map.png)

## Prérequis

- Apptainer disponible sur votre système (voir [notre guide d'installation]({{% ref "/documentation/apptainer/install-apptainer" %}}) ou [la documentation officielle](https://apptainer.org/docs/user/latest/quick_start.html#installation))
- L'image `neper.sif`, téléchargée depuis la [page Neper]({{% ref "/codes/scientific-computing/neper" %}})
- L'image `amitex_fftp.sif`, téléchargée depuis la [page AMITEX_FFTP]({{% ref "/codes/scientific-computing/amitex-fftp" %}})
- Les fichiers d'entrée, téléchargés dans [une archive](/downloads/copper-polycrystal-tutorial-inputs.tar.gz)

Extrayez l'archive et déplacez les deux images dans le répertoire qu'elle crée :

```bash
tar -xzf copper-polycrystal-tutorial-inputs.tar.gz
mv neper.sif amitex_fftp.sif copper-polycrystal/
cd copper-polycrystal
```

## 1. Générer le polycristal

```bash
apptainer exec neper.sif neper -T -n 50 -id 1 -periodicity all \
    -tesrsize 48 -oridescriptor rotmat:passive \
    -format tess,tesr,ori,vtk -o polycrystal
```

Neper divise un cube en 50 grains et donne à chacun une orientation aléatoire. Deux fichiers comptent pour la suite :

- `polycrystal.vtk` : une grille de 48 × 48 × 48 points, avec le numéro du grain en chaque point. AMITEX_FFTP la lit telle quelle.
- `polycrystal.ori` : l'orientation de chaque grain, une par ligne.

L'option `-periodicity all` fait coïncider les faces opposées, comme l'exige la méthode FFT.

## 2. Donner ses propriétés à chaque grain

```bash
bash make-materials.sh
```

Ce court script écrit `material.xml` : un matériau par grain, avec les constantes élastiques du cuivre (C₁₁ = 168,4, C₁₂ = 121,4, C₄₄ = 75,4 GPa) tournées selon les axes choisis par Neper.

## 3. L'étirer

`loading.xml` impose une déformation de 0,1 % selon *x* et laisse libres les autres directions, comme dans un essai de traction :

```bash
mkdir -p results
apptainer exec amitex_fftp.sif mpirun -np 4 amitex_fftp -nm polycrystal.vtk \
    -m material.xml -c loading.xml -a algorithm.xml -s results/copper
```

## 4. Lire le résultat

`results/copper.std` contient les moyennes sur le polycristal : la contrainte selon *x* en colonne 2, la déformation selon *x* en colonne 8. Leur rapport est le module d'Young :

```bash
awk '!/^#/ && $8 > 0 {printf "E = %.0f GPa\n", $2 / $8 / 1e9}' results/copper.std
```

```txt
E = 135 GPa
```

**Est-ce juste ?** Deux estimations simples encadrent la réponse. Si tous les grains subissaient la même contrainte (Reuss), le module vaudrait 109 GPa ; la même déformation (Voigt), 145 GPa. Le résultat se situe entre les deux, et près des valeurs usuelles du cuivre, entre 110 et 130 GPa. Avec 50 grains seulement, il dépend encore des orientations tirées : davantage de grains réduiraient cet effet.

**Où le matériau souffre-t-il le plus ?** La contrainte moyenne est de 135 MPa, mais elle varie de 32 à 267 MPa dans l'échantillon, comme le montre la carte en haut de page. C'est là que l'endommagement peut commencer, ce qu'une moyenne ne révèle pas. Pour explorer ces zones en 3D, ouvrez `results/copper_sig1_1.vtk` avec [ParaView]({{% ref "/codes/visualisation/paraview/usage" %}}).

## 5. L'adapter à votre matériau

| Question | Modification |
|---|---|
| Un autre métal cubique ? | Les constantes élastiques dans `make-materials.sh` |
| L'échantillon est-il assez grand ? | `-n 200 -tesrsize 96`, puis comparez plusieurs valeurs de `-id` |
| Et si les grains sont allongés ? | Ajoutez `-morpho "graingrowth,aspratio(3,1,1)"` à la commande Neper |
| Et en cisaillement ? | Dans `loading.xml`, imposez `xy` au lieu de `xx` |

## Et ensuite ?

- [Mailler les mêmes grains en éléments finis avec Neper]({{% ref "/codes/scientific-computing/neper/usage" %}})
- [Écrire votre propre loi de comportement pour AMITEX_FFTP]({{% ref "/codes/scientific-computing/amitex-fftp/usage" %}})
- [Observer le cuivre atome par atome]({{% ref "/documentation/getting-started/first-calculation" %}})
