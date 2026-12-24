/**
 * GuidedFlowPlayer — interactive step-through first-aid experience.
 *
 * Converts static articles into a tappable, guided flow with:
 *   - One-step-at-a-time focus with progress tracking
 *   - Built-in timers for timed steps (pressure, cooling, observation)
 *   - CPR metronome with haptic pacing
 *   - Haptic feedback on navigation and step completion
 *   - "Still need help?" contextual prompt
 */

import { useState, useCallback, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useHaptics } from '@/hooks/useHaptics';
import StepTimer from '@/components/emergency/StepTimer';
import CPRMetronome from '@/components/emergency/CPRMetronome';
import NearbyAEDs from '@/components/emergency/NearbyAEDs';
import { ICON_MAP } from '@/data/firstAidGuides';
import {
  ChevronLeft, ChevronRight, Phone, X, CheckCircle,
  AlertTriangle, Info, ShieldAlert, Clock, HeartPulse,
} from 'lucide-react';

const STEP_STYLES = {
  alert: {
    bg: 'bg-red-50 dark:bg-red-950/30',
    border: 'border-red-200 dark:border-red-800',
    icon: AlertTriangle,
    iconBg: 'bg-red-500',
    label: 'Critical',
  },
  instruction: {
    bg: 'bg-primary/10 dark:bg-blue-950/30',
    border: 'border-primary/30 dark:border-blue-800',
    icon: Info,
    iconBg: 'bg-primary/100',
    label: 'Step',
  },
  timer: {
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800',
    icon: Clock,
    iconBg: 'bg-amber-500',
    label: 'Timed Step',
  },
  metronome: {
    bg: 'bg-red-50 dark:bg-red-950/30',
    border: 'border-red-200 dark:border-red-800',
    icon: HeartPulse,
    iconBg: 'bg-red-600',
    label: 'Pacing Guide',
  },
  warning: {
    bg: 'bg-orange-50 dark:bg-orange-950/30',
    border: 'border-orange-200 dark:border-orange-800',
    icon: ShieldAlert,
    iconBg: 'bg-orange-500',
    label: 'Warning',
  },
};

export default function GuidedFlowPlayer({ guide, onExit, onComplete, practiceMode = false }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const { pulse } = useHaptics();

  const Icon = ICON_MAP[guide.icon] || AlertTriangle;
  const step = guide.steps[currentStep];
  const style = STEP_STYLES[step.type] || STEP_STYLES.instruction;
  const StepIcon = style.icon;
  const isLast = currentStep === guide.steps.length - 1;
  const progress = ((currentStep + 1) / guide.steps.length) * 100;

  const goNext = useCallback(() => {
    pulse(25);
    setCompletedSteps(prev => new Set(prev).add(currentStep));
    if (isLast) {
      // Don't call onComplete() here — that unmounts this whole player
      // immediately (the parent flips guidedMode to false), which meant the
      // "Guide Complete" summary below could never actually be seen. Instead,
      // land on the completion card and let its own button call onComplete
      // when the user is ready to leave.
      pulse([50, 30, 50]);
    } else {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, isLast, pulse]);

  const isComplete = isLast && completedSteps.has(currentStep);

  // Practice Mode is a no-stakes context — celebrate finishing with confetti.
  // Never do this for a real guide: someone just responded to an actual
  // emergency, and confetti would read as tonally wrong.
  useEffect(() => {
    if (isComplete && practiceMode) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#2563eb', '#14b8a6', '#f59e0b'],
      });
    }
  }, [isComplete, practiceMode]);

  const goPrev = useCallback(() => {
    pulse(20);
    setCurrentStep(prev => Math.max(0, prev - 1));
  }, [pulse]);

  const skipToStep = useCallback((idx) => {
    pulse(20);
    setCurrentStep(idx);
  }, [pulse]);

  return (
    <div className="min-h-screen bg-background dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-2xl mx-auto px-5 py-6">
        {/* Header with exit + progress */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => { pulse(30); onExit?.(); }}
            className="flex items-center gap-1 text-muted-foreground dark:text-muted-foreground/40 text-sm font-medium min-h-[44px] px-2"
          >
            <X className="w-5 h-5" /> Exit
          </button>
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              guide.color === 'red' ? 'bg-red-500' :
              guide.color === 'orange' ? 'bg-orange-500' :
              guide.color === 'purple' ? 'bg-purple-500' :
              guide.color === 'blue' ? 'bg-primary/100' : 'bg-teal-500'
            }`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-foreground dark:text-white">{guide.label}</span>
          </div>
        </div>

        {practiceMode && (
          <div className="bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wide rounded-full px-3 py-1.5 text-center mb-4">
            Practice Mode — not a real emergency
          </div>
        )}

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">
              Step {currentStep + 1} of {guide.steps.length}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {Math.round(progress)}% complete
            </span>
          </div>
          <div className="h-2 bg-muted dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          {/* Step dots */}
          <div className="flex gap-1.5 mt-3">
            {guide.steps.map((s, idx) => (
              <button
                key={idx}
                onClick={() => skipToStep(idx)}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  idx === currentStep
                    ? 'bg-primary'
                    : completedSteps.has(idx)
                      ? 'bg-green-500'
                      : 'bg-gray-300 dark:bg-gray-600'
                }`}
                aria-label={`Go to step ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Step content card */}
        <div className={`rounded-2xl border-2 ${style.border} ${style.bg} p-6 mb-6`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 ${style.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <StepIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {style.label}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-foreground dark:text-white mb-3">
            {step.title}
          </h2>
          <p className="text-muted-foreground dark:text-muted-foreground/40 leading-relaxed text-lg">
            {step.text}
          </p>

          {/* Interactive elements based on step type */}
          {step.type === 'timer' && (
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl p-4 border border-border dark:border-gray-700">
              <StepTimer
                duration={step.duration}
                label={step.label || 'Timer'}
              />
            </div>
          )}

          {step.type === 'metronome' && (
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl p-4 border border-border dark:border-gray-700">
              <CPRMetronome
                bpm={step.bpm || 110}
                label={step.label || 'Compression Metronome'}
              />
            </div>
          )}
        </div>

        {!practiceMode && step.type === 'metronome' && guide.id === 'cpr' && <NearbyAEDs />}

        {/* Always-available 911 call — safety critical. In practice mode there's
            no real emergency, so this is replaced with a plain reminder instead
            of a live, glowing call button that could be tapped by mistake. */}
        {practiceMode ? (
          <div className="flex items-center justify-center gap-2 bg-muted dark:bg-gray-800 text-muted-foreground dark:text-muted-foreground/60 text-sm font-medium py-3 rounded-xl mb-6 min-h-[48px]">
            <Phone className="w-4 h-4" /> In a real emergency, call 911
          </div>
        ) : (
          <a
            href="tel:911"
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl mb-6 shadow-xl active:scale-[0.97] transition-all min-h-[48px] pulse-glow-red"
            onClick={() => pulse([50, 30, 50])}
          >
            <Phone className="w-5 h-5" />
            Call 911
          </a>
        )}

        {/* Navigation — hidden once complete, replaced by the completion card's own action */}
        {!isComplete && (
          <div className="flex gap-3">
            <button
              onClick={goPrev}
              disabled={currentStep === 0}
              className="flex items-center gap-1 px-5 py-3 rounded-xl font-medium bg-muted text-muted-foreground hover:bg-muted dark:bg-gray-800 dark:text-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[48px]"
            >
              <ChevronLeft className="w-5 h-5" /> Back
            </button>
            <button
              onClick={goNext}
              className={`flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-white transition-colors min-h-[48px] ${
                isLast
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0'
              }`}
            >
              {isLast ? (
                <>
                  <CheckCircle className="w-5 h-5" /> Finish Guide
                </>
              ) : (
                <>
                  Next Step <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Completion summary */}
        {isComplete && (
          <div className="mt-2 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl p-5 text-center">
            <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-2" />
            <p className="font-semibold text-foreground dark:text-white">
              {practiceMode ? 'Practice Complete' : 'Guide Complete'}
            </p>
            <p className="text-sm text-muted-foreground dark:text-muted-foreground/60 mt-1 mb-4">
              {practiceMode
                ? 'Nice work. Repeat this as often as you like to build muscle memory for the real thing.'
                : 'If the situation has not improved or is worsening, call 911 immediately.'}
            </p>
            <button
              onClick={() => { pulse(20); onComplete?.(); }}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-xl min-h-[44px]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}