/**
 * How far the sheet can be drawn past the page on each side, in the page's own
 * (unzoomed) pixels. Zero when the page already fills the view.
 */
export function sheetExtension(viewWidth: number, pageWidth: number, pageShownWidth: number): number {
  if (!viewWidth || !pageWidth || !pageShownWidth) return 0;
  // The approved mockup leaves 60 of 1280 units of backdrop on each side.
  const gutter = viewWidth * (60 / 1280);
  const spare = (viewWidth - pageShownWidth) / 2 - gutter;
  return Math.max(0, Math.floor(spare / (pageShownWidth / pageWidth)));
}
