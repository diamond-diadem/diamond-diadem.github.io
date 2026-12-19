---
title: À propos de Guix
seo:
  description: GNU Guix, le gestionnaire de paquets HPC choisi par DIAMOND, garantit
    des distributions reproductibles pour les logiciels scientifiques.
weight: 1
aliases:
  - /documentation/use/guix/
  - /about/guix/
---

[GNU Guix](https://guix.gnu.org) est un gestionnaire de paquets : comme `apt` ou `pip`, il installe des logiciels. Contrairement à eux, il peut aussi reconstruire le même environnement, à l'identique, des années plus tard. DIAMOND l'utilise pour construire ses conteneurs.

<a href="https://guix.gnu.org" target="_blank" rel="noopener noreferrer">
  <span class="logo-guix about" aria-hidden="true"></span>
</a>

## Guix ou un conteneur ?

| Vous voulez… | Utilisez |
|---|---|
| lancer un code tel quel | [Un conteneur]({{% ref "/documentation/apptainer/apptainer-image" %}}) |
| réunir plusieurs codes ou bibliothèques dans un même environnement | Guix |
| changer la version d'une dépendance ou les options d'un code | Guix |
| reconstruire l'une de nos images depuis les sources | Guix |

## Ce qu'il rend possible

**Essayer un code sans l'installer.** L'environnement n'existe que le temps de son utilisation :

```bash
guix shell --pure quantum-espresso openmpi@4
```

**Remonter le temps.** Un fichier enregistre l'état exact de chaque paquet ; le même environnement peut ensuite être reconstruit :

```bash
guix time-machine -C channels-stable.scm -- shell --pure quantum-espresso openmpi@4
```

**Faire cohabiter des versions incompatibles.** Deux codes qui exigent deux versions d'une même bibliothèque ne se gênent pas, et ne perturbent pas les logiciels de votre système.

Guix fonctionne sur toute distribution Linux. Il est open source, et une partie de son développement a lieu dans des instituts de recherche français.

## Et ensuite ?

- [Installer Guix]({{% ref "/documentation/guix/install-guix" %}})
- [Utiliser les paquets DIAMOND]({{% ref "/documentation/guix/guix-package" %}}), nécessaires aux commandes ci-dessus
