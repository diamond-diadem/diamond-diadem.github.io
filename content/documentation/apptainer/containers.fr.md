---
title: À propos des conteneurs
seo:
  description: Présentation des conteneurs scientifiques DIAMOND, des environnements HPC
    portables, des simulations reproductibles et de l'écosystème Apptainer/Guix.
weight: 1
lead: "Un seul fichier qui contient un code scientifique et tout ce dont il a besoin, prêt à fonctionner sur votre ordinateur comme sur un supercalculateur."
aliases:
  - /documentation/use/containers/
  - /about/containers/
---

## Ce que cela change pour vous

| Sans conteneur | Avec un conteneur |
|---|---|
| Trouver le bon compilateur, MPI et les bibliothèques mathématiques, puis compiler le code | Télécharger un fichier |
| Recommencer sur chaque nouvelle machine | Copier le fichier |
| Une mise à jour du système peut modifier ou casser le code | Le fichier ne change jamais |
| « Quelle version ai-je utilisée ? » | La version est inscrite dans le fichier |

En pratique, cette commande lance une simulation LAMMPS parallèle sur une machine où LAMMPS n'a jamais été installé :

```bash
apptainer exec lammps.sif mpirun -np 4 lmp_mpi -in tensile.in
```

[Essayez : votre premier calcul prend 15 minutes]({{% ref "/documentation/getting-started/first-calculation" %}}).

## Comment cela fonctionne

Une image de conteneur contient le code, ses bibliothèques et ses réglages. Contrairement à une machine virtuelle, elle n'embarque pas un système d'exploitation complet : les programmes s'adressent directement au noyau de votre machine. L'image est donc plus légère, et le code aussi rapide : dans [nos mesures]({{% ref "/documentation/apptainer/container-num-cost" %}}), LAMMPS prend le même temps avec et sans conteneur.

Deux limites sont à connaître :

- Une image est construite pour un type de processeur : les nôtres visent les processeurs Intel et AMD 64 bits (x86-64).
- Les conteneurs ont besoin de Linux. Sous Windows, [WSL2 le fournit]({{% ref "/documentation/apptainer/apptainer-windows" %}}).

## Où les utiliser

{{< figure src="images/cluster-map/cluster-map-light-fr.png" alt="Carte de la disponibilité des conteneurs et de Guix dans les centres de calcul français" dark="images/cluster-map/cluster-map-dark-fr.png" >}}

Près de la moitié des mésocentres et centres nationaux français proposent un système de conteneurs en commande par défaut ; les autres le fournissent par `module load`. Guix, que nous utilisons aussi, est disponible dans moins de 30 % d'entre eux. [MESONET](https://www.mesonet.fr/), qui mutualise des ressources de calcul à l'échelle du pays, a déployé les conteneurs sur son cluster de prototypage.

[Consultez les instructions pour votre centre de calcul]({{% ref "/documentation/getting-started/computing-centers" %}}).
