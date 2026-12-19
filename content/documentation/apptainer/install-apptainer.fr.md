---
title: "Comment installer Apptainer ?"
weight: 3
description: "Guide d'installation du logiciel de conteneurisation Apptainer sur Linux pour accéder aux images de codes scientifiques de la plateforme DIAMOND."
aliases:
  - /documentation/install/install-apptainer/
---

Ce tutoriel présente succinctement le processus d'installation du logiciel de conteneurisation [Apptainer](https://apptainer.org/). Il est d'ailleurs largement basé sur les [instructions d'installations officielles](https://apptainer.org/docs/admin/latest/installation.html), et nous vous invitons à consulter ces ressources pour plus de détails.

Le logiciel fonctionne sur toute distribution Linux moderne ; il ne tourne pas de façon native sur Windows et MacOS, n'étant pas compatible avec les noyaux de ces systèmes d'exploitation. Pour ces plateformes, une solution de machine virtuelle ou un conteneur Docker est préconisée : plus d'informations [ici](https://apptainer.org/docs/admin/latest/installation.html#installation-on-windows-or-mac).

Enfin, ce tutoriel se concentre sur les versions en cours d'exploitation : si vous utilisez une version de distribution Linux qui n'est plus supportée (par exemple CentOS 7 ou Ubuntu 18.04) et que vous rencontrez une erreur difficile à résoudre, n'hésitez pas à [nous contacter](/contact/) !

{{< video-with-consent id="0mDywp6CN30" >}}

## Installation de paquets Ubuntu


{{< video-with-consent id="ZACVgNrc-ek" >}}

### Commande en une ligne

Les commandes à lancer pour l'installation des paquets Ubuntu sont les suivantes :

```bash
sudo apt update
sudo apt install -y software-properties-common
sudo add-apt-repository -y ppa:apptainer/ppa
sudo apt update
sudo apt install -y apptainer
```

### Détail des étapes

Pour installer directement les paquets Ubuntu pré-construits destinés aux architectures `amd64` et `arm64`, il faut pouvoir accéder aux _archives de paquets personnels_ (Personal Package Archive - PPA) d'Apptainer.

Dans un premier temps, il faut donc s'assurer d'avoir accès à la commande `add-apt-repository` :

```bash
sudo apt update
sudo apt install -y software-properties-common # Pour pouvoir lancer la commande de la ligne suivante
sudo add-apt-repository -y ppa:apptainer/ppa
```

Ensuite, on termine l'installation ainsi :

```bash
sudo apt update
sudo apt install -y apptainer
```

## Installation de paquets Debian


{{< video-with-consent id="6J1iYrv9gzU" >}}

### Commande en une ligne

Les commandes à lancer pour l'installation des paquets Debian sont les suivantes :

```bash
sudo apt update
sudo apt install -y wget
cd /tmp
wget https://github.com/apptainer/apptainer/releases/download/v1.6.1/apptainer_1.6.1_amd64.deb
sudo apt install -y ./apptainer_1.6.1_amd64.deb
```

Ces commandes valent pour Debian 12. Sous Debian 13, utilisez le fichier `apptainer_1.6.1-trixie+_amd64.deb`. Les versions plus récentes figurent sur la [page des versions](https://github.com/apptainer/apptainer/releases).

### Détail des étapes

Pour installer les paquets Debian pré-construits uniquement destinés aux architectures `amd64`, il faut accéder au dépôt GitHub contenant le paquet en installant `wget` :

```bash
sudo apt update
sudo apt install -y wget
```

Une fois `wget` disponible, on récupère le paquet `.deb` avant de l'installer sur la machine :

```bash
cd /tmp
wget https://github.com/apptainer/apptainer/releases/download/v1.6.1/apptainer_1.6.1_amd64.deb
sudo apt install -y ./apptainer_1.6.1_amd64.deb
```

## Installation RedHat, Fedora, CentOS


{{< video-with-consent id="OuMyAWsiDDY" >}}


{{< video-with-consent id="BQXcLOYe5Hw" >}}

### Paquets RPMs depuis EPEL ou Fedora

Les paquets sont également disponibles via EPEL (Extra Packages for Enterprise Linux).
Sous RedHat, il est préalablement nécessaire de pouvoir accéder aux dépôts EPEL :

```bash
sudo yum install -y epel-release
```

Dès lors, on peut installer les paquets ainsi :

```bash
sudo yum install -y apptainer
```

### Paquets RPMs depuis GitHub

À l'arrivée de chaque nouvelle version, un paquet RPM (RedHat Package Manager) est disponible sur GitHub :

```bash
sudo yum install -y https://github.com/apptainer/apptainer/releases/download/v1.6.1/apptainer-1.6.1-1.x86_64.rpm
```

Sous RedHat et ses dérivés, ce paquet nécessite les dépôts EPEL activés ci-dessus.

## Installation sans droits superutilisateur


{{< video-with-consent id="tAsmuzLtVZI" >}}

Pour les utilisateurs sans droits administrateurs sur leur machine, il est également possible de recourir à un script installant des binaires pré-construits, comprenant une variété d'utilitaires dont Apptainer dépend. Le script fonctionne pour les distributions dérivées de Red Hat Enterprise Linux, mais aussi pour Fedora, SUSE/OpenSUSE, Debian, et Ubuntu. Il est toutefois nécessaire d'avoir accès (via la variable `$PATH`) aux outils suivants : `curl` `rpm2cpio` `cpio`.

Pour exécuter ce script, lancez la commande suivante :

```bash
curl -s https://raw.githubusercontent.com/apptainer/apptainer/main/tools/install-unprivileged.sh | \
    bash -s - install-dir
```

Toutefois, notez que pour exécuter Apptainer, la commande globale n'est pas directement accessible et il faut à la place lancer `install-dir/bin/apptainer`. Nous vous suggérons de créer un alias `apptainer` pointant vers cet exécutable dans votre `~/.bashrc` ou `~/.bash_aliases`.

## Installation sur Windows / MacOS

Pour les utilisateurs et utilisatrices Windows, une page de documentation dédiée est disponible [ici](/documentation/apptainer/apptainer-windows).

Pour les utilisateurs Mac, il est recommandé d'utiliser Lima via Homebrew sur la [documentation d'Apptainer](https://apptainer.org/docs/admin/main/installation.html#mac).

## Et ensuite ?

[Lancez votre premier calcul]({{% ref "/documentation/getting-started/first-calculation" %}}) : un essai de traction sur un cristal de cuivre, en 15 minutes environ.
