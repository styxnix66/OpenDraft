/**
 * Typewriter mode's settings: one master switch and the look chosen under it.
 * Remembered per device in localStorage; never part of a script.
 */
import { create } from 'zustand';

export const STORAGE_KEY = 'opendraft:typewriter';

export const PAPERS = [
  { id: 'ivory', color: '#efebd8' },
  { id: 'brightWhite', color: '#fbfbf9' },
  { id: 'buff', color: '#ecd9ae' },
  { id: 'manila', color: '#e4c98f' },
  { id: 'revisionBlue', color: '#d3e3ee' },
  { id: 'revisionPink', color: '#f2d6d8' },
  { id: 'revisionYellow', color: '#f5ecac' },
  { id: 'revisionGreen', color: '#d8e8cf' },
  { id: 'goldenrod', color: '#edcc6c' },
  { id: 'salmon', color: '#f2c4ae' },
] as const;

export const TEXTURES = ['speckle', 'linen', 'laid', 'fibre', 'aged', 'smooth'] as const;
export const BACKDROPS = ['blinds', 'hearth', 'rain'] as const;

export type PaperId = (typeof PAPERS)[number]['id'];
export type Texture = (typeof TEXTURES)[number];
export type Backdrop = (typeof BACKDROPS)[number];

export interface TypewriterSettings {
  /** The master switch. Off: the app looks and behaves as stock OpenDraft. */
  enabled: boolean;
  paper: PaperId;
  texture: Texture;
  /** Texture strength, 0–100. */
  strength: number;
  backdrop: Backdrop;
  /** Draw the sheet out towards the sides of the window. Layout is unchanged. */
  wide: boolean;
}

export const DEFAULTS: TypewriterSettings = {
  enabled: false,
  paper: 'ivory',
  texture: 'speckle',
  strength: 65,
  backdrop: 'blinds',
  wide: true,
};

const oneOf = <T extends string>(list: readonly T[], v: unknown, fallback: T): T =>
  list.includes(v as T) ? (v as T) : fallback;

/** Saved text to settings; anything missing or unrecognised takes its default. */
export function parseSettings(raw: string | null): TypewriterSettings {
  if (!raw) return { ...DEFAULTS };
  let data: Record<string, unknown>;
  try {
    data = (JSON.parse(raw) ?? {}) as Record<string, unknown>;
  } catch (err) {
    console.warn('[typewriter] ignoring unreadable saved settings', err);
    return { ...DEFAULTS };
  }
  const strength = typeof data.strength === 'number' && Number.isFinite(data.strength)
    ? Math.round(Math.min(100, Math.max(0, data.strength)))
    : DEFAULTS.strength;
  return {
    enabled: data.enabled === true,
    paper: oneOf(PAPERS.map((p) => p.id), data.paper, DEFAULTS.paper),
    texture: oneOf(TEXTURES, data.texture, DEFAULTS.texture),
    strength,
    backdrop: oneOf(BACKDROPS, data.backdrop, DEFAULTS.backdrop),
    wide: data.wide !== false,
  };
}

function read(): TypewriterSettings {
  try {
    return parseSettings(localStorage.getItem(STORAGE_KEY));
  } catch (err) {
    console.warn('[typewriter] could not read the saved settings', err);
    return { ...DEFAULTS };
  }
}

interface TypewriterState extends TypewriterSettings {
  /** Whether the style panel is showing. Not remembered. */
  panelOpen: boolean;
  update: (patch: Partial<TypewriterSettings>) => void;
  setPanelOpen: (open: boolean) => void;
}

export const useTypewriterStore = create<TypewriterState>()((set, get) => ({
  ...read(),
  panelOpen: false,
  update: (patch) => {
    set(patch);
    const s = get();
    try {
      const saved: TypewriterSettings = {
        enabled: s.enabled, paper: s.paper, texture: s.texture,
        strength: s.strength, backdrop: s.backdrop, wide: s.wide,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (err) {
      console.warn('[typewriter] could not save the settings', err);
    }
  },
  setPanelOpen: (panelOpen) => set({ panelOpen }),
}));
