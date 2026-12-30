import { TEXT } from './strings';
import { useTypewriterStore } from './settings';

/** The View menu's Typewriter entry. */
export function useTypewriterMenuItem() {
  const enabled = useTypewriterStore((s) => s.enabled);
  const update = useTypewriterStore((s) => s.update);
  const setPanelOpen = useTypewriterStore((s) => s.setPanelOpen);
  return {
    label: TEXT.mode,
    children: [
      { label: TEXT.mode, checked: enabled, radio: false, action: () => update({ enabled: !enabled }) },
      { label: TEXT.styleMenu, disabled: !enabled, action: () => setPanelOpen(true) },
    ],
  };
}
