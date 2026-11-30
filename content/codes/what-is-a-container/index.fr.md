---
title: Qu'est-ce qu'un conteneur ?
# Affiché en tête de chaque page de code par codes/single.html, jamais seul
build:
  render: never
  list: never
---

{{< callout context="note" title="Qu'est-ce qu'un conteneur ?" icon="tabler-icons/outline/box" >}}
Un conteneur est une boîte qui renferme un logiciel avec tout ce dont il a
besoin pour fonctionner. Vous téléchargez la boîte et vous l'ouvrez : rien à
installer ni à configurer, et le logiciel se comporte de la même façon sur
votre ordinateur portable, sur un serveur du laboratoire ou sur un
supercalculateur.

{{< details "Un peu plus de détails" >}}
Installer un code scientifique demande souvent de le compiler et de trouver
des versions compatibles de dizaines de bibliothèques, qui diffèrent d'une
machine à l'autre. Une **image** de conteneur réunit le code, ses
bibliothèques et un système d'exploitation minimal dans un seul fichier (avec
Apptainer, un fichier `.sif`). L'exécuter lance le code dans cet
environnement, tout en laissant vos propres fichiers accessibles. La même
image donne les mêmes résultats, aujourd'hui comme dans cinq ans : c'est ce
qui rend un calcul reproductible.
{{< /details >}}

{{< details "Le point de vue technique" >}}
Un conteneur est un ensemble de processus isolés par les espaces de noms
(*namespaces*) de Linux, qui s'exécutent sur le système de fichiers racine
contenu dans l'image. Contrairement à une machine virtuelle, il partage le
noyau de l'hôte : ni hyperviseur ni système invité à démarrer, d'où des
performances proches du natif, MPI et GPU compris (`--nv` avec Apptainer).
Apptainer s'exécute sous l'identité de l'utilisateur qui le lance, sans démon
root, et monte par défaut `$HOME` et le répertoire courant, ce qui le rend
adapté aux clusters HPC ; les images Docker peuvent être converties. Pour en
savoir plus : [À propos des conteneurs]({{< ref "/documentation/use/containers" >}})
et [À propos d'Apptainer]({{< ref "/documentation/use/apptainer" >}}).
{{< /details >}}
{{< /callout >}}
