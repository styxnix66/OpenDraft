/**
 * Typewriter mode's wording. English only, by the fork owner's choice, so it
 * stays out of the app's translation files.
 */
export const TEXT = {
  mode: 'Typewriter mode',
  styleMenu: 'Typewriter style…',
  style: 'Style',
  title: 'Typewriter style',
  paperColour: 'Paper colour',
  texture: 'Texture',
  strength: 'Strength',
  backdrop: 'Backdrop',
  widePaper: 'Wide paper',
  turnOff: 'Turn off typewriter mode',
  paper: {
    ivory: 'Ivory', brightWhite: 'Bright white', buff: 'Buff', manila: 'Manila',
    revisionBlue: 'Revision blue', revisionPink: 'Revision pink', revisionYellow: 'Revision yellow',
    revisionGreen: 'Revision green', goldenrod: 'Goldenrod', salmon: 'Salmon',
  },
  textures: {
    speckle: 'Speckled', linen: 'Linen weave', laid: 'Laid lines',
    fibre: 'Cotton fibre', aged: 'Aged and foxed', smooth: 'Smooth',
  },
  backdrops: { blinds: 'Window blinds', hearth: 'Fireplace', rain: 'Rainy window' },
} as const;
