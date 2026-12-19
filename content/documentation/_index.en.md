---
title: Documentation
sidebar_expanded: true
aliases:
  - /documentation/home/
seo:
  description: "Start here for DIAMOND user documentation: Apptainer tutorials, Guix package guides, and help for using scientific containers on HPC clusters."
---

Stretch a copper crystal until it yields, find the gap of silicon, predict the stiffness of a polycrystal: each takes a few minutes, on your own computer, without compiling anything. Start with a result, then come back here to take it further.

{{< link-card title="Your first calculation in 15 minutes" description="From installation to a stress-strain curve" href="/documentation/getting-started/first-calculation" icon="tabler-icons/outline/rocket" >}}

## Choose a goal

{{< card-grid >}}
{{< link-card title="Compute a band structure" description="Silicon, with Quantum ESPRESSO" href="/documentation/tutorials/silicon-band-structure" icon="tabler-icons/outline/wave-sine" >}}
{{< link-card title="Predict the stiffness of a polycrystal" description="Copper, with Neper and AMITEX_FFTP" href="/documentation/tutorials/polycrystal-stiffness" icon="tabler-icons/outline/topology-star" >}}
{{< /card-grid >}}

Looking for a given code? Its tutorial, under *Usage*, is on [its page in Codes]({{% ref "/codes" %}}).

## Take it further

| I want to… | Read |
|---|---|
| run on a cluster | [From your laptop to a cluster]({{% ref "/documentation/getting-started/laptop-to-cluster" %}}) |
| use Jean Zay, Adastra, Irene or the GRICAD clusters | [Computing centers]({{% ref "/documentation/getting-started/computing-centers" %}}) |
| use a GPU | [Using a GPU]({{% ref "/documentation/apptainer/apptainer-gpu" %}}) |
| publish my results | [Make your results reproducible and citable]({{% ref "/documentation/getting-started/reproducible-results" %}}) |
| automate many calculations | [Using AiiDA]({{% ref "/documentation/aiida/aiida" %}}) and [our workflows]({{% ref "/workflows" %}}) |
| apply machine learning to my data | [ML notebooks]({{% ref "/notebooks/ml-training" %}}) |
| solve a problem | [Troubleshooting]({{% ref "/documentation/getting-started/troubleshooting" %}}) and [FAQ]({{% ref "/faqs" %}}) |

## Learn the tools

- **Apptainer**, to run our containers: [install it]({{% ref "/documentation/apptainer/install-apptainer" %}}), then [learn its main commands]({{% ref "/documentation/apptainer/apptainer-image" %}})
- **Guix**, to build and modify software environments: [install it]({{% ref "/documentation/guix/install-guix" %}}), then [use our packages]({{% ref "/documentation/guix/guix-package" %}})
