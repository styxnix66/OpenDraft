import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULTS, parseSettings, STORAGE_KEY } from './settings';
import { paperColors } from './paper';

describe('typewriter settings', () => {
  it('is off until the writer turns it on', () => {
    expect(parseSettings(null)).toEqual(DEFAULTS);
    expect(DEFAULTS.enabled).toBe(false);
  });

  it('keeps valid choices', () => {
    const saved = { enabled: true, paper: 'salmon', texture: 'laid', strength: 20, backdrop: 'rain', wide: false };
    expect(parseSettings(JSON.stringify(saved))).toEqual(saved);
  });

  it('replaces what it does not recognise', () => {
    const s = parseSettings(JSON.stringify({ enabled: 'yes', paper: 'plaid', texture: 7, strength: 900, backdrop: null }));
    expect(s).toEqual({ ...DEFAULTS, strength: 100 });
  });

  it('survives unreadable text', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(parseSettings('{nope')).toEqual(DEFAULTS);
    expect(parseSettings('null')).toEqual(DEFAULTS);
  });

  describe('store', () => {
    const items = new Map<string, string>();
    beforeEach(() => {
      items.clear();
      vi.stubGlobal('localStorage', {
        getItem: (k: string) => items.get(k) ?? null,
        setItem: (k: string, v: string) => void items.set(k, v),
      });
      vi.resetModules();
    });

    it('remembers changes, but not the open panel', async () => {
      const { useTypewriterStore } = await import('./settings');
      useTypewriterStore.getState().setPanelOpen(true);
      useTypewriterStore.getState().update({ enabled: true, paper: 'buff' });
      expect(JSON.parse(items.get(STORAGE_KEY)!)).toEqual({ ...DEFAULTS, enabled: true, paper: 'buff' });
    });
  });

  it('mixes night paper as 17% of the day colour', () => {
    expect(paperColors('ivory')).toEqual({ day: '#efebd8', night: '#44423c' });
  });
});
