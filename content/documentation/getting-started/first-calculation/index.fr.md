---
title: Votre premier calcul en 15 minutes
linkTitle: Votre premier calcul
weight: 1
description: "Téléchargez un conteneur DIAMOND et étirez un cristal de cuivre jusqu'à sa limite : courbe contrainte-déformation, défauts et rigidité en 15 minutes."
example:
  group: textbook
  weight: 1
  start: true
  summary: Étirez un cristal de cuivre jusqu'à ce qu'il cède, et lisez sa rigidité sur la courbe.
  codes: [lammps]
  runtime: 1 min
  check: "Une rigidité de 67 GPa, d'après les constantes élastiques mesurées du cuivre"
  image: crystal.png
  anchor: Right
---

Dans ce tutoriel, vous étirez un cristal de cuivre, atome par atome, jusqu'à ce qu'il cède. Vous obtenez sa courbe contrainte-déformation, sa rigidité et des images des défauts qui s'y forment, sans rien compiler.

![Cristal de cuivre à 0 %, 14 % et 20 % de déformation : parfait, puis désordonné, puis traversé par des plans orange de fautes d'empilement](crystal.png)

## Prérequis

- Apptainer disponible sur votre système (voir [notre guide d'installation]({{% ref "/documentation/apptainer/install-apptainer" %}}) ou [la documentation officielle](https://apptainer.org/docs/user/latest/quick_start.html#installation))
- Le fichier d'entrée, téléchargé dans [une archive](/downloads/lammps-tensile-tutorial-inputs.tar.gz)
- Environ 1 Go d'espace disque libre et quatre cœurs de processeur

## 1. Récupérer le code

Extrayez l'archive indiquée dans les [prérequis](#prérequis), puis téléchargez LAMMPS, le code de dynamique moléculaire utilisé ici :

```bash
tar -xzf lammps-tensile-tutorial-inputs.tar.gz
cd lammps-tensile
apptainer pull lammps.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/lammps.sif:latest
```

`lammps.sif` est un simple fichier qui contient LAMMPS, ses bibliothèques et ses potentiels interatomiques standards. Vérifiez qu'il fonctionne :

```bash
apptainer inspect lammps.sif
```

Parmi d'autres lignes, la version du code doit s'afficher :

```txt
Label: LAMMPS_stable_29Aug2024_update1
```

## 2. Lancer l'essai de traction

```bash
apptainer exec lammps.sif mpirun -np 4 lmp_mpi -in tensile.in
```

Le calcul dure environ une minute sur un ordinateur portable à quatre cœurs. Il porte 2 048 atomes de cuivre à 300 K, puis étire le cristal selon [100] jusqu'à 20 % de déformation. Le tableau affiché donne la température, la déformation et la contrainte (en GPa) :

```txt
   Step          Temp         v_strain       v_stress
         0   298.7267       6.1136915e-16  0.012393437
      1000   302.43869      0.02           1.2001092
      2000   297.02037      0.04           3.0940969
```

Vos derniers chiffres différeront, car le mouvement des atomes est chaotique. L'allure de la courbe, elle, doit rester la même.

## 3. Lire les résultats

Le calcul écrit deux types de résultats dans le répertoire courant.

**`stress-strain.txt`** contient la déformation (colonne 2) et la contrainte (colonne 3). Tracez-les avec l'outil de votre choix, par exemple Gnuplot :

```bash
gnuplot -persist -e "plot 'stress-strain.txt' using 2:3 with lines"
```

![Courbe contrainte-déformation : la contrainte monte à 9 GPa vers 12 % de déformation, puis chute brutalement](stress-strain.png)

- **La pente à l'origine est la rigidité** : environ 70 GPa, proche des 67 GPa attendus pour le cuivre selon [100].
- **Le maximum, environ 9 GPa vers 12 % de déformation, est la résistance idéale** : sans aucun défaut de départ, le cristal résiste bien plus que du cuivre réel.
- **La chute marque le début de la plasticité** : les premiers défauts apparaissent et relâchent la contrainte.

**`crystal-*.png`** montre le cristal tous les 2 % de déformation. Les atomes bleus gardent la structure cubique à faces centrées du cuivre, les atomes orange sont dans des fautes d'empilement et les atomes gris dans des zones désordonnées.

{{< callout context="caution" title="Ce que ce modèle ne dit pas" icon="tabler-icons/outline/alert-triangle" >}}
Le cristal mesure 3 nm de côté et il est étiré au moins dix ordres de grandeur plus vite qu'en laboratoire. La rigidité peut être comparée à l'expérience ; la résistance, non.
{{< /callout >}}

## 4. L'adapter à vos questions

Ouvrez `tensile.in` : ses 35 lignes sont commentées. Chacune de ces modifications répond à une question différente :

| Question | Modification |
|---|---|
| Le cuivre s'assouplit-il à chaud ? | Remplacez chaque `300` par `900`, et `create 600` par `create 1800` |
| La vitesse de déformation compte-t-elle ? | Mettez `erate 0.005` et le dernier `run` à `20000` |
| La taille du cristal compte-t-elle ? | Remplacez chaque `0 8` par `0 12` (environ trois fois plus long) |
| Et l'aluminium ? | Utilisez `Al_zhou.eam.alloy Al`, `lattice fcc 4.05` et `cna/atom 3.46` |

## Et ensuite ?

{{< card-grid >}}
{{< link-card title="Le lancer sur un cluster" description="Le même fichier, sur davantage de cœurs" href="/documentation/getting-started/laptop-to-cluster" icon="tabler-icons/outline/server" >}}
{{< link-card title="Prédire la rigidité d'un polycristal" description="Des grains à une valeur d'ingénieur" href="/documentation/tutorials/polycrystal-stiffness" icon="tabler-icons/outline/topology-star" >}}
{{< link-card title="Calculer la structure de bandes du silicium" description="Trouver le gap d'un semi-conducteur" href="/documentation/tutorials/silicon-band-structure" icon="tabler-icons/outline/chart-line" >}}
{{< /card-grid >}}
