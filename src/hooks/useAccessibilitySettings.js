/**
 * App-wide display & accessibility preferences: theme override, text size,
 * and high-contrast mode. Persisted to localStorage and applied as classes
 * on <html> so any component's CSS (including Tailwind dark: variants) can
 * respond without prop-drilling.
 */
import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'careguide_accessibility_settings';

const DEFAULTS = {
  theme: 'system', // 'system' | 'light' | 'dark'
  textSize: 'normal', // 'normal' | 'large' | 'xlarge'
  highContrast: false,
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch { /* no-op */ }
  return { ...DEFAULTS };
}

export function useAccessibilitySettings() {
  const [settings, setSettings] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const update = useCallback((patch) => {
    setSettings(prev => ({ ...prev, ...patch }));
  }, []);

  return { settings, update };
}
