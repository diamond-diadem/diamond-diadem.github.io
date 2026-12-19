---
title: About Guix
seo:
  description: GNU Guix delivers reproducible HPC software stacks for DIAMOND, providing
    a dependable package manager for scientific tooling distribution.
weight: 1
aliases:
  - /documentation/use/guix/
  - /about/guix/
---

[GNU Guix](https://guix.gnu.org) is a package manager: like `apt` or `pip`, it installs software. Unlike them, it can also rebuild the same environment, identically, years later. DIAMOND uses it to build its containers.

<a href="https://guix.gnu.org" target="_blank" rel="noopener noreferrer">
  <span class="logo-guix about" aria-hidden="true"></span>
</a>

## Guix or a container?

| You want to… | Use |
|---|---|
| run a code as it is | [A container]({{% ref "/documentation/apptainer/apptainer-image" %}}) |
| combine several codes or libraries in one environment | Guix |
| change the version of a dependency, or the options of a code | Guix |
| rebuild one of our images from source | Guix |

## What it makes possible

**Try a code without installing it.** The environment exists only while you use it:

```bash
guix shell --pure quantum-espresso openmpi@4
```

**Go back in time.** A file records the exact state of every package; the same environment can then be rebuilt from it:

```bash
guix time-machine -C channels-stable.scm -- shell --pure quantum-espresso openmpi@4
```

**Keep conflicting versions side by side.** Two codes that need two versions of the same library do not disturb each other, or the software of your system.

Guix works on any Linux distribution. It is open source, and part of its development takes place in French research institutions.

## What next?

- [Install Guix]({{% ref "/documentation/guix/install-guix" %}})
- [Use the DIAMOND packages]({{% ref "/documentation/guix/guix-package" %}}), which the commands above need
