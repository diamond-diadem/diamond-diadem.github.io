---
title: Comment utiliser l'image Apptainer de Code_Aster ?
linkTitle: Utilisation
description: "Lancer l'image Apptainer de Code_Aster puis essayer le cas test forma00a."
---

# Utilisation de Code_Aster

## Documentation

- [Documentation officielle Code_Aster 17](https://code-aster.org/doc/v17/manuals/man_u/other_pages/home/)
- [Site officiel Code_Aster](https://code-aster.org/fr)

Ce guide utilise l'image Apptainer Code_Aster 17.4.0 (`code_aster_17.4.0.sif`) et un cas test fourni directement avec l'installation de Code_Aster : `forma00a`.

Le conteneur expose déjà les commandes Code_Aster dans son environnement : **aucune modification manuelle du `PATH` n'est nécessaire**.

## 1. Préparer le répertoire de travail

Sur la machine hôte, créez un répertoire qui accueillera les fichiers d'entrée et les résultats :

```bash
mkdir -p code_aster_work
cd code_aster_work
```

## 2. Ouvrir le conteneur

Depuis le répertoire contenant l'image SIF, lancez :

```bash
apptainer shell --bind "$PWD:/home/user/data" --pwd /home/user/data path/to/code_aster_17.4.0.sif
```

Cette commande :

- ouvre un shell interactif dans le conteneur ;
- monte le répertoire `code_aster_work` de l'hôte dans `/home/user/data` ;
- place directement le terminal dans `/home/user/data` ;
- conserve les fichiers créés dans ce répertoire sur la machine hôte.

Vérifiez que le lanceur est disponible :

```bash
which run_aster
run_aster --help
```

## 3. Copier les fichiers du cas test fourni dans le conteneur

Dans cette image, le cas `forma00a` se trouve ici :

```text
/opt/spack/opt/spack/linux-zen2/code-aster-17.4.0-ecm2bfgr5obydotnlte6xilvggppqnap/share/aster/tests/
```

Il contient notamment les fichiers suivants :

| Fichier | Rôle |
|---|---|
| `forma00a.comm` | Commandes Code_Aster du calcul |
| `forma00a.export` | Fichier de lancement qui référence les entrées et sorties |
| `forma00a.mmed` | Maillage au format MED |
| `forma00a.datg` | Fichier associé à la génération du cas test |

Depuis le shell Apptainer, copiez ces fichiers dans le répertoire de travail :

```bash
cp /opt/spack/opt/spack/linux-zen2/code-aster-17.4.0-ecm2bfgr5obydotnlte6xilvggppqnap/share/aster/tests/forma00a.* .
```

Vérifiez que les fichiers ont été copiés :

```bash
ls -lh /home/user/data/forma00a.*
```

Vous devez retrouver les quatre fichiers dans `/home/user/data`.

## 4. Lancer le calcul

Depuis le shell du conteneur :

```bash
run_aster forma00a.export
```

Le fichier `.export` indique à `run_aster` les fichiers d'entrée et de sortie du calcul. Le calcul est exécuté à partir du cas test livré avec la version de Code_Aster installée dans le conteneur.

Après l'exécution, examinez les fichiers générés :

```bash
ls -lah /home/user/data
```

Consultez notamment le fichier de messages (`.mess`) ou le répertoire de résultats créé par `run_aster` pour vérifier le déroulement du calcul.

## 5. Visualiser le maillage MED

Le fichier `forma00a.mmed` est un fichier au format MED. L'extension `.mmed` est utilisée pour des fichiers MED ; elle ne désigne pas un format de maillage différent.

Pour visualiser le maillage, utilisez un logiciel prenant en charge MED, par exemple SALOME avec son module Mesh, ou ParaView avec le lecteur `MEDReader` installé et chargé.

Dans ParaView, si `MEDReader` est disponible :

1. Ouvrez **File → Open**.
2. Sélectionnez `forma00a.mmed`. Si le filtre de fichiers masque cette extension, choisissez l'affichage de tous les fichiers.
3. Cliquez sur **Apply** pour afficher le maillage.

La disponibilité de `MEDReader` dépend de la distribution et de la compilation de ParaView. Certaines versions installées depuis les dépôts Ubuntu ne fournissent pas ce lecteur.

## 6. Fermer le conteneur

Lorsque vous avez terminé :

```bash
exit
```

Les fichiers de `/home/user/data` restent accessibles sur la machine hôte dans `code_aster_work`, car ce répertoire a été monté dans le conteneur.

## 7. Références

- [Documentation officielle de Code_Aster](https://code-aster.org/doc/v17/manuals/man_u/other_pages/home/)
- [Site officiel de Code_Aster](https://code-aster.org/fr)
- [Dépôt officiel de l'image Code_Aster 17.4.0](https://open-simulation-center.org/fr/downloads/code_aster/code_aster/17.4)
