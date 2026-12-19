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
  title: Des *outils numériques* pour accélérer la science des matériaux
  text: >-
    Des codes prêts à l’emploi, des workflows reproductibles et une plateforme
    pour vos données, avec un accompagnement technique.
  actions:
    - label: Trouver ma solution
      dialog: solution-finder
    - label: Demander de l'aide
      page: /contact
  # « need » est le texte du bouton du service dans la recherche de solution
  services:
    - icon: tabler-icons/outline/box
      title: Codes conteneurisés
      text: Des versions prêtes à l’emploi des codes que vous utilisez.
      page: /codes
      need: Je cherche un code
    - icon: tabler-icons/outline/route
      title: Workflows
      text: Des chaînes de simulation automatisées et traçables.
      page: /workflows
      need: Je voudrais un workflow
    - icon: tabler-icons/outline/notebook
      title: Notebooks ML
      text: L’apprentissage automatique appliqué aux données sur les matériaux.
      page: /notebooks
      need: Je veux essayer l’apprentissage automatique
    - icon: tabler-icons/outline/database
      title: Données
      text: Stockez, partagez et analysez vos données.
      page: /data
      need: J’ai des données à gérer
  # Qui peut utiliser quoi, pour que personne n'ait à écrire pour le savoir
  access:
    - icon: tabler-icons/outline/world
      title: Ouvert à tous
      text: Codes, workflows, notebooks et documentation
    - icon: tabler-icons/outline/users-group
      title: Priorité aux membres du PEPR DIADEM
      text: Accompagnement direct et plateforme de données

# La fenêtre ouverte par « Trouver ma solution » : un champ de recherche, puis
# les services de la page d'accueil ci-dessus, en boutons. Ce que trouve la recherche (codes, workflows, notebooks, guides et
# FAQ) se met à jour seul ; des synonymes s'ajoutent dans data/finder.yaml.
finder:
  title: Dites-nous ce qui vous amène
  searchLabel: Décrivez votre besoin
  placeholder: "Dynamique moléculaire, diagramme de phases, Windows…"
  empty: Rien ne correspond encore à ces mots. Essayez une méthode, un matériau ou le nom d’un code, ou posez-nous directement la question.
  siteSearch: Chercher dans toutes les pages
  help:
    text: Vous ne trouvez pas ? Nos ingénieurs peuvent vous orienter.
    label: Demander de l’aide
    page: /contact

codes:
  eyebrow: Codes conteneurisés
  icon: tabler-icons/outline/box
  title: Des logiciels conteneurisés, prêts à l’emploi et reproductibles
  text: >-
    Des codes et logiciels couvrant un large spectre d’applications : simulation
    numérique de l’échelle atomique à macroscopique, visualisation associée, analyse
    de données expérimentales et bien plus encore. Ils sont distribués sous forme
    de conteneurs prêts à l’emploi, garantissant un environnement d’exécution homogène
    et reproductible sur une grande variété de systèmes, du poste de travail au
    super-calculateur, sous Windows comme sous Linux.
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
      Plus besoin d’installer et de configurer manuellement le code et ses bibliothèques : un
      seul fichier, le conteneur, regroupe tous les éléments nécessaires et garantit un environnement
      d’exécution cohérent, quelle que soit la machine utilisée.
    before:
      label: Installation à la main
      items: [gcc 12.2, OpenMPI 4.1, FFTW 3.3, BLAS, Python 3.11, CUDA 12]
      problem: Conflits de versions
    after:
      label: Un seul conteneur
      image:
        label: lammps.sif
        tip: container
      targets:
        - icon: tabler-icons/outline/device-laptop
          label: Poste de travail
          tip: workstation
        - icon: tabler-icons/outline/cpu
          label: Supercalculateur
          tip: cluster
        - icon: tabler-icons/outline/server
          label: Serveur de calcul du laboratoire
      result:
        label: "Reproductibilité totale"
        tip: reproducibility
    # Les fenêtres des éléments cliquables du schéma, qui les désignent par
    # leur clé (« tip »). Les clés sont uniques sur la page.
    tips:
      container:
        icon: tabler-icons/outline/box
        title: "Un fichier, tout le code"
        text: >-
          Un fichier `.sif` est un conteneur : LAMMPS et toutes les bibliothèques dont il a besoin, déjà configurés. Téléchargez-le et lancez-le : il n’y a rien d’autre à installer qu’Apptainer, l’outil qui l’ouvre.
        links:
          - icon: tabler-icons/outline/atom
            label: "Exemple : l’image de LAMMPS"
            page: /codes/scientific-computing/lammps
          - icon: tabler-icons/outline/list-search
            label: "Tous les codes disponibles"
            page: /codes
      workstation:
        icon: tabler-icons/outline/device-laptop
        title: "Sur votre ordinateur"
        text: >-
          Sous Linux, installez Apptainer et le conteneur est prêt à fonctionner. Sous Windows, il passe par WSL2, le système Linux intégré à Windows.
        links:
          - icon: tabler-icons/outline/download
            label: "Installer Apptainer"
            page: /documentation/apptainer/install-apptainer
          - icon: tabler-icons/outline/brand-windows
            label: "L’utiliser sous Windows"
            page: /documentation/apptainer/apptainer-windows
      cluster:
        icon: tabler-icons/outline/cpu
        title: "Sur un supercalculateur"
        text: >-
          Le fichier qui fonctionne sur votre ordinateur fonctionne aussi sur un cluster, sur un nœud ou sur plusieurs avec MPI. Dans nos tests avec LAMMPS, le conteneur était aussi rapide qu’une installation locale.
        links:
          - icon: tabler-icons/outline/server-bolt
            label: "Calculer sur un cluster"
            page: /documentation/apptainer/apptainer-hpc
          - icon: tabler-icons/outline/chart-bar
            label: "Voir le test de vitesse"
            page: /documentation/apptainer/container-num-cost
      reproducibility:
        icon: tabler-icons/outline/rosette-discount-check
        title: "Pourquoi une reproductibilité totale ?"
        text: >-
          Un conteneur ne change jamais : gardez le fichier, et les mêmes versions s’exécutent aujourd’hui, dans cinq ans ou sur la machine d’un collègue. Nos recettes Guix permettent aussi de reconstruire cet environnement depuis les sources.
        links:
          - icon: tabler-icons/outline/box
            label: "Pourquoi un conteneur est stable"
            page: /documentation/apptainer/containers
          - icon: tabler-icons/outline/package
            label: "Le rôle de Guix"
            page: /documentation/guix/guix
  link:
    label: Voir tous les codes
    page: /codes

workflows:
  eyebrow: Workflows
  icon: tabler-icons/outline/route
  title: Des tâches isolées aux chaînes automatisées et traçables
  text: >-
    Des exemples de workflows permettant d’automatiser et d’orchestrer
    des chaînes de tâches, en combinant différents codes et outils de simulation
    ou de visualisation et d’analyse. Un gain de temps et de meilleures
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
      Un workflow automatise l’enchaînement des calculs et autres tâches et assure la traçabilité
      de chaque étape : chaque résultat peut être relié à ses entrées, et l’ensemble du processus
      peut être reproduit à l’identique.
    inputs: [Structure du MOF, Gaz et champ de force, Paramètres]
    inputLink: entrée
    workflow:
      label: WorkChain · AiiDA
      tip: workchain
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
        tip: provenance
    legend:
      data: Donnée
      calculation: Calcul
      workflow: Workflow
    # Les fenêtres des éléments cliquables du schéma, qui les désignent par
    # leur clé (« tip »). Les clés sont uniques sur la page.
    tips:
      workchain:
        icon: tabler-icons/outline/route
        title: "Qu’est-ce qu’une WorkChain ?"
        text: >-
          C’est un workflow écrit pour AiiDA, le gestionnaire de workflows que nous utilisons. Elle lance chaque calcul, attend sa fin, transmet ses résultats au suivant et enregistre chaque étape.
        links:
          - icon: tabler-icons/outline/book
            label: "Débuter avec AiiDA"
            page: /documentation/aiida/aiida
          - icon: tabler-icons/outline/arrows-shuffle
            label: "Exemple : diffusion d’un gaz"
            page: /workflows/aiida-diffusion-wf
      provenance:
        icon: tabler-icons/outline/git-merge
        title: "D’où vient ce résultat ?"
        text: >-
          AiiDA garde le lien entre un résultat et tout ce qui l’a produit : structure, champ de force, paramètres et calculs. Vous pouvez en retracer l’origine des années plus tard, ou la montrer à un relecteur.
        links:
          - icon: tabler-icons/outline/route
            label: "Ce qu’apporte un workflow"
            page: /workflows
          - icon: tabler-icons/outline/message-circle
            label: "Automatiser mes calculs"
            page: /contact
  link:
    label: Explorer les workflows
    page: /workflows

notebooks:
  eyebrow: Notebooks ML
  icon: tabler-icons/outline/notebook
  title: L'apprentissage automatique sur les données matériaux, prêt à l'emploi
  text: >-
    Nous mettons l’apprentissage automatique en pratique sur des données de science
    des matériaux : des notebooks Jupyter pédagogiques, que vous pouvez exécuter,
    adapter et appliquer à vos propres jeux de données, et des pipelines développés
    au sein du PEPR DIADEM, publiés avec les articles et les jeux de données associés.
  points:
    - Un parcours complet, de l’évaluation de la qualité des données à l'optimisation bayésienne
    - Des notebooks prêts à l’emploi, exécutables directement et adaptables à vos données
    - Des pipelines réutilisables sur vos propres données
  featured:
    - /notebooks/ml-training
    - /notebooks/raman-denoising
  # Remplace le texte ci-dessus à l'écran (il reste pour les lecteurs
  # d'écran) : une cellule du pipeline de débruitage Raman, telle qu'elle s'ouvre
  schema:
    caption: >-
      Des notebooks Jupyter prêts à l’emploi, applicables à de vraies données en science
      des matériaux, comme celui-ci, où un autoencodeur est utilisé pour débruiter un spectre Raman.
    input: "In [3]:"
    code: |-
      denoised = autoencoder(noisy)
      plot(noisy, denoised)
    output: "Out[3]:"
    measured: Spectre mesuré
    denoised: Débruité
    plotTip: denoising
    # Les fenêtres des éléments cliquables du schéma, qui les désignent par
    # leur clé (« tip »). Les clés sont uniques sur la page.
    tips:
      denoising:
        icon: tabler-icons/outline/wave-sine
        title: "Comment le bruit a-t-il disparu ?"
        text: >-
          Un autoencodeur, un petit réseau de neurones, a appris à distinguer le signal du bruit. Il a été entraîné uniquement sur des spectres bruités, sans aucune référence non bruitée.
        links:
          - icon: tabler-icons/outline/wave-sine
            label: "Voir le pipeline Raman"
            page: /notebooks/raman-denoising
          - icon: tabler-icons/outline/school
            label: "Apprendre le ML pas à pas"
            page: /notebooks/ml-training/guide
  link:
    label: Explorer les notebooks ML
    page: /notebooks

data:
  eyebrow: Données
  icon: tabler-icons/outline/database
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
            tip: database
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
    # Les fenêtres des éléments cliquables du schéma, qui les désignent par
    # leur clé (« tip »). Les clés sont uniques sur la page.
    tips:
      database:
        icon: tabler-icons/outline/database
        title: "Les valeurs que vous cherchez"
        text: >-
          La base de données contient ce qui décrit vos échantillons, vos machines et vos mesures. Les valeurs peuvent être lues automatiquement dans les fichiers déposés, et chaque fiche renvoie à ses fichiers bruts dans le data lake.
        links:
          - icon: tabler-icons/outline/database-plus
            label: "Créer ma base de données"
            page: /data
            anchor: création-de-votre-base-de-données
          - icon: tabler-icons/outline/sitemap
            label: "Voir l’architecture"
            page: /data
            anchor: architecture-de-la-plateforme-de-données
  link:
    label: Découvrir la plateforme de données
    page: /data

news:
  eyebrow: Actualités
  icon: tabler-icons/outline/news
  title: Les dernières nouvelles de DIAMOND
  count: 4
  link:
    label: Toutes les actualités
    page: /news

faq:
  eyebrow: FAQ
  icon: tabler-icons/outline/help-circle
  title: Foire aux questions
  text: Les questions que l'on nous pose le plus souvent. Vous ne trouvez pas la vôtre ? Lisez la FAQ complète ou écrivez-nous.
  link:
    label: Lire la FAQ complète
    page: /faqs

contact:
  title: Confiez-nous la partie technique de votre recherche
  text: >-
    Besoin de conteneuriser un code, d'automatiser un workflow ou d'un coup de
    main pour démarrer ? Nos ingénieurs répondent à vos demandes, en
    priorité à celles des membres du PEPR DIADEM.
  actions:
    - label: Contacter l'équipe
      page: /contact
    - label: Lire la documentation
      page: /documentation
---
