/**
 * In-app navigation path tracker.
 * Kept outside React so it survives re-renders and is reliable in WebView.
 *
 * IMPORTANT: this does NOT rely on navigate(-1) / window.history at all.
 * The iOS WebView wrapper can reset or desync the real browser history stack
 * (window.history.state.idx) independent of our app's navigation, which
 * previously caused the back button to silently do nothing — the old depth
 * counter would say "yes, go back" but the browser had nowhere left to go.
 *
 * Instead we keep our own explicit stack of visited paths and navigate
 * directly to the recorded previous path — fully self-contained, immune to
 * whatever the WebView does to the underlying history.
 */
let _pathStack = ['/'];
let _direction = 1; // 1 = forward, -1 = back, 0 = replace (no slide)

export function pushPath(path) {
  _pathStack.push(path);
  _direction = 1;
}

// Pops the current path and returns the path to navigate back to.
export function popPath() {
  if (_pathStack.length > 1) {
    _pathStack.pop();
  }
  _direction = -1;
  return _pathStack[_pathStack.length - 1];
}

export function resetPath(path = '/') {
  _pathStack = [path];
  _direction = 0;
}

export function hasInAppHistory() {
  return _pathStack.length > 1;
}

export function getNavDirection() {
  return _direction;
}

// --- Backward-compatible aliases (old depth-based API) ---
// Kept so any other code still calling these doesn't break; they now
// delegate to the path-stack implementation above.
export function pushNav(path) {
  pushPath(path ?? (typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/'));
}
export function popNav() {
  return popPath();
}
export function resetNav() {
  resetPath('/');
}