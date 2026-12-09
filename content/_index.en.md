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
  title: You focus on the research. *We take care of the technical side.*
  # title: Digital tools to accelerate research in *materials science*
  text: >-
    We provide digital tools and technical support to assist with your research
    in materials science: the codes you need, ready-to-use; reproducible workflows;
    an infrastructure to help you collect, store, and organize your data;
    and related documentation.
  actions:
    - label: Ask for help
      page: /contact
    - label: Read the docs
      page: /documentation
  # Who may use what, so that no visitor has to write in to find out
  audience: >-
    Codes, workflows, notebooks and documentation are open to everyone.
    Direct support and the data platform are reserved for PEPR DIADEM members.
  image:
    alt: >-
      DIAMOND logo: a diamond linking accelerated design, databases and AI,
      and codes and workflows
  services:
    - icon: tabler-icons/outline/box
      title: Containerized codes
      text: Ready-to-run images of the codes you use.
      section: codes
    - icon: tabler-icons/outline/route
      title: Workflows
      text: Automated, traceable simulation pipelines.
      section: workflows
    - icon: tabler-icons/outline/notebook
      title: ML notebooks
      text: Machine learning applied to materials data.
      section: notebooks
    - icon: tabler-icons/outline/database
      title: Data
      text: Store, link and share your material data.
      section: data

codes:
  eyebrow: Containerized codes
  title: Containerized, ready-to-use, and reproducible software
  text: >-
    Software covering numerical simulations from the atomic to the macroscopic scale,
    associated visualization, experimental data analysis, and much more. They are provided
    as ready-to-use containers, thus operating identically and reliably across
    different environments (Windows or Linux, desktop or supercomputer)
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
      No more installing a code and a dozen libraries by hand: you download one file, the container, and it runs the same way on any machine.
    before:
      label: Installing by hand
      items: [gcc 12.2, OpenMPI 4.1, FFTW 3.3, BLAS, Python 3.11, CUDA 12]
      problem: Version conflicts
    after:
      label: One container
      image: lammps.sif
      targets:
        - icon: tabler-icons/outline/device-laptop
          label: Laptop
        - icon: tabler-icons/outline/server
          label: Lab server
        - icon: tabler-icons/outline/cpu
          label: Supercomputer
      result: Same result everywhere
  link:
    label: See all the codes
    page: /codes

workflows:
  eyebrow: Workflows
  title: From single runs to automated, traceable pipelines
  text: >-
    Examples of workflows that automate and orchestrate calculation chains by combining different
    code and simulation tools. This saves time and improves the reproducibility and traceability of
    results.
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
      A workflow runs a chain of calculations for you and records every step, so any result can be traced back to its inputs and rerun. Here, the MOFLearning workflow.
    inputs: [MOF structure, Gas and force field, Run parameters]
    inputLink: input
    workflow: WorkChain · AiiDA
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
    legend:
      data: Data
      calculation: Calculation
      workflow: Workflow
  link:
    label: Explore the workflows
    page: /workflows

notebooks:
  eyebrow: ML notebooks
  title: Machine learning on materials data, ready to run
  text: >-
    We put machine learning into practice on materials data: educational
    Jupyter notebooks you can follow, modify and transpose to your own
    datasets, and pipelines developed within PEPR DIADEM, published with
    their article and their data.
  points:
    - A complete path, from data quality to Bayesian optimization
    - Notebooks that run as they are and adapt to your data
    - Pipelines reusable on your own measurements
  featured:
    - /notebooks/ml-training
    - /notebooks/raman-denoising
  # Replaces the text above on screen (it stays for screen readers): a
  # notebook cell from the Raman denoising pipeline, as it opens
  schema:
    caption: >-
      Jupyter notebooks that run as they are on real materials data, such as this one, where an autoencoder removes the noise from a Raman spectrum.
    input: "In [3]:"
    code: |-
      denoised = autoencoder(noisy)
      plot(noisy, denoised)
    output: "Out[3]:"
    measured: Measured spectrum
    denoised: Denoised
  link:
    label: Explore the ML notebooks
    page: /notebooks

data:
  eyebrow: Data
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
  link:
    label: Discover the data platform
    page: /data

news:
  eyebrow: News
  title: Latest from DIAMOND
  count: 4
  link:
    label: All the news
    page: /news

faq:
  eyebrow: FAQ
  title: Frequently asked questions
  text: The questions we hear most often. Can't find yours? Read the full FAQ or write to us.
  link:
    label: Read the full FAQ
    page: /faqs

contact:
  title: Let us handle the technical side of your research
  text: >-
    Need a code containerized, a workflow automated or a hand getting started?
    Our engineers answer every request from PEPR DIADEM members.
  actions:
    - label: Contact the team
      page: /contact
    - label: Read the documentation
      page: /documentation
---
