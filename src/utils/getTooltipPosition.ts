const GAP = 6; // dp, between the anchor and the tooltip
const MARGIN = 8; // dp, to the window sides

type Rect = { x: number; y: number; width: number; height: number };

/**
 * Style placing a tooltip `width` wide centered over the anchor, or under it when the anchor is in
 * the upper half of the window; `anchor` is in window px, the window size in virtual UI px.
 */
export function getTooltipPosition(
  anchor: Rect,
  window: { width: number; height: number; scale: number },
  width: number,
) {
  const center = (anchor.x + anchor.width / 2) / window.scale;
  const top = anchor.y / window.scale;
  const bottom = (anchor.y + anchor.height) / window.scale;
  const left = Math.max(MARGIN, Math.min(center - width / 2, window.width - width - MARGIN));

  return top > window.height / 2
    ? { left, bottom: window.height - top + GAP }
    : { left, top: bottom + GAP };
}
