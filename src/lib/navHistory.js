/**
 * In-app navigation depth tracker.
 * Kept outside React so it survives re-renders and is reliable in WebView
 * where window.history.state.idx can be reset to 0 by the container.
 */
let _depth = 0;

export function pushNav() { _depth++; }
export function popNav()  { _depth = Math.max(0, _depth - 1); }
export function resetNav(){ _depth = 0; }
export function hasInAppHistory() { return _depth > 0; }