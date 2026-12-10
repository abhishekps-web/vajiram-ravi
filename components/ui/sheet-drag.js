// Drag a bottom sheet down by its top to close it, as an iOS sheet (user 2026-12-10, "this is a draggable handle not just a png"):
// the grab handle and the title row follow the finger, the dim behind fades with it; past a quarter of the sheet's height, or a quick
// flick, it slides away and closes, otherwise it springs back. Buttons in that strip keep their taps; the list below still scrolls.
// Used by FilterBar's sheet and the GS postal books cart sheet. Returns the unbind.
export function bindSheetDrag(panel, close) {
  if (!panel) return () => {};
  const ov = panel.previousElementSibling;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let id = null, y0 = 0, t0 = 0, dy = 0;
  const inZone = (e) => {
    if (e.target.closest('button, a, input, select, [role="option"], .cf-sheet__bd')) return e.target.closest('.cf-sheet__grab') !== null;
    return e.clientY - panel.getBoundingClientRect().top < 80;
  };
  const down = (e) => {
    if (e.button > 0 || id !== null || !inZone(e)) return;
    id = e.pointerId; y0 = e.clientY; t0 = performance.now(); dy = 0;
    try { panel.setPointerCapture(id); } catch { /* a pointer the browser no longer tracks: the drag still follows its events */ }
    panel.style.animation = 'none';
    panel.style.transition = 'none';
    if (ov) ov.style.transition = 'none';
  };
  const move = (e) => {
    if (e.pointerId !== id) return;
    dy = Math.max(0, e.clientY - y0);
    panel.style.translate = `0 ${dy}px`;
    if (ov) ov.style.opacity = String(1 - Math.min(1, dy / panel.offsetHeight));
  };
  const up = (e) => {
    if (e.pointerId !== id) return;
    id = null;
    const fast = dy > 24 && dy / Math.max(1, performance.now() - t0) > 0.6;
    const shut = fast || dy > panel.offsetHeight * 0.25;
    const ms = still() ? 0 : 240;
    const ease = `${ms}ms cubic-bezier(.22, 1, .36, 1)`;
    panel.style.transition = `translate ${ease}`;
    if (ov) ov.style.transition = `opacity ${ease}`;
    if (shut) {
      panel.style.translate = '0 100%';
      if (ov) ov.style.opacity = '0';
      setTimeout(close, ms);
    } else {
      panel.style.translate = '0 0';
      if (ov) ov.style.opacity = '';
    }
  };
  panel.addEventListener('pointerdown', down);
  panel.addEventListener('pointermove', move);
  panel.addEventListener('pointerup', up);
  panel.addEventListener('pointercancel', up);
  return () => {
    panel.removeEventListener('pointerdown', down);
    panel.removeEventListener('pointermove', move);
    panel.removeEventListener('pointerup', up);
    panel.removeEventListener('pointercancel', up);
  };
}
