/**
 * CPRMetronome — visual + haptic metronome for CPR compression pacing.
 * Pulses at the specified BPM (default 110, within the 100–120 guideline).
 * Each beat triggers a haptic vibration and a visual pulse animation.
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import { useHaptics } from '@/hooks/useHaptics';
import { Play, Pause, HeartPulse } from 'lucide-react';

export default function CPRMetronome({ bpm = 110, label = 'CPR Metronome' }) {
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(false);
  const intervalRef = useRef(null);
  const hapticRef = useRef(null);
  const { pulse, pulseInterval, isSupported } = useHaptics();

  const intervalMs = Math.round(60000 / bpm);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (hapticRef.current) {
      clearInterval(hapticRef.current);
      hapticRef.current = null;
    }
    setRunning(false);
    setBeat(false);
  }, []);

  const start = useCallback(() => {
    if (running) return;
    setRunning(true);
    pulse(50);

    // Visual pulse
    intervalRef.current = setInterval(() => {
      setBeat(true);
      setTimeout(() => setBeat(false), intervalMs * 0.4);
    }, intervalMs);

    // Haptic pulse (offset slightly from visual for reliability)
    hapticRef.current = pulseInterval(40, intervalMs);
  }, [running, intervalMs, pulse, pulseInterval]);

  const toggle = useCallback(() => {
    if (running) {
      stop();
    } else {
      start();
    }
  }, [running, start, stop]);

  useEffect(() => () => stop(), [stop]);

  return (
    <div className="flex flex-col items-center py-4">
      <div className="text-center mb-4">
        <div className="text-sm text-muted-foreground mb-1">{label}</div>
        <div className="text-lg font-semibold text-foreground dark:text-white">
          {bpm} compressions / minute
        </div>
      </div>

      {/* Pulsing heart */}
      <div className="relative w-36 h-36 mb-4 flex items-center justify-center">
        <div
          className={`absolute inset-0 rounded-full transition-all duration-150 ${
            beat ? 'bg-red-500/30 scale-95' : 'bg-red-500/10 scale-100'
          }`}
        />
        <div
          className={`relative flex items-center justify-center w-24 h-24 rounded-full transition-all duration-100 ${
            beat
              ? 'bg-red-500 scale-110 shadow-lg shadow-red-300'
              : 'bg-red-600 scale-100'
          }`}
        >
          <HeartPulse
            className={`w-12 h-12 text-white transition-transform duration-100 ${
              beat ? 'scale-110' : 'scale-100'
            }`}
          />
        </div>
      </div>

      <button
        onClick={toggle}
        className={`flex items-center gap-2 px-8 py-3 rounded-xl font-medium text-white transition-colors min-h-[48px] ${
          running
            ? 'bg-amber-500 hover:bg-amber-600'
            : 'bg-red-600 hover:bg-red-700'
        }`}
      >
        {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        {running ? 'Pause Metronome' : 'Start Compressions'}
      </button>

      <p className="text-xs text-muted-foreground/60 mt-3 text-center max-w-xs">
        Push hard and fast. Allow full chest recoil between compressions.
        {!isSupported && ' Visual pulse guides your rhythm.'}
      </p>
    </div>
  );
}