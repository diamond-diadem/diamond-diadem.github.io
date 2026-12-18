---
title: VESTA
linkTitle: VESTA
description: "VESTA est un logiciel de visualisation 3D de structures cristallines et densités électroniques pour la science des matériaux, disponible sur DIAMOND."
tagline: "Structures cristallines et densités électroniques"
scale: electronic
website: "https://jp-minerals.org/vesta/"
---

<h4 align="center">"<b>V</b>isualization for <b>E</b>lectronic and <b>ST</b>ructural <b>A</b>nalysis"</h4>

---
Voici la commande pour télécharger l'image du conteneur. Si vous ne savez pas comment utiliser le conteneur une fois téléchargé, consultez la page [Comment interagir avec une image Apptainer ?]({{% ref "/documentation/apptainer/apptainer-image" %}}).

{{< tabs "apptainer_docker" >}}
{{< tab "Apptainer" >}}
```bash
apptainer pull vesta.sif oras://gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/vesta.sif:latest
```
{{< /tab >}}
{{< tab "Docker" >}}
```bash
docker pull gricad-registry.univ-grenoble-alpes.fr/diamond/apptainer/apptainer-singularity-projects/vesta
```
{{< /tab >}}
{{< /tabs >}}

VESTA est un programme de visualisation 3D conçu pour les scientifiques et ingénieurs travaillant dans les domaines de la cristallographie, de la science des matériaux, et de la chimie. Il permet l'affichage et l'analyse de structures cristallines et de données électroniques, facilitant ainsi la compréhension des propriétés matérielles.

### Caractéristiques principales

1. **Visualisation des structures cristallines** :
   - Affichage en 3D de structures atomiques avec une grande précision.
   - Représentation des polyèdres de coordination et des réseaux de liaison.
   - Personnalisation des styles de rendu (sphères, bâtons, polyèdres, etc.).

2. **Analyse des données électroniques** :
   - Affichage des densités électroniques et des surfaces isodensités.
   - Visualisation des fonctions d’onde et des densités de probabilité.

3. **Manipulation des structures** :
   - Construction et modification de structures cristallines.
   - Création de supercellules et de défauts cristallins.
   - Symétrie : identification et application des éléments de symétrie.

4. **Compatibilité et formats de fichiers** :
   - Supporte de nombreux formats de fichiers standards (CIF, VASP, Gaussian, etc.).
   - Exportation des visualisations en formats d'images populaires (PNG, JPEG) et en modèles 3D (VRML).

5. **Fonctionnalités avancées** :
   - Calcul des distances interatomiques, des angles de liaison, et des longueurs de liaison.
   - Génération de diagrammes de diffraction de rayons X théoriques.
   - Intégration de données expérimentales et théoriques pour une analyse comparative.

6. **Interface utilisateur** :
   - Interface graphique intuitive avec des menus et des options faciles à naviguer.
   - Outils de sélection et de manipulation interactifs pour une analyse détaillée.

### Applications typiques

- Recherche en matériaux : exploration et modélisation de nouvelles phases de matériaux.
- Chimie théorique : visualisation des résultats de calculs de chimie quantique.
- Cristallographie : analyse de structures cristallines déterminées expérimentalement.
- Enseignement : outil pédagogique pour illustrer les concepts de structure des matériaux et de chimie.

VESTA se distingue par sa capacité à combiner des fonctions de visualisation sophistiquées avec des outils d’analyse robustes, rendant accessible l’étude détaillée des structures atomiques et des propriétés électroniques à un large éventail de professionnels et d'étudiants dans les sciences des matériaux.

## Tutoriel

{{< link-card title="Contenu à venir" description="<i>Apprenez à utiliser cette image de conteneur</i>" href="#bottom" icon="tabler-icons/outline/package" disabled="true" class="mb-0" >}}

## Documentation VESTA

{{< card-grid >}}
{{< link-card title="Site officiel" href="https://jp-minerals.org/vesta/" target="_blank" icon="tabler-icons/outline/world-www"  class="mb-0" >}}
{{< link-card title="Documentation officielle" href="https://jp-minerals.org/vesta/en/doc.html" target="_blank" icon="tabler-icons/outline/book" class="mb-0" >}}
{{< /card-grid >}}

## Exemples

{{< link-card title="Contenu à venir" description="<i>Téléchargez des fichiers d'entrée</i>" href="#bottom" icon="tabler-icons/outline/file-export" disabled="true" class="mb-0" >}}
