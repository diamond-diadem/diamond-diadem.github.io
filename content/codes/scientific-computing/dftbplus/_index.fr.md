---
title: DFTB+
linkTitle: DFTB+
description: "DFTB+ est un logiciel de chimie quantique semi-empirique basé sur la méthode DFTB pour les simulations atomistiques rapides, disponible sur DIAMOND."
tagline: "Liaisons fortes fondées sur la DFT"
scale: electronic
website: "https://www.dftbplus.org/"
---

Voici la commande pour télécharger l'image du conteneur. Si vous ne savez pas comment utiliser le conteneur une fois téléchargé, consultez la page [Utilisation]({{% ref "/codes/scientific-computing/dftbplus/usage" %}}).

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull dftbplus.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/dftbplus.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/dftbplus
docker tag gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/dftbplus dftbplus
```

La seconde commande n'est pas nécessaire pour télécharger l'image. Elle lui donne le nom court `dftbplus`, dont le tutoriel [Utilisation]({{% ref "/codes/scientific-computing/dftbplus/usage" %}}) a besoin.
{{< /tab >}}
{{< /tabs >}}

**DFTB+ (Density Functional Tight Binding Plus)** est un logiciel open-source conçu pour effectuer des calculs dans le domaine de la chimie computationnelle et de la physique des matériaux. Basé sur la méthode Tight Binding dérivée de la théorie de la fonctionnelle de la densité (DFT), DFTB+ offre un compromis efficace entre précision et performance pour l'étude de systèmes électroniques. Il est utilisé pour modéliser les propriétés électroniques, géométriques et dynamiques des molécules et matériaux, y compris les grandes structures atomiques. Le logiciel supporte des calculs dans différents domaines tels que l'énergie, les forces, les vibrations, et les transitions électroniques. DFTB+ est hautement extensible et compatible avec une large gamme de types d'interactions grâce à ses modules configurables et sa documentation complète.

## Documentation DFTB+

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://www.dftbplus.org/" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://www.dftbplus.org/documentation.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Téléchargez des fichiers d'entrée" href="/downloads/dftbplus-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" >}}
