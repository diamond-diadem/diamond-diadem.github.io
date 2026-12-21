---
title: Calculer la structure de bandes du silicium
linkTitle: Structure de bandes du silicium
weight: 1
description: "Calculez la structure de bandes du silicium avec Quantum ESPRESSO en conteneur, trouvez son gap indirect et adaptez le calcul à votre matériau."
example:
  group: textbook
  weight: 2
  summary: Découvrez si le gap du silicium est direct, et quelle est sa largeur.
  codes: [quantum-espresso]
  runtime: 30 s
  check: "Un gap indirect, de 0,5 eV en LDA contre 1,17 eV mesuré : un écart connu"
  image: bands.png
---

Ce matériau est-il un métal ou un semi-conducteur ? Son gap est-il direct ? La structure de bandes répond aux deux questions. Vous calculez ici celle du silicium avec Quantum ESPRESSO, en trois étapes : environ 30 secondes en tout sur un ordinateur portable.

![Structure de bandes du silicium le long de L, Γ, X, U, K, Γ : bandes occupées sous zéro, bandes vides au-dessus, séparées par un gap indirect](bands.png)

## Prérequis

- Apptainer disponible sur votre système (voir [notre guide d'installation]({{% ref "/documentation/apptainer/install-apptainer" %}}) ou [la documentation officielle](https://apptainer.org/docs/user/latest/quick_start.html#installation))
- L'image `quantum-espresso.sif`, téléchargée depuis la [page Quantum ESPRESSO]({{% ref "/codes/scientific-computing/quantum-espresso" %}})
- Les fichiers d'entrée, téléchargés dans [une archive](/downloads/silicon-bands-tutorial-inputs.tar.gz)

Extrayez l'archive et déplacez l'image dans le répertoire qu'elle crée :

```bash
tar -xzf silicon-bands-tutorial-inputs.tar.gz
mv quantum-espresso.sif silicon-bands/
cd silicon-bands
```

## 1. Calculer la densité électronique

```bash
apptainer exec quantum-espresso.sif mpirun -np 2 pw.x -in scf.in > scf.out
grep '!' scf.out
```

```txt
!    total energy              =     -15.84588607 Ry
```

Le point d'exclamation signifie que le calcul a convergé. La densité est enregistrée dans `out/`, où l'étape suivante la lit.

## 2. Calculer les bandes le long d'un chemin

`bands.in` décrit le même cristal, mais demande les énergies le long de lignes qui relient les points de haute symétrie de la zone de Brillouin :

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

## 3. Lire la structure de bandes

`silicon-bands.dat.gnu` contient la position le long du chemin et l'énergie, en eV. Avec Gnuplot :

```bash
gnuplot -persist -e "plot 'silicon-bands.dat.gnu' using 1:(\$2-6.253) with lines"
```

La valeur `6.253` est le sommet des bandes occupées, pris comme zéro des énergies. La figure en haut de page montre que :

- **Le silicium est un semi-conducteur** : quatre bandes occupées, puis un intervalle sans aucun état.
- **Son gap est indirect** : le sommet des bandes occupées est en Γ, le bas des bandes vides à environ 83 % du trajet de Γ à X. C'est pourquoi le silicium émet mal la lumière.
- **Le gap calculé est de 0,49 eV, contre 1,17 eV mesurés à basse température.** Ce n'est pas une erreur de votre calcul : l'approximation de la densité locale (LDA) utilisée ici est connue pour sous-estimer les gaps. Les fonctionnelles hybrides ou la méthode GW corrigent l'essentiel de l'écart.

## 4. L'adapter à votre matériau

1. Remplacez la structure : `ibrav`, `celldm`, `ATOMIC_SPECIES` et `ATOMIC_POSITIONS`, dans `scf.in` et `bands.in`.
2. Placez les pseudopotentiels correspondants dans `pseudo/`, par exemple depuis la [bibliothèque SSSP](https://www.materialscloud.org/discover/sssp).
3. Augmentez `ecutwfc` et la grille `K_POINTS` jusqu'à ce que l'énergie totale ne change plus : les valeurs données ici sont choisies pour la rapidité.
4. Fixez `nbnd` au moins au nombre de bandes occupées plus quatre, pour voir les bandes vides.
5. Choisissez le chemin adapté à votre cristal avec [SeeK-path](https://www.materialscloud.org/work/tools/seekpath).

## Et ensuite ?

- [Interpoler les bandes et tracer une surface de Fermi avec Wannier90]({{% ref "/codes/scientific-computing/wannier90/usage" %}})
- [Lancer Quantum ESPRESSO en parallèle, ou sur un cluster]({{% ref "/codes/scientific-computing/quantum-espresso/usage" %}})
- [Automatiser le même calcul pour de nombreux matériaux]({{% ref "/workflows" %}})
