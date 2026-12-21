---
title: Documentation
sidebar_expanded: true
aliases:
  - /documentation/home/
seo:
  description: "Run a first calculation in minutes, try textbook examples, then take it further on clusters, with GPUs or AiiDA."

# The map opening the page: the platform's three topics, as the research loop
# joining them. Its introduction is the paragraph before it, in the body.
platform:
  summary: >-
    Calculations give results, results train models, and their predictions
    point to the next calculations.
  flows: [results, training data]
  pillars:
    - title: Codes and workflows
      text: Simulate materials, from the electron to the part, with ready-to-use codes and automated chains of calculations.
      icon: tabler-icons/outline/box
      href: "#codes-and-workflows"
      links:
        - label: Codes
          href: /codes
        - label: Workflows
          href: /workflows
    - title: Data and databases
      text: Keep raw files and the values extracted from them, then search, filter and download them.
      icon: tabler-icons/outline/database
      href: /data
      links:
        - label: Data platform
          href: /data
        - label: Create your database
          href: /data#creating-your-database
    - title: Machine learning
      text: Apply machine learning to materials data, with notebooks ready to run and to adapt.
      icon: tabler-icons/outline/brain
      href: /notebooks
      links:
        - label: ML training
          href: /notebooks/ml-training
        - label: Raman denoising
          href: /notebooks/raman-denoising

next_steps:
  - title: Run on a cluster
    text: The same container, on more cores
    icon: tabler-icons/outline/server
    href: /documentation/getting-started/laptop-to-cluster
  - title: Use a computing center
    text: Jean Zay, Adastra, Irene and the GRICAD clusters
    icon: tabler-icons/outline/building
    href: /documentation/getting-started/computing-centers
  - title: Use a GPU
    text: Give a container access to the graphics card
    icon: tabler-icons/outline/cpu
    href: /documentation/apptainer/apptainer-gpu
  - title: Publish my results
    text: Make them reproducible and citable
    icon: tabler-icons/outline/certificate
    href: /documentation/getting-started/reproducible-results
  - title: Automate many calculations
    text: Chain them and trace them with AiiDA
    icon: tabler-icons/outline/route
    href: /documentation/aiida/aiida
  - title: Reuse a workflow
    text: Ready-made chains of calculations
    icon: tabler-icons/outline/git-branch
    href: /workflows
  - title: Solve a problem
    text: The errors seen most often, and their fixes
    icon: tabler-icons/outline/lifebuoy
    href: /documentation/getting-started/troubleshooting
  - title: Find an answer
    text: The questions we hear most often
    icon: tabler-icons/outline/help-circle
    href: /faqs
---

DIAMOND solves three high-friction issues the materials community finds on its every-day research tasks, which feed one another: codes and workflows, data and databases, and machine learning.

{{< platform-map >}}

## Codes and workflows {#codes-and-workflows}

We provide the codes the community uses, [inside containers]({{% ref "/documentation/apptainer/containers" %}}). A container holds a code together with its whole environment and configuration, so the code is ready to run, with nothing to install or compile. Think of it as a separate computer, already set up for you, that you can open from anywhere.

The following sections show how to carry out analyses with the solutions we provide. Pick an example, and let it guide you: each one shows its result, and what that result is checked against.

### Textbook examples

Classic calculations with well-known answers: the place to learn a code, and to see that it gives what the textbooks say.

{{< examples group="textbook" >}}

Looking for a given code? Its tutorial, under *Usage*, is on [its page in Codes]({{% ref "/codes" %}}).

## Take it further

{{< next-steps >}}

## Learn the tools

- **Apptainer**, to run our containers: [install it]({{% ref "/documentation/apptainer/install-apptainer" %}}), then [learn its main commands]({{% ref "/documentation/apptainer/apptainer-image" %}})
- **Guix**, to build and modify software environments: [install it]({{% ref "/documentation/guix/install-guix" %}}), then [use our packages]({{% ref "/documentation/guix/guix-package" %}})
