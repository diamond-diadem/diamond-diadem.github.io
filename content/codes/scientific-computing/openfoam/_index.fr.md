---
title: Openfoam
linkTitle: Openfoam
weight: 1
description: "OpenFOAM est un logiciel open source de mécanique des fluides numérique (CFD) permettant de simuler et d'analyser les écoulements de fluides, disponible sous forme de conteneur Apptainer sur la plateforme DIAMOND."
tagline: "Simuler et analyser les écoulements de fluides"
scale: macroscopic
website: "https://www.openfoam.com/"
---

### Récupérer l'image du conteneur

```bash
apptainer pull openfoam.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/openfoam.sif:latest
```

OpenFOAM est un logiciel open source de mécanique des fluides numérique (CFD), principalement utilisé pour simuler et analyser les écoulements de fluides et les transferts thermiques. Il offre des fonctionnalités avancées pour résoudre des problèmes complexes liés à la mécanique des fluides, à la turbulence, à la combustion, aux écoulements multiphasiques et aux phénomènes thermiques.

OpenFOAM prend en charge de nombreuses méthodes numériques et modèles physiques, permettant aux chercheurs et aux ingénieurs de simuler le comportement des fluides dans des domaines variés, notamment l'aéronautique, l'automobile, l'énergie et les procédés industriels.

OpenFOAM est développé et maintenu par l'OpenFOAM Foundation. Il est distribué gratuitement sous licence libre GNU General Public License (GPL) et largement utilisé dans la recherche académique et l'ingénierie industrielle.

## Tutoriel

{{< link-card title="Apprendre à utiliser cette image de conteneur" href="/codes/scientific-computing/openfoam/usage" icon="tabler-icons/outline/package" class="mb-0" >}}

## Documentation Openfoam

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://www.openfoam.com/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://doc.openfoam.com/" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Contenu à venir" description="Télécharger les fichiers d'entrée" href="#bottom" icon="tabler-icons/outline/file-export" disabled="true" class="mb-0" >}}}
