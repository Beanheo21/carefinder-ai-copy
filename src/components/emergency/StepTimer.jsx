/**
 * StepTimer — countdown timer for timed first-aid steps.
 * Shows remaining time in MM:SS with a circular progress ring.
 * Calls onComplete when the timer finishes.
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import { useHaptics } from '@/hooks/useHaptics';
import { Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';

export default function StepTimer({ duration, label, onComplete }) {
  const [remaining, setRemaining] = useState(duration);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);
  const { pulse } = useHaptics();

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setRunning(false);
  }, []);

  const tick = useCallback(() => {
    setRemaining(prev => {
      if (prev <= 1) {
        stop();
        setFinished(true);
        pulse([100, 50, 100, 50, 200]);
        onComplete?.();
        return 0;
      }
      // Pulse every 60 seconds as a pacing reminder
      if ((prev - 1) % 60 === 0 && prev > 1) {
        pulse(40);
      }
      return prev - 1;
    });
  }, [stop, pulse, onComplete]);

  const start = useCallback(() => {
    if (running || finished) return;
    setRunning(true);
    pulse(30);
    intervalRef.current = setInterval(tick, 1000);
  }, [running, finished, tick, pulse]);

  const pause = useCallback(() => {
    stop();
    pulse(20);
  }, [stop, pulse]);

  const reset = useCallback(() => {
    stop();
    setFinished(false);
    setRemaining(duration);
  }, [stop, duration]);

  useEffect(() => () => stop(), [stop]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const progress = ((duration - remaining) / duration) * 100;
  const circumference = 2 * Math.PI * 54;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center py-4">
      <div className="relative w-36 h-36 mb-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-gray-200 dark:text-muted-foreground"
          />
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className={finished ? 'text-green-500' : 'text-blue-500'}
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {finished ? (
            <CheckCircle className="w-10 h-10 text-green-500" />
          ) : (
            <>
              <span className="text-3xl font-bold tabular-nums text-foreground dark:text-white">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
              <span className="text-xs text-muted-foreground mt-1">{label}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        {!finished && (
          <button
            onClick={running ? pause : start}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-colors min-h-[48px] ${
              running ? 'bg-amber-500 hover:bg-amber-600' : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0'
            }`}
          >
            {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            {running ? 'Pause' : 'Start'}
          </button>
        )}
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium bg-muted text-muted-foreground hover:bg-muted dark:bg-gray-700 dark:text-gray-200 transition-colors min-h-[48px]"
        >
          <RotateCcw className="w-5 h-5" />
          Reset
        </button>
      </div>
    </div>
  );
}