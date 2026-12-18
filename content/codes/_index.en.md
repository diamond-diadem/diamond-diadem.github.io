---
title: Codes and software
sidebar_expanded: true
# A code's own pages (Usage) are reached from the tabs on the code page, so
# the sidebar lists the code alone; their tab shows a terminal unless they
# set their own tablerIcon
cascade:
  - target:
      path: "/codes/*/*/**"
    params:
      sidebar_hidden: true
      tablerIcon: tabler-icons/outline/terminal-2
aliases:
  - /codes/home/
  - /codes/start-here/home/
seo:
  description: Hub for DIAMOND’s containerized scientific codes, Apptainer images, HPC
    workflow library, and materials simulation software catalog.
---

DIAMOND provides about thirty modeling and visualization codes, ranging from the electronic to the macroscopic scale. They were chosen with input from a community of researchers interested in materials and AI. [Tell us]({{% ref "/contact" %}}) if the one you need isn't in the list.

{{< details "In what form are the codes provided?" >}}
The codes are provided in containerized form. Why? So that they run identically and reliably on each of your machines (Windows or Linux, desktop computer or supercomputer). A container works like a flash drive with a program already installed on it.

- A containerized code **runs on any computer**.
- **It bundles the code and everything it needs to run** (so no installation, compilation, dependencies or admin rights are required). In particular, it runs where you cannot install anything: many HPC clusters will not let you install software, but they do let you run containers.
- **The code gives the same results, every time**: it runs in exactly the same environment on your laptop, your cluster and your colleague's machine. **Reproducibility** comes built in.
{{< /details >}}

{{< details "How to use it?" >}}
Every container below is ready to download and use right away. There is only one prerequisite: having access, on the machine, to the containerization software you will use. We provide Apptainer containers (designed for HPC) and Docker containers (more widely used).

Never used a container before? There is a small learning curve, and we have you covered: step-by-step tutorials on [installing Apptainer]({{% ref "documentation/apptainer/install-apptainer" %}}) and [using containerized codes]({{% ref "documentation/apptainer/apptainer-image" %}}), plus a real-world example for each container.

Still stuck? We are always [here to help]({{% ref "/contact" %}}).
{{< /details >}}

{{< codes-catalog >}}

{{< code-request >}}
