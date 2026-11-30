---
title: What is a container?
# Shown at the top of every code page by codes/single.html, never on its own
build:
  render: never
  list: never
---

{{< callout context="note" title="What is a container?" icon="tabler-icons/outline/box" >}}
A container is a box holding a piece of software together with everything it
needs to run. You download the box and open it: nothing to install or
configure, and the software behaves the same on your laptop, on a lab server
or on a supercomputer.

{{< details "A little more detail" >}}
Installing a scientific code often means compiling it and finding versions of
dozens of libraries that work together, and these differ from one machine to
the next. A container **image** packs the code, its libraries and a minimal
operating system into a single file (with Apptainer, a `.sif` file). Running
it starts the code inside that environment, while your own files stay within
reach. The same image gives the same results, today or in five years: this is
what makes a calculation reproducible.
{{< /details >}}

{{< details "The technical view" >}}
A container is a set of processes isolated by Linux namespaces, running on
the root file system stored in the image. Unlike a virtual machine, it shares
the host's kernel: no hypervisor and no guest system to boot, so performance
is close to native, MPI and GPUs included (`--nv` with Apptainer). Apptainer
runs as the user who starts it, without a root daemon, and mounts `$HOME` and
the current directory by default, which makes it suited to HPC clusters;
Docker images can be converted. More in
[About containers]({{< ref "/documentation/use/containers" >}}) and
[About Apptainer]({{< ref "/documentation/use/apptainer" >}}).
{{< /details >}}
{{< /callout >}}
