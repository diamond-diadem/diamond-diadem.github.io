---
title: XCrySDen
linkTitle: XCrySDen
description: "XCrySDen est un logiciel de visualisation de structures cristallines et moléculaires pour les calculs de structure électronique, disponible sur DIAMOND."
tagline: "Visualiseur de structures cristallines et électroniques"
scale: electronic
website: "http://www.xcrysden.org/"
---

Voici la commande pour télécharger l'image du conteneur. Si vous ne savez pas comment utiliser le conteneur une fois téléchargé, consultez la page [Comment interagir avec une image Apptainer ?]({{% ref "/documentation/apptainer/apptainer-image" %}}).

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull xcrysden.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/xcrysden.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/xcrysden
```
{{< /tab >}}
{{< /tabs >}}

**XCrySDen** est une application logicielle graphique conçue pour la visualisation de structures cristallines, de systèmes moléculaires et de propriétés électroniques dans le cadre de la science des matériaux computationnelle. Il est largement utilisé avec des logiciels de théorie de la fonctionnelle de la densité (DFT) tels que Quantum ESPRESSO, VASP et Wien2k. XCrySDen permet la visualisation 3D des réseaux cristallins, des mailles élémentaires et des géométries moléculaires, tout en offrant des outils pour analyser les propriétés de symétrie et les chemins des points k dans l’espace réciproque. Le logiciel est compatible avec plusieurs formats de fichiers, comme CIF, POSCAR et XSF, offrant ainsi une grande flexibilité dans le traitement de différents ensembles de données. Basé sur Tcl/Tk, XCrySDen est léger et indépendant des plateformes, fonctionnant sur les systèmes Linux et macOS. Son interface conviviale et ses graphiques interactifs en font un outil efficace pour les chercheurs en physique de l’état solide, chimie et science des matériaux.

## Tutoriel

{{< link-card title="Contenu à venir" description="<i>Apprenez à utiliser cette image de conteneur</i>" href="#bottom" icon="tabler-icons/outline/package" disabled="true" class="mb-0" >}}

## Documentation XCrySDen

{{< card-grid >}}
{{< link-card title="Site officiel" href="http://www.xcrysden.org/" target="_blank" icon="tabler-icons/outline/world-www"  class="mb-0" >}}
{{< link-card title="Documentation officielle" href="http://www.xcrysden.org/Documentation.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Contenu à venir" description="<i>Téléchargez des fichiers d'entrée</i>" href="#bottom" icon="tabler-icons/outline/file-export" disabled="true" class="mb-0" >}}
