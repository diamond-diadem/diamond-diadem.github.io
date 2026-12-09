---
title: Bienvenue sur DIAMOND
lead: La plateforme numérique du <a href="https://pepr-diadem.fr" target="_blank" rel="noopener noreferrer">PEPR DIADEM</a>
seo:
  title: DIAMOND
  description: "DIAMOND est la plateforme numérique du PEPR DIADEM pour la simulation des matériaux, avec des conteneurs Apptainer, des workflows et des bases de données."

# Contenu de la page d'accueil. Tous les textes de la page d'accueil sont ici,
# section par section, dans leur ordre d'apparition. Les textes acceptent le
# Markdown. Les liens désignent les pages du site par leur chemin de contenu
# (« page »), ils suivent donc la langue.

hero:
  eyebrow: La plateforme numérique du PEPR DIADEM
  title: Concentrez-vous sur la recherche. *Nous nous occupons de la technique.*
  # title: Des outils numériques pour accélérer la recherche en *science des matériaux*
  text: >-
    Nous mettons à votre disposition des outils numériques et un soutien technique au
    service de vos recherches en science des matériaux : les codes dont vous avez besoin,
    prêts à l'emploi ; des « workflows » reproductibles ; une infrastructure pour vous permettre de
    collecter, stocker et structurer vos données ; ainsi que la documentation correspondante.
  actions:
    - label: Demander de l'aide
      page: /contact
    - label: Documentation
      page: /documentation
  # Who may use what, so that no visitor has to write in to find out
  audience: >-
    Codes, workflows, notebooks et documentation sont ouverts à tous.
    L'accompagnement direct et la plateforme de données sont réservés aux
    membres du PEPR DIADEM.
  image:
    alt: >-
      Logo de DIAMOND : un diamant reliant design accéléré, bases de
      données et IA, et codes et workflows
  services:
    - icon: tabler-icons/outline/box
      title: Codes conteneurisés
      text: Des images prêtes à l'emploi des codes que vous utilisez.
      section: codes
    - icon: tabler-icons/outline/route
      title: Workflows
      text: Des chaînes de simulation automatisées et traçables.
      section: workflows
    - icon: tabler-icons/outline/notebook
      title: Notebooks ML
      text: L'apprentissage automatique appliqué aux données sur les matériaux.
      section: notebooks
    - icon: tabler-icons/outline/database
      title: Données
      text: Stockez, associez et partagez vos données techniques.
      section: data

codes:
  eyebrow: Codes conteneurisés
  title: Des logiciels conteneurisés, prêts à l'emploi et reproductibles
  text: >-
    Logiciels couvrant les simulation numérique de l'échelle atomique à macroscopique,
    visualisation associée, analyse de données expérimentales et bien plus encore. Ils
    sont fournis sous forme de conteneurs prêts à l'emploi, ce qui leur permet de
    fonctionner de manière identique et fiable dans différents environnements (Windows
    ou Linux, ordinateur de bureau ou supercalculateur)
  principlesTitle: Fondés sur les principes FAIR
  principles:
    - letter: F
      title: Faciles à trouver
      text: Chaque code a sa propre page, indexée et consultable.
    - letter: A
      title: Accessibles
      text: Des images publiques, récupérées en une seule commande.
    - letter: I
      title: Interopérables
      text: Fournis sous forme de conteneurs fonctionnant sur tous les systèmes.
    - letter: R
      title: Réutilisables
      text: Versions figées et recettes Guix reconstruisent le même environnement.
  featured:
    - /codes/scientific-computing/lammps
    - /codes/scientific-computing/quantum-espresso
    - /codes/scientific-computing/abinit
    - /codes/scientific-computing/cp2k
    - /codes/scientific-computing/plumed
    - /codes/scientific-computing/freefem
    - /codes/visualisation/ovito
    - /codes/visualisation/paraview
  # Remplace le texte ci-dessus à l'écran (il reste pour les lecteurs
  # d'écran) : le problème que résout un conteneur, puis ce qu'il apporte
  schema:
    caption: >-
      Plus besoin d'installer à la main un code et une dizaine de bibliothèques : vous téléchargez un seul fichier, le conteneur, qui fonctionne de la même façon sur toutes les machines.
    before:
      label: Installation à la main
      items: [gcc 12.2, OpenMPI 4.1, FFTW 3.3, BLAS, Python 3.11, CUDA 12]
      problem: Conflits de versions
    after:
      label: Un seul conteneur
      image: lammps.sif
      targets:
        - icon: tabler-icons/outline/device-laptop
          label: Portable
        - icon: tabler-icons/outline/server
          label: Serveur du labo
        - icon: tabler-icons/outline/cpu
          label: Supercalculateur
      result: Même résultat partout
  link:
    label: Voir tous les codes
    page: /codes

workflows:
  eyebrow: Workflows
  title: Des calculs isolés aux chaînes automatisées et traçables
  text: >-
    Des exemples de workflows permettant d’automatiser et d'orchestrer des chaînes de calcul,
    en combinant différents codes et outils de simulation. Un gain de temps et de meilleures
    reproductibilité et traçabilité des résultats.
  points:
    - Moins de tâches répétitives et d'erreurs humaines
    - Une traçabilité complète des données et des paramètres
    - Des résultats faciles à reproduire et à partager
  featured:
    - /workflows/saw
    - /workflows/aiida-diffusion-wf
  # Remplace le texte ci-dessus à l'écran (il reste pour les lecteurs
  # d'écran) : le workflow MOFLearning en graphe de provenance AiiDA
  schema:
    caption: >-
      Un workflow enchaîne les calculs à votre place et enregistre chaque étape : tout résultat peut être retracé jusqu'à ses entrées et relancé. Ici, le workflow MOFLearning.
    inputs: [Structure du MOF, Gaz et champ de force, Paramètres]
    inputLink: entrée
    workflow: WorkChain · AiiDA
    calculations:
      - title: Insertion du gaz
        text: Monte-Carlo · LAMMPS
      - title: Équilibration
        text: DM · LAMMPS
      - title: Production
        text: DM · LAMMPS
    returnLink: retour
    outputs:
      - label: Trajectoires
      - label: Coefficient de diffusion
        primary: true
    legend:
      data: Donnée
      calculation: Calcul
      workflow: Workflow
  link:
    label: Explorer les workflows
    page: /workflows

notebooks:
  eyebrow: Notebooks ML
  title: L'apprentissage automatique sur les données matériaux, prêt à l'emploi
  text: >-
    Nous mettons l'apprentissage automatique en pratique sur des données
    matériaux : des notebooks Jupyter pédagogiques à suivre, modifier et
    transposer à vos propres jeux de données, et des pipelines développés au
    sein du PEPR DIADEM, publiés avec leur article et leurs données.
  points:
    - Un parcours complet, de la qualité des données à l'optimisation bayésienne
    - Des notebooks qui s'exécutent tels quels et s'adaptent à vos données
    - Des pipelines réutilisables sur vos propres mesures
  featured:
    - /notebooks/ml-training
    - /notebooks/raman-denoising
  # Remplace le texte ci-dessus à l'écran (il reste pour les lecteurs
  # d'écran) : une cellule du pipeline de débruitage Raman, telle qu'elle s'ouvre
  schema:
    caption: >-
      Des notebooks Jupyter qui fonctionnent tels quels sur de vraies données matériaux, comme celui-ci, où un autoencodeur retire le bruit d'un spectre Raman.
    input: "In [3]:"
    code: |-
      denoised = autoencoder(noisy)
      plot(noisy, denoised)
    output: "Out[3]:"
    measured: Spectre mesuré
    denoised: Débruité
  link:
    label: Explorer les notebooks ML
    page: /notebooks

data:
  eyebrow: Données
  title: Un espace pour vos données matériaux, des fichiers bruts aux fiches consultables
  text: >-
    La plateforme de données DIAMOND permet aux projets du PEPR DIADEM de
    déposer, structurer, retrouver et analyser des données hétérogènes
    (expériences et simulations, fichiers bruts et saisies manuelles) sans
    aucune expertise en bases de données.
  points:
    - Une base de données adaptée au modèle de données de votre projet
    - Des valeurs extraites automatiquement des fichiers déposés
    - Des fichiers bruts conservés dans un data lake, prêts à télécharger
  # Remplace le texte ci-dessus à l'écran (il reste pour les lecteurs
  # d'écran) : les trois étapes de la plateforme, comme sur la page Données
  schema:
    caption: >-
      Les résultats d'expériences et de simulations sont réunis au même endroit, conservés en fichiers bruts et en valeurs extraites, puis recherchés, filtrés et téléchargés.
    stages:
      - title: Injection
        items:
          - icon: tabler-icons/outline/flask
            label: Expériences
          - icon: tabler-icons/outline/atom
            label: Simulations
          - icon: tabler-icons/outline/forms
            label: Saisies manuelles
      - title: Gestion et traitement
        stores:
          - icon: tabler-icons/outline/database
            label: Base de données
            text: valeurs extraites
            primary: true
          - icon: tabler-icons/outline/archive
            label: Data lake
            text: fichiers bruts
      - title: Consultation
        items:
          - icon: tabler-icons/outline/search
            label: Rechercher
          - icon: tabler-icons/outline/filter
            label: Filtrer
          - icon: tabler-icons/outline/download
            label: Télécharger
  link:
    label: Découvrir la plateforme de données
    page: /data

news:
  eyebrow: Actualités
  title: Les dernières nouvelles de DIAMOND
  count: 4
  link:
    label: Toutes les actualités
    page: /news

faq:
  eyebrow: FAQ
  title: Foire aux questions
  text: Les questions que l'on nous pose le plus souvent. Vous ne trouvez pas la vôtre ? Lisez la FAQ complète ou écrivez-nous.
  link:
    label: Lire la FAQ complète
    page: /faqs

contact:
  title: Confiez-nous la partie technique de votre recherche
  text: >-
    Besoin de conteneuriser un code, d'automatiser un workflow ou d'un coup de
    main pour démarrer ? Nos ingénieurs répondent à chaque demande des membres
    de DIADEM.
  actions:
    - label: Contacter l'équipe
      page: /contact
    - label: Lire la documentation
      page: /documentation
---
