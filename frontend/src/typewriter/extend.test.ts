import { describe, expect, it } from 'vitest';
import { sheetExtension } from './extend';

describe('sheetExtension', () => {
  it('fills the view up to the backdrop gutter', () => {
    expect(sheetExtension(1280, 816, 816)).toBe(172); // 816 + 2 × 172 = 1160
  });

  it('is in unzoomed pixels', () => {
    expect(sheetExtension(1280, 816, 408)).toBe(752);
  });

  it('adds nothing when the page fills the view, or before layout', () => {
    expect(sheetExtension(800, 816, 816)).toBe(0);
    expect(sheetExtension(0, 816, 816)).toBe(0);
    expect(sheetExtension(1280, 0, 0)).toBe(0);
  });
});
