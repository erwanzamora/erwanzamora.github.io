// Controls of the 2D simulation page, after the Ludwig viewer: the solver announces its
// steerable parameters (range, initial value, category) and the page builds its sliders
// from them. Values are lengths as fractions of the channel height, angles in degrees.

type Text = { en: string; fr: string };

export interface Param {
  id: string;
  label: Text;
  min: number;
  max: number;
  step: number;
  value: number;
  unit?: string;
}

export const FLOW: Param[] = [
  { id: 're', label: { en: 'Reynolds number', fr: 'Nombre de Reynolds' }, min: 10, max: 1000, step: 10, value: 100 },
];

export const BODY: Param[] = [
  { id: 'x', label: { en: 'Position x', fr: 'Position x' }, min: 0.15, max: 0.6, step: 0.01, value: 0.25 },
  { id: 'y', label: { en: 'Position y', fr: 'Position y' }, min: 0.3, max: 0.7, step: 0.01, value: 0.5 },
  { id: 'a', label: { en: 'Semi-axis a', fr: 'Demi-axe a' }, min: 0.02, max: 0.2, step: 0.005, value: 0.08 },
  { id: 'b', label: { en: 'Semi-axis b', fr: 'Demi-axe b' }, min: 0.01, max: 0.2, step: 0.005, value: 0.08 },
  { id: 'n', label: { en: 'Shape exponent (2: ellipse)', fr: 'Exposant de forme (2 : ellipse)' }, min: 1, max: 10, step: 0.5, value: 2 },
  { id: 'incidence', label: { en: 'Incidence', fr: 'Incidence' }, min: -30, max: 30, step: 1, value: 0, unit: '°' },
];

export const FIELDS: { id: string; label: Text; diverging?: boolean }[] = [
  { id: 'speed', label: { en: 'Velocity magnitude', fr: 'Norme de la vitesse' } },
  { id: 'ux', label: { en: 'Velocity, x component', fr: 'Vitesse, composante x' }, diverging: true },
  { id: 'uy', label: { en: 'Velocity, y component', fr: 'Vitesse, composante y' }, diverging: true },
  { id: 'vorticity', label: { en: 'Vorticity', fr: 'Vorticité' }, diverging: true },
  { id: 'density', label: { en: 'Density', fr: 'Masse volumique' } },
  { id: 'q', label: { en: 'Q-criterion', fr: 'Critère Q' }, diverging: true },
];

export const COLOUR_MAPS: { id: string; label: Text }[] = [
  { id: 'viridis', label: { en: 'Viridis', fr: 'Viridis' } },
  { id: 'coolwarm', label: { en: 'Diverging (blue–red)', fr: 'Divergente (bleu–rouge)' } },
  { id: 'grey', label: { en: 'Grey', fr: 'Niveaux de gris' } },
];

export const TEXT = {
  en: {
    title: '2D simulation',
    description: 'Interactive two-dimensional flow past a body: interface preview.',
    preview: 'Interface preview: the solver is not connected yet. The controls and the drawing of the body already respond.',
    needsJs: 'This page needs JavaScript and a recent browser.',
    view: 'Flow',
    run: 'Run',
    play: 'Play',
    pause: 'Pause',
    step: 'Step',
    reset: 'Reset',
    snapshot: 'Snapshot',
    flow: 'Flow',
    body: 'Body',
    display: 'Display',
    field: 'Field',
    colourMap: 'Colour map',
    auto: 'Automatic range',
    min: 'Minimum',
    max: 'Maximum',
    forces: 'Forces',
    forcesPlot: 'Drag and lift coefficients over time',
    quantity: 'Quantity',
    mean: 'Mean',
    rms: 'RMS',
    strouhal: 'Strouhal',
    drag: 'Drag',
    lift: 'Lift',
    status: 'Solver not connected',
  },
  fr: {
    title: 'Simulation 2D',
    description: 'Écoulement bidimensionnel interactif autour d’un corps : aperçu de l’interface.',
    preview: 'Aperçu de l’interface : le solveur n’est pas encore branché. Les commandes et le dessin du corps réagissent déjà.',
    needsJs: 'Cette page demande JavaScript et un navigateur récent.',
    view: 'Écoulement',
    run: 'Exécution',
    play: 'Lecture',
    pause: 'Pause',
    step: 'Un pas',
    reset: 'Réinitialiser',
    snapshot: 'Capture',
    flow: 'Écoulement',
    body: 'Corps',
    display: 'Affichage',
    field: 'Champ',
    colourMap: 'Palette',
    auto: 'Plage automatique',
    min: 'Minimum',
    max: 'Maximum',
    forces: 'Efforts',
    forcesPlot: 'Coefficients de traînée et de portance au cours du temps',
    quantity: 'Grandeur',
    mean: 'Moyenne',
    rms: 'RMS',
    strouhal: 'Strouhal',
    drag: 'Traînée',
    lift: 'Portance',
    status: 'Solveur non branché',
  },
} as const;
