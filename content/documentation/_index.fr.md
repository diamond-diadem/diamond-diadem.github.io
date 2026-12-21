---
title: Documentation
sidebar_expanded: true
aliases:
  - /documentation/home/
seo:
  description: "Lancez un premier calcul en quelques minutes, essayez des exemples classiques, puis passez au cluster, au GPU ou à AiiDA."

# The map opening the page: the platform's three topics, as the research loop
# joining them. Its introduction is the paragraph before it, in the body.
platform:
  summary: >-
    Les calculs donnent des résultats, les résultats entraînent des modèles,
    et leurs prédictions orientent les calculs suivants.
  flows: [résultats, données d'entraînement]
  pillars:
    - title: Codes et workflows
      text: Simulez les matériaux, de l'électron à la pièce, avec des codes prêts à l'emploi et des chaînes de calculs automatisées.
      icon: tabler-icons/outline/box
      href: "#codes-and-workflows"
      links:
        - label: Codes
          href: /codes
        - label: Workflows
          href: /workflows
    - title: Données et bases de données
      text: Conservez les fichiers bruts et les valeurs qui en sont extraites, puis cherchez-les, filtrez-les et téléchargez-les.
      icon: tabler-icons/outline/database
      href: /data
      links:
        - label: Plateforme de données
          href: /data
        - label: Créer votre base de données
          href: /data#création-de-votre-base-de-données
    - title: Apprentissage automatique
      text: Appliquez l'apprentissage automatique aux données des matériaux, avec des notebooks prêts à lancer et à adapter.
      icon: tabler-icons/outline/brain
      href: /notebooks
      links:
        - label: Formation ML
          href: /notebooks/ml-training
        - label: Débruitage Raman
          href: /notebooks/raman-denoising

next_steps:
  - title: Calculer sur un cluster
    text: Le même conteneur, sur plus de cœurs
    icon: tabler-icons/outline/server
    href: /documentation/getting-started/laptop-to-cluster
  - title: Utiliser un centre de calcul
    text: Jean Zay, Adastra, Irene et les clusters du GRICAD
    icon: tabler-icons/outline/building
    href: /documentation/getting-started/computing-centers
  - title: Utiliser un GPU
    text: Donner accès à la carte graphique depuis un conteneur
    icon: tabler-icons/outline/cpu
    href: /documentation/apptainer/apptainer-gpu
  - title: Publier mes résultats
    text: Les rendre reproductibles et citables
    icon: tabler-icons/outline/certificate
    href: /documentation/getting-started/reproducible-results
  - title: Automatiser de nombreux calculs
    text: Les enchaîner et les tracer avec AiiDA
    icon: tabler-icons/outline/route
    href: /documentation/aiida/aiida
  - title: Réutiliser un workflow
    text: Des chaînes de calculs toutes prêtes
    icon: tabler-icons/outline/git-branch
    href: /workflows
  - title: Résoudre un problème
    text: Les erreurs les plus fréquentes, et leurs solutions
    icon: tabler-icons/outline/lifebuoy
    href: /documentation/getting-started/troubleshooting
  - title: Trouver une réponse
    text: Les questions qu'on nous pose le plus souvent
    icon: tabler-icons/outline/help-circle
    href: /faqs
---

DIAMOND couvre trois thèmes pour la communauté des matériaux, qui s'alimentent l'un l'autre : les codes et workflows, les données et bases de données, et l'apprentissage automatique. Cette documentation porte sur le premier ; les deux autres ont leurs propres pages.

{{< platform-map >}}

## Codes et workflows {#codes-and-workflows}

Nous proposons les codes qu'utilise la communauté, [dans des conteneurs]({{% ref "/documentation/apptainer/containers" %}}). Un conteneur réunit un code avec tout son environnement et sa configuration : le code est prêt à lancer, sans rien installer ni compiler. Voyez-le comme un ordinateur à part, déjà configuré pour vous, que vous pouvez ouvrir depuis n'importe où.

Les sections suivantes montrent comment mener des analyses avec les solutions que nous proposons. Choisissez un exemple, et laissez-vous guider : chacun montre son résultat, et ce à quoi ce résultat est comparé.

### Exemples classiques

Des calculs classiques aux réponses bien connues : de quoi apprendre un code, et constater qu'il donne ce que disent les manuels.

{{< examples group="textbook" >}}

Vous cherchez un code précis ? Son tutoriel, sous *Utilisation*, se trouve sur [sa page dans Codes]({{% ref "/codes" %}}).

## Aller plus loin

{{< next-steps >}}

## Apprendre les outils

- **Apptainer**, pour lancer nos conteneurs : [installez-le]({{% ref "/documentation/apptainer/install-apptainer" %}}), puis [apprenez ses commandes principales]({{% ref "/documentation/apptainer/apptainer-image" %}})
- **Guix**, pour construire et modifier des environnements logiciels : [installez-le]({{% ref "/documentation/guix/install-guix" %}}), puis [utilisez nos paquets]({{% ref "/documentation/guix/guix-package" %}})
