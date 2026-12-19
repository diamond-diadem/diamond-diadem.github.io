---
title: Documentation
sidebar_expanded: true
aliases:
  - /documentation/home/
seo:
  description: Page d'accueil de la documentation DIAMOND avec aide utilisateurs, tutoriels
    Apptainer, guides Guix et assistance sur les conteneurs scientifiques.
---

Étirer un cristal de cuivre jusqu'à ce qu'il cède, trouver le gap du silicium, prédire la rigidité d'un polycristal : chacun de ces calculs prend quelques minutes, sur votre ordinateur, sans rien compiler. Commencez par un résultat, puis revenez ici pour aller plus loin.

{{< link-card title="Votre premier calcul en 15 minutes" description="De l'installation à une courbe contrainte-déformation" href="/documentation/getting-started/first-calculation" icon="tabler-icons/outline/rocket" >}}

## Choisir un objectif

{{< card-grid >}}
{{< link-card title="Calculer une structure de bandes" description="Le silicium, avec Quantum ESPRESSO" href="/documentation/tutorials/silicon-band-structure" icon="tabler-icons/outline/wave-sine" >}}
{{< link-card title="Prédire la rigidité d'un polycristal" description="Le cuivre, avec Neper et AMITEX_FFTP" href="/documentation/tutorials/polycrystal-stiffness" icon="tabler-icons/outline/topology-star" >}}
{{< /card-grid >}}

Vous cherchez un code précis ? Son tutoriel, sous *Utilisation*, se trouve sur [sa page dans Codes]({{% ref "/codes" %}}).

## Aller plus loin

| Je veux… | À lire |
|---|---|
| calculer sur un cluster | [De votre ordinateur au cluster]({{% ref "/documentation/getting-started/laptop-to-cluster" %}}) |
| utiliser Jean Zay, Adastra, Irene ou les clusters du GRICAD | [Centres de calcul]({{% ref "/documentation/getting-started/computing-centers" %}}) |
| utiliser un GPU | [Utiliser un GPU]({{% ref "/documentation/apptainer/apptainer-gpu" %}}) |
| publier mes résultats | [Des résultats reproductibles et citables]({{% ref "/documentation/getting-started/reproducible-results" %}}) |
| automatiser de nombreux calculs | [Utiliser AiiDA]({{% ref "/documentation/aiida/aiida" %}}) et [nos workflows]({{% ref "/workflows" %}}) |
| appliquer l'apprentissage automatique à mes données | [Notebooks ML]({{% ref "/notebooks/ml-training" %}}) |
| résoudre un problème | [Résoudre un problème]({{% ref "/documentation/getting-started/troubleshooting" %}}) et [FAQ]({{% ref "/faqs" %}}) |

## Apprendre les outils

- **Apptainer**, pour lancer nos conteneurs : [installez-le]({{% ref "/documentation/apptainer/install-apptainer" %}}), puis [apprenez ses commandes principales]({{% ref "/documentation/apptainer/apptainer-image" %}})
- **Guix**, pour construire et modifier des environnements logiciels : [installez-le]({{% ref "/documentation/guix/install-guix" %}}), puis [utilisez nos paquets]({{% ref "/documentation/guix/guix-package" %}})
