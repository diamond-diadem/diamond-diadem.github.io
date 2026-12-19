---
title: OpenFOAM
linkTitle: OpenFOAM
description: "OpenFOAM est une boîte à outils open source de mécanique des fluides numérique (CFD), disponible sous forme de conteneur Apptainer sur DIAMOND."
tagline: "Mécanique des fluides numérique"
scale: macroscopic
website: "https://openfoam.org/"
---

Voici la commande pour télécharger l'image du conteneur. Si vous ne savez pas comment utiliser le conteneur une fois téléchargé, consultez la page [Utilisation]({{% ref "/codes/scientific-computing/openfoam/usage" %}}).

```bash
apptainer pull openfoam14.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/openfoam14:latest
```

OpenFOAM est un logiciel open source de mécanique des fluides numérique (CFD), principalement utilisé pour simuler et analyser les écoulements de fluides et les transferts thermiques. Il permet de résoudre des problèmes complexes de turbulence, de combustion, d'écoulements multiphasiques et de phénomènes thermiques.

Il prend en charge de nombreuses méthodes numériques et de nombreux modèles physiques, ce qui permet aux chercheurs et aux ingénieurs de simuler le comportement des fluides dans des domaines variés, de l'aéronautique et de l'automobile à l'énergie et aux procédés industriels.

OpenFOAM est développé et maintenu par l'OpenFOAM Foundation. Il est distribué sous licence libre GNU General Public License (GPL) et largement utilisé dans la recherche académique et l'ingénierie industrielle.

## Documentation OpenFOAM

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://openfoam.org/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://doc.cfd.direct/openfoam/user-guide-v14/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}
