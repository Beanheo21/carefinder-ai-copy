/**
 * In-app navigation depth tracker.
 * Kept outside React so it survives re-renders and is reliable in WebView
 * where window.history.state.idx can be reset to 0 by the container.
 */
let _depth = 0;

// 1 = forward, -1 = back, 0 = replace (no slide)
let _direction = 1;

export function pushNav()  { _depth++; _direction = 1; }
export function popNav()   { _depth = Math.max(0, _depth - 1); _direction = -1; }
export function resetNav() { _depth = 0; _direction = 0; }
export function hasInAppHistory() { return _depth > 0; }
export function getNavDirection()  { return _direction; }