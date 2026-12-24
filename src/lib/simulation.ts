// Texts of the simulation page: LUDWIG in the browser (public/simulation/ludwig.js and
// ludwig.wasm, built from the web branch of interactivelbm).

export const TEXT = {
  en: {
    title: '2D simulation',
    description: 'LUDWIG in the browser: an interactive two-dimensional lattice Boltzmann simulation running on your graphics card.',
    lead: 'LUDWIG, the interactive lattice Boltzmann solver of my thesis, running on your graphics card through WebGL2. Its start screen offers four flows: the wake of a cylinder, two cylinders in tandem, the drag of a body’s shape, and a shear layer rolling up into vortices. Change their parameters while they run. The speed depends on your device.',
    start: 'Start the simulation',
    canvasLabel: 'LUDWIG, interactive simulation',
    weight: 'About 1.3 MB to download. For current browsers on computers, tablets and phones.',
    rotate: 'Turn your phone to landscape to use the simulation.',
    lost: 'The browser stopped the simulation’s graphics, as can happen after switching apps. Reload the page to start it again.',
    reload: 'Reload',
    loading: 'Loading…',
    unsupported: 'This browser cannot run it: it needs WebGL2 with floating-point render targets, as in a recent Chrome, Edge, Firefox or Safari.',
    failed: 'The simulation could not be loaded.',
    needsJs: 'The simulation needs JavaScript.',
    credits: [
      'LUDWIG (Learning Unsteady aeroDynamics With Interactive flow Generation), © 2026 Erwan Zamora Medina, Noureddine Taibi, Cnam.',
      'Lattice Boltzmann kernels: Noureddine Taibi. Visualisation, interaction, network and browser version: Erwan Zamora Medina.',
      'DynFluid laboratory (Cnam, Arts et Métiers), JENII project (ANR).',
    ],
  },
  fr: {
    title: 'Simulation 2D',
    description: 'LUDWIG dans le navigateur : une simulation de Boltzmann sur réseau bidimensionnelle et interactive, calculée par votre carte graphique.',
    lead: 'LUDWIG, le solveur de Boltzmann sur réseau interactif de ma thèse, calculé par votre carte graphique grâce à WebGL2. Son écran d’accueil propose quatre écoulements : le sillage d’un cylindre, deux cylindres en tandem, la traînée selon la forme d’un corps, et une couche de mélange qui s’enroule en tourbillons. Modifiez leurs paramètres pendant qu’ils tournent. La vitesse dépend de votre appareil.',
    start: 'Lancer la simulation',
    canvasLabel: 'LUDWIG, simulation interactive',
    weight: 'Environ 1,3 Mo à télécharger. Pour les navigateurs récents, sur ordinateur, tablette et téléphone.',
    rotate: 'Tournez votre téléphone en mode paysage pour utiliser la simulation.',
    lost: 'Le navigateur a arrêté l’affichage de la simulation, comme cela peut arriver après un changement d’application. Rechargez la page pour la relancer.',
    reload: 'Recharger',
    loading: 'Chargement…',
    unsupported: 'Ce navigateur ne peut pas la faire tourner : il faut WebGL2 avec des cibles de rendu en virgule flottante, comme dans un Chrome, Edge, Firefox ou Safari récent.',
    failed: 'La simulation n’a pas pu être chargée.',
    needsJs: 'La simulation demande JavaScript.',
    credits: [
      'LUDWIG (Learning Unsteady aeroDynamics With Interactive flow Generation), © 2026 Erwan Zamora Medina, Noureddine Taibi, Cnam.',
      'Noyaux de Boltzmann sur réseau : Noureddine Taibi. Visualisation, interaction, réseau et version navigateur : Erwan Zamora Medina.',
      'Laboratoire DynFluid (Cnam, Arts et Métiers), projet JENII (ANR).',
    ],
  },
} as const;
