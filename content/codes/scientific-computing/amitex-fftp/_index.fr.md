---
title: AMITEX_FFTP
linkTitle: AMITEX_FFTP
description: "AMITEX-FFTP est un code de mécanique des matériaux par FFT pour simuler les comportements mécaniques multi-échelles, disponible sur DIAMOND."
tagline: "Mécanique des matériaux hétérogènes par FFT"
scale: microstructure
website: "https://amitexfftp.github.io/AMITEX/index.html"
---

Voici la commande pour télécharger l'image du conteneur. Si vous ne savez pas comment utiliser le conteneur une fois téléchargé, consultez la page [Utilisation]({{% ref "/codes/scientific-computing/amitex-fftp/usage" %}}).
{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull amitex_fftp.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/amitex_fftp.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/amitex_fftp
docker tag gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/amitex_fftp amitex_fftp
```

La seconde commande n'est pas nécessaire pour télécharger l'image. Elle lui donne le nom court `amitex_fftp`, dont le tutoriel [Utilisation]({{% ref "/codes/scientific-computing/amitex-fftp/usage" %}}) a besoin.
{{< /tab >}}
{{< /tabs >}}

**AMITEX_FFTP** est un solveur **distribué** basé sur les **FFT** pour la simulation mécanique **non linéaires** sur des **cellules unitaires hétérogènes** (décrites par des images 3D régulières). **AMITEX_FFTP** peut être utilisé aussi bien sur un ordinateur personnel, sur des clusters locaux que sur de grandes plateformes de **calcul haute performance (HPC)** afin de réaliser des simulations à grande échelle.

Le code combine une **implémentation massivement parallèle** avec une **interface utilisateur polyvalente** permettant de réaliser des simulations avec :

- des géométries complexes,
- diverses conditions de chargement,
- diverses lois de comportement (définies par l'utilisateur),
- petites déformations et grandes déformations,
- possibilité d’ajuster finement les sorties (résultats).

### Contenu principal de l'image

- **amitex_fftp v8.17.14** : `/bin/amitex_fftp`
```
     ├── openmpi
     └── fftw
```

- **LICENCE_AMITEX.pdf** : `/share/doc/amitex_fftp-8.17.14/LICENCE_AMITEX.pdf`
- **gnuplot** : `/bin/gnuplot`
- **mfront** : `/bin/mfront`
```
     ├── gcc
     ├── g++
     └── gfortran
```

## Documentation AMITEX_FFTP

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://amitexfftp.github.io/AMITEX/index.html" target="_blank" icon="tabler-icons/outline/world-www" class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://amitexfftp.github.io/AMITEX/user_guide/map-site-user.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Téléchargez des fichiers d'entrée" href="/downloads/amitex-tutorial-inputs.tar.gz" icon="tabler-icons/outline/file-export" class="mb-0" >}}
