---
title: Welcome to DIAMOND
lead: The digital platform of <a href="https://pepr-diadem.fr" target="_blank" rel="noopener noreferrer">PEPR DIADEM</a>
seo:
  title: DIAMOND
  description: "DIAMOND is the digital platform of PEPR DIADEM for materials simulation, offering Apptainer containers, scientific workflows, and materials databases."

# Home page content. Every text of the home page lives here, section by
# section, in the order they appear. Texts accept Markdown. Links point to
# site pages by their content path ("page"), so they follow the language.

hero:
  eyebrow: The digital platform of PEPR DIADEM
  title: "*Digital tools* to accelerate materials science"
  text: >-
    Ready-to-use codes, reproducible workflows and a platform for your data,
    with technical support.
  actions:
    - label: Find my solution
      dialog: solution-finder
    - label: Ask for help
      page: /contact
  # "need" words the service as its button in the solution finder
  services:
    - icon: tabler-icons/outline/box
      title: Containerized codes
      text: Ready-to-use versions of the codes you use.
      page: /codes
      need: I’m looking for a code
    - icon: tabler-icons/outline/route
      title: Workflows
      text: Automated, traceable simulation pipelines.
      page: /workflows
      need: I’d like a workflow
    - icon: tabler-icons/outline/notebook
      title: ML notebooks
      text: Machine learning applied to materials data.
      page: /notebooks
      need: I want to try machine learning
    - icon: tabler-icons/outline/database
      title: Data
      text: Store, share and analyze your data.
      page: /data
      need: I have data to manage
  # Who may use what, so that no visitor has to write in to find out
  access:
    - icon: tabler-icons/outline/world
      title: Open to everyone
      text: Codes, workflows, notebooks and documentation
    - icon: tabler-icons/outline/users-group
      title: Priority to PEPR DIADEM members
      text: Direct support and the data platform

# The popup behind "Find my solution": a search field, then the services of the
# hero above as buttons. What the search finds, every
# code, workflow, notebook, guide and FAQ, needs no upkeep; synonyms can be
# added in data/finder.yaml.
finder:
  title: Tell us what brings you here
  searchLabel: Describe your need
  placeholder: "Molecular dynamics, phase diagram, Windows…"
  empty: Nothing matches these words yet. Try a method, a material or the name of a code, or ask us directly.
  siteSearch: Search every page for
  help:
    text: Can’t find it? Our engineers can point you in the right direction.
    label: Ask for help
    page: /contact

codes:
  eyebrow: Containerized codes
  icon: tabler-icons/outline/box
  title: Containerized, ready-to-use, and reproducible software
  text: >-
    Codes and software covering a wide range of applications: numerical simulation
    from the atomic to the macroscopic scale, associated visualization, experimental
    data analysis, and much more. They are distributed as ready-to-use containers,
    which guarantee a consistent and reproducible runtime environment on a wide
    variety of systems, from workstations to supercomputers, on both Windows and
    Linux.
  principlesTitle: Built on the FAIR principles
  principles:
    - letter: F
      title: Findable
      text: Every code has its own page, indexed and searchable.
    - letter: A
      title: Accessible
      text: Public images, pulled with a single command.
    - letter: I
      title: Interoperable
      text: Provided as containers which run on any system.
    - letter: R
      title: Reusable
      text: Pinned versions and Guix recipes rebuild the same environment.
  featured:
    - /codes/scientific-computing/lammps
    - /codes/scientific-computing/quantum-espresso
    - /codes/scientific-computing/abinit
    - /codes/scientific-computing/cp2k
    - /codes/scientific-computing/plumed
    - /codes/scientific-computing/freefem
    - /codes/visualisation/ovito
    - /codes/visualisation/paraview
  # Replaces the text above on screen (it stays for screen readers): the
  # problem a container solves, then what it gives
  schema:
    caption: >-
      No more installing and configuring the code and its libraries by hand: a single file, the container, bundles everything needed and guarantees a consistent runtime environment, whatever machine you use.
    before:
      label: Installing by hand
      items: [gcc 12.2, OpenMPI 4.1, FFTW 3.3, BLAS, Python 3.11, CUDA 12]
      problem: Version conflicts
    after:
      label: One container
      image:
        label: lammps.sif
        tip: container
      targets:
        - icon: tabler-icons/outline/device-laptop
          label: Workstation
          tip: workstation
        - icon: tabler-icons/outline/cpu
          label: Supercomputer
          tip: cluster
        - icon: tabler-icons/outline/server
          label: Lab compute server
      result:
        label: Full reproducibility
        tip: reproducibility
    # The popups of the diagram's clickable items, which name them by key
    # ("tip"). Keys are unique on the page.
    tips:
      container:
        icon: tabler-icons/outline/box
        title: "One file, the whole code"
        text: >-
          A `.sif` file is a container: LAMMPS with every library it needs, already configured. Download it and run it: there is nothing else to install except Apptainer, the tool that opens it.
        links:
          - icon: tabler-icons/outline/atom
            label: "Example: the LAMMPS image"
            page: /codes/scientific-computing/lammps
          - icon: tabler-icons/outline/list-search
            label: "All the available codes"
            page: /codes
      workstation:
        icon: tabler-icons/outline/device-laptop
        title: "On your own computer"
        text: >-
          On Linux, install Apptainer and the container is ready to run. On Windows, it runs through WSL2, the Linux system built into Windows.
        links:
          - icon: tabler-icons/outline/download
            label: "Install Apptainer"
            page: /documentation/apptainer/install-apptainer
          - icon: tabler-icons/outline/brand-windows
            label: "Use it on Windows"
            page: /documentation/apptainer/apptainer-windows
      cluster:
        icon: tabler-icons/outline/cpu
        title: "On a supercomputer"
        text: >-
          The file that runs on your computer also runs on a cluster, on one node or across several with MPI. In our LAMMPS tests, the container was as fast as a local installation.
        links:
          - icon: tabler-icons/outline/server-bolt
            label: "Run on a cluster"
            page: /documentation/apptainer/apptainer-hpc
          - icon: tabler-icons/outline/chart-bar
            label: "See the speed test"
            page: /documentation/apptainer/container-num-cost
      reproducibility:
        icon: tabler-icons/outline/rosette-discount-check
        title: "Why full reproducibility?"
        text: >-
          A container never changes: keep the file, and the same versions run today, in five years or on a colleague’s machine. Our Guix recipes can also rebuild that environment from source.
        links:
          - icon: tabler-icons/outline/box
            label: "What makes a container stable"
            page: /documentation/apptainer/containers
          - icon: tabler-icons/outline/package
            label: "The role of Guix"
            page: /documentation/guix/guix
  link:
    label: See all the codes
    page: /codes

workflows:
  eyebrow: Workflows
  icon: tabler-icons/outline/route
  title: From isolated tasks to automated, traceable pipelines
  text: >-
    Examples of workflows that automate and orchestrate chains of tasks by combining different
    codes and tools for simulation, visualization and analysis. This saves time and improves the
    reproducibility and traceability of results.
  points:
    - Fewer repetitive tasks and human errors
    - Complete traceability of data and parameters
    - Results that are easy to reproduce and share
  featured:
    - /workflows/saw
    - /workflows/aiida-diffusion-wf
  # Replaces the text above on screen (it stays for screen readers): the
  # MOFLearning workflow as an AiiDA provenance graph
  schema:
    caption: >-
      A workflow automates the sequence of calculations and other tasks and makes every step traceable: each result can be linked to its inputs, and the whole process can be reproduced exactly.
    inputs: [MOF structure, Gas and force field, Run parameters]
    inputLink: input
    workflow:
      label: WorkChain · AiiDA
      tip: workchain
    calculations:
      - title: Gas insertion
        text: Monte Carlo · LAMMPS
      - title: Equilibration
        text: MD · LAMMPS
      - title: Production
        text: MD · LAMMPS
    returnLink: return
    outputs:
      - label: Trajectories
      - label: Diffusion coefficient
        primary: true
        tip: provenance
    legend:
      data: Data
      calculation: Calculation
      workflow: Workflow
    # The popups of the diagram's clickable items, which name them by key
    # ("tip"). Keys are unique on the page.
    tips:
      workchain:
        icon: tabler-icons/outline/route
        title: "What is a WorkChain?"
        text: >-
          It is a workflow written for AiiDA, the workflow manager we use. It launches each calculation, waits for it, passes its results on to the next one and records every step.
        links:
          - icon: tabler-icons/outline/book
            label: "Get started with AiiDA"
            page: /documentation/aiida/aiida
          - icon: tabler-icons/outline/arrows-shuffle
            label: "Example: gas diffusion"
            page: /workflows/aiida-diffusion-wf
      provenance:
        icon: tabler-icons/outline/git-merge
        title: "Where does this number come from?"
        text: >-
          AiiDA keeps the link between a result and everything that produced it: structure, force field, parameters and calculations. You can retrace it years later, or show it to a reviewer.
        links:
          - icon: tabler-icons/outline/route
            label: "What a workflow brings"
            page: /workflows
          - icon: tabler-icons/outline/message-circle
            label: "Automate my calculations"
            page: /contact
  link:
    label: Explore the workflows
    page: /workflows

notebooks:
  eyebrow: ML notebooks
  icon: tabler-icons/outline/notebook
  title: Machine learning on materials data, ready to run
  text: >-
    We put machine learning into practice on materials science data:
    educational Jupyter notebooks that you can run, adapt and apply to your
    own datasets, and pipelines developed within PEPR DIADEM, published with
    the associated articles and datasets.
  points:
    - A complete path, from data quality assessment to Bayesian optimization
    - Ready-to-use notebooks you can run directly and adapt to your data
    - Pipelines reusable on your own data
  featured:
    - /notebooks/ml-training
    - /notebooks/raman-denoising
  # Replaces the text above on screen (it stays for screen readers): a
  # notebook cell from the Raman denoising pipeline, as it opens
  schema:
    caption: >-
      Ready-to-use Jupyter notebooks, applicable to real materials science data, such as this one, where an autoencoder is used to denoise a Raman spectrum.
    input: "In [3]:"
    code: |-
      denoised = autoencoder(noisy)
      plot(noisy, denoised)
    output: "Out[3]:"
    measured: Measured spectrum
    denoised: Denoised
    plotTip: denoising
    # The popups of the diagram's clickable items, which name them by key
    # ("tip"). Keys are unique on the page.
    tips:
      denoising:
        icon: tabler-icons/outline/wave-sine
        title: "How did the noise disappear?"
        text: >-
          An autoencoder, a small neural network, learned to tell the signal from the noise. It was trained on noisy spectra only, without any clean reference.
        links:
          - icon: tabler-icons/outline/wave-sine
            label: "See the Raman pipeline"
            page: /notebooks/raman-denoising
          - icon: tabler-icons/outline/school
            label: "Learn ML step by step"
            page: /notebooks/ml-training/guide
  link:
    label: Explore the ML notebooks
    page: /notebooks

data:
  eyebrow: Data
  icon: tabler-icons/outline/database
  title: A home for your materials data, from raw files to searchable records
  text: >-
    The DIAMOND data platform lets PEPR DIADEM projects upload, structure,
    retrieve and analyze heterogeneous data (experiments and simulations, raw
    files and manual entries) without needing any database expertise.
  points:
    - A database tailored to your project's own data model
    - Values extracted automatically from the files you upload
    - Raw files kept in a data lake, ready to download
  # Replaces the text above on screen (it stays for screen readers): the
  # three stages of the data platform, as on the Data page
  schema:
    caption: >-
      Results from experiments and simulations are gathered in one place, kept as raw files and extracted values, then searched, filtered and downloaded.
    stages:
      - title: Injection
        items:
          - icon: tabler-icons/outline/flask
            label: Experiments
          - icon: tabler-icons/outline/atom
            label: Simulations
          - icon: tabler-icons/outline/forms
            label: Manual entries
      - title: Management and processing
        stores:
          - icon: tabler-icons/outline/database
            label: Database
            text: extracted values
            primary: true
            tip: database
          - icon: tabler-icons/outline/archive
            label: Data lake
            text: raw files
      - title: Consultation
        items:
          - icon: tabler-icons/outline/search
            label: Search
          - icon: tabler-icons/outline/filter
            label: Filter
          - icon: tabler-icons/outline/download
            label: Download
    # The popups of the diagram's clickable items, which name them by key
    # ("tip"). Keys are unique on the page.
    tips:
      database:
        icon: tabler-icons/outline/database
        title: "The values you search"
        text: >-
          The database holds what describes your samples, machines and measurements. Values can be read automatically from the files you upload, and each record links back to its raw files in the data lake.
        links:
          - icon: tabler-icons/outline/database-plus
            label: "Create my database"
            page: /data
            anchor: creating-your-database
          - icon: tabler-icons/outline/sitemap
            label: "See the architecture"
            page: /data
            anchor: architecture-of-the-data-platform
  link:
    label: Discover the data platform
    page: /data

news:
  eyebrow: News
  icon: tabler-icons/outline/news
  title: Latest from DIAMOND
  count: 4
  link:
    label: All the news
    page: /news

faq:
  eyebrow: FAQ
  icon: tabler-icons/outline/help-circle
  title: Frequently asked questions
  text: The questions we hear most often. Can't find yours? Read the full FAQ or write to us.
  link:
    label: Read the full FAQ
    page: /faqs

contact:
  title: Let us handle the technical side of your research
  text: >-
    Need a code containerized, a workflow automated or a hand getting started?
    Our engineers answer your requests, giving priority to PEPR DIADEM members.
  actions:
    - label: Contact the team
      page: /contact
    - label: Read the documentation
      page: /documentation
---
