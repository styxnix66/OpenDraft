/**
 * Typewriter mode on screen. Everything it changes is an attribute or a custom
 * property on <html>, which typewriter.css reads; the script, its layout and
 * every export are left alone.
 */
import { useEffect, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import Select from '../components/Select';
import { sheetExtension } from './extend';
import { paperColors, textureTiles } from './paper';
import { BACKDROPS, PAPERS, TEXTURES, useTypewriterStore, type Backdrop, type Texture } from './settings';
import { TEXT } from './strings';
import './typewriter.css';

const VARS = ['--tw-day', '--tw-night', '--tw-tile-day', '--tw-tile-night', '--tw-strength'];

export default function TypewriterLayer({ editorMain }: { editorMain: HTMLElement | null }) {
  const s = useTypewriterStore();
  const { enabled, paper, texture, strength, backdrop, wide, panelOpen } = s;

  useLayoutEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    const colors = paperColors(paper);
    const tiles = textureTiles(texture);
    root.setAttribute('data-typewriter', 'on');
    root.setAttribute('data-typewriter-backdrop', backdrop);
    root.style.setProperty('--tw-day', colors.day);
    root.style.setProperty('--tw-night', colors.night);
    root.style.setProperty('--tw-tile-day', tiles.day);
    root.style.setProperty('--tw-tile-night', tiles.night);
    root.style.setProperty('--tw-strength', String(strength / 100));
    return () => {
      root.removeAttribute('data-typewriter');
      root.removeAttribute('data-typewriter-backdrop');
      VARS.forEach((name) => root.style.removeProperty(name));
    };
  }, [enabled, paper, texture, strength, backdrop]);

  // The wide sheet: follow the window, the side panels and the zoom.
  useEffect(() => {
    if (!enabled || !wide || !editorMain || typeof ResizeObserver === 'undefined') return;
    const root = document.documentElement;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const page = editorMain.querySelector<HTMLElement>('.page:not(.phone-view)');
      const extend = page
        ? sheetExtension(editorMain.clientWidth, page.offsetWidth, page.getBoundingClientRect().width)
        : 0;
      root.style.setProperty('--tw-extend', `${extend}px`);
      root.style.setProperty('--tw-page-width', `${page?.offsetWidth ?? 0}px`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const sizes = new ResizeObserver(schedule);
    sizes.observe(editorMain);
    // Zoom resizes the sizer, not the page, whose own box never changes.
    const sizer = editorMain.querySelector('.page-sizer');
    if (sizer) sizes.observe(sizer);
    // Phone view keeps the sizer's width but changes the page's classes.
    const classes = new MutationObserver(schedule);
    classes.observe(editorMain, { attributes: true, attributeFilter: ['class'] });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      classes.disconnect();
      root.style.removeProperty('--tw-extend');
      root.style.removeProperty('--tw-page-width');
    };
  }, [enabled, wide, editorMain]);

  const host = editorMain?.closest<HTMLElement>('.editor-center');
  if (!enabled || !host) return null;

  return createPortal(
    <div
      className="tw-controls"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && panelOpen) { e.stopPropagation(); s.setPanelOpen(false); }
      }}
    >
      {panelOpen && (
        <div className="tw-panel" role="dialog" aria-label={TEXT.title}>
          <h2 id="tw-paper">{TEXT.paperColour}</h2>
          <div className="tw-swatches" role="group" aria-labelledby="tw-paper">
            {PAPERS.map((p) => (
              <button
                key={p.id}
                type="button"
                className="tw-swatch"
                style={{ background: p.color }}
                aria-label={TEXT.paper[p.id]}
                title={TEXT.paper[p.id]}
                aria-pressed={paper === p.id}
                onClick={() => s.update({ paper: p.id })}
              />
            ))}
          </div>
          <label>
            <span>{TEXT.texture}</span>
            <Select value={texture} onChange={(e) => s.update({ texture: e.target.value as Texture })}>
              {TEXTURES.map((id) => <option key={id} value={id}>{TEXT.textures[id]}</option>)}
            </Select>
          </label>
          <label>
            <span>{TEXT.strength}</span>
            <input type="range" min={0} max={100} value={strength} onChange={(e) => s.update({ strength: Number(e.target.value) })} />
          </label>
          <label>
            <span>{TEXT.backdrop}</span>
            <Select value={backdrop} onChange={(e) => s.update({ backdrop: e.target.value as Backdrop })}>
              {BACKDROPS.map((id) => <option key={id} value={id}>{TEXT.backdrops[id]}</option>)}
            </Select>
          </label>
          <label>
            <span>{TEXT.widePaper}</span>
            <input type="checkbox" checked={wide} onChange={(e) => s.update({ wide: e.target.checked })} />
          </label>
          <button type="button" className="tw-button" onClick={() => s.update({ enabled: false })}>{TEXT.turnOff}</button>
        </div>
      )}
      <button type="button" className="tw-button" aria-expanded={panelOpen} onClick={() => s.setPanelOpen(!panelOpen)}>
        {TEXT.style}
      </button>
    </div>,
    host,
  );
}
