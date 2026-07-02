/**
 * useHaptics — haptic feedback helper for native-feel interactions.
 * Uses navigator.vibrate() which works on Android and compatible WebViews.
 * On iOS, the visual pulse animation in components serves as the primary
 * pacing feedback, with vibration as a secondary signal where supported.
 *
 * Returns:
 *   pulse(pattern) — single vibration (number or pattern array)
 *   pulseInterval(pattern, ms) — returns a clearable interval ID
 *   isSupported — boolean
 */

export function useHaptics() {
  const isSupported = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

  const pulse = (pattern = 30) => {
    if (isSupported) {
      try { navigator.vibrate(pattern); } catch { /* no-op */ }
    }
  };

  const pulseInterval = (pattern = 30, ms = 600) => {
    if (!isSupported) return null;
    pulse(pattern);
    return setInterval(() => {
      try { navigator.vibrate(pattern); } catch { /* no-op */ }
    }, ms);
  };

  return { pulse, pulseInterval, isSupported };
}