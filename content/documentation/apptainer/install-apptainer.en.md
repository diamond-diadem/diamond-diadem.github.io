---
title: How to install Apptainer?
weight: 3
description: "Installation guide for the Apptainer containerization software on Linux to access scientific code images available on the DIAMOND platform."
aliases:
  - /documentation/install/install-apptainer/
---

This tutorial summarizes how to install the container management software [Apptainer](https://apptainer.org/). It is largely based on [official installation instructions](https://apptainer.org/docs/admin/latest/installation.html), and one should read these more exhaustive resources for more details.

Apptainer works on any modern Linux distribution ; however, it is not compatible with Windows and MacOS host kernels and does not run natively on those. It is recommended to use virtualization solutions or a Docker container in such cases, which will not be covered in this topic : see more information [here](https://apptainer.org/docs/admin/latest/installation.html#installation-on-windows-or-mac).

Finally, this tutorial focuses on currently supported versions: if you are using a Linux distribution version that is no longer supported (for example, CentOS 7 or Ubuntu 18.04) and you encounter a difficult-to-resolve error, do not hesitate to [contact us]({{% ref "/contact/" %}})!

{{< video-with-consent id="0mDywp6CN30" >}}

## Install Ubuntu packages


{{< video-with-consent id="ZACVgNrc-ek" >}}

### One liner command

You can run the following commands to directly install Ubuntu packages :

```bash
sudo apt update
sudo apt install -y software-properties-common
sudo add-apt-repository -y ppa:apptainer/ppa
sudo apt update
sudo apt install -y apptainer
```

### Step-by-step detail

To install pre-built Ubuntu packages for `amd64` and `arm64` architectures, one needs to access Apptainer's _personal package archive_ (PPA).

First, run this to ensure access to the `add-apt-repository` command :

```bash
sudo apt update
sudo apt install -y software-properties-common # Mandatory to be able to run next command
sudo add-apt-repository -y ppa:apptainer/ppa
```

Then, finish the installation using :

```bash
sudo apt update
sudo apt install -y apptainer
```

## Install Debian packages


{{< video-with-consent id="6J1iYrv9gzU" >}}

### One liner command

You can run the following commands to directly install Debian packages :

```bash
sudo apt update
sudo apt install -y wget
cd /tmp
wget https://github.com/apptainer/apptainer/releases/download/v1.6.1/apptainer_1.6.1_amd64.deb
sudo apt install -y ./apptainer_1.6.1_amd64.deb
```

These commands are for Debian 12. On Debian 13, use the file `apptainer_1.6.1-trixie+_amd64.deb` instead. Newer versions are listed on the [releases page](https://github.com/apptainer/apptainer/releases).

### Step-by-step detail

To install pre-built Debian packages only for `amd64` architectures, one needs to access Apptainer's GitHub repository using `wget` :

```bash
sudo apt update
sudo apt install -y wget
```

Once `wget` is available, the `.deb` package can be downloaded and installed locally :

```bash
cd /tmp
wget https://github.com/apptainer/apptainer/releases/download/v1.6.1/apptainer_1.6.1_amd64.deb
sudo apt install -y ./apptainer_1.6.1_amd64.deb
```

## Installation for RedHat, Fedora, CentOS


{{< video-with-consent id="OuMyAWsiDDY" >}}


{{< video-with-consent id="BQXcLOYe5Hw" >}}

### RPM packages from EPEL or Fedora

RPM packages are also available through EPEL (Extra Packages for Enterprise Linux).
Using RedHat, one first has to gain access to EPEL repositories :

```bash
sudo yum install -y epel-release
```

From here, use the following to install the package :

```bash
sudo yum install -y apptainer
```

### RPM packages from GitHub

With each new version release, a RPM (RedHat Package Manager) package is available on GitHub :

```bash
sudo yum install -y https://github.com/apptainer/apptainer/releases/download/v1.6.1/apptainer-1.6.1-1.x86_64.rpm
```

On RedHat and its derivatives, this package needs the EPEL repositories enabled above.

## Install without superuser privileges


{{< video-with-consent id="tAsmuzLtVZI" >}}

For non-privileged users, a script is made available to install pre-built binaries together with several utilities mandatory to run Apptainer. The script works for Red Hat Enterprise Linux-derived systems, and also for Fedora, SUSE/OpenSUSE, Debian, and Ubuntu. It is however required to have access to `curl` `rpm2cpio` and `cpio` through the `$PATH` environment variable).

One can run the script using :

```bash
curl -s https://raw.githubusercontent.com/apptainer/apptainer/main/tools/install-unprivileged.sh | \
    bash -s - install-dir
```

Please note the global `apptainer` command will not be available with this installation, and it is required to call the executable using `install-dir/bin/apptainer`. We suggest to create an `apptainer` alias pointing to this executable in `~/.bashrc` or `~/.bash_aliases`.

## Install on Windows/MacOS

For Windows user, a dedicated documentation page can be found [here]({{% ref "/documentation/apptainer/apptainer-windows/" %}}).

For Mac users, it is recommended to use Lima via Homebrew on the [Apptainer documentation](https://apptainer.org/docs/admin/main/installation.html#mac).

## What next?

[Run your first calculation]({{% ref "/documentation/getting-started/first-calculation" %}}): a tensile test on a copper crystal, in about 15 minutes.
