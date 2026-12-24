import { useState } from 'react';
import { Clock, Users, CheckCircle2 } from 'lucide-react';
import { useWaitTimeReports, timeAgo } from '@/hooks/useWaitTimeReports';

const WAIT_OPTIONS = [
  { label: '< 15 min', value: 10 },
  { label: '15-30 min', value: 22 },
  { label: '30-60 min', value: 45 },
  { label: '1-2 hrs', value: 90 },
  { label: '2+ hrs', value: 150 },
];

export default function WaitTimeReporter({ hospitalId, compact = false }) {
  const { averageWait, reportCount, lastReportedAt, canReport, submitReport, isSubmitting } = useWaitTimeReports(hospitalId);
  const [showPicker, setShowPicker] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);

  const handleReport = (minutes) => {
    submitReport(minutes, {
      onSuccess: () => {
        setJustSubmitted(true);
        setShowPicker(false);
        setTimeout(() => setJustSubmitted(false), 4000);
      },
    });
  };

  if (compact) {
    return (
      <div onClick={(e) => e.stopPropagation()}>
        {averageWait != null ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            ~{averageWait} min wait
            <span className="text-muted-foreground/60">· {reportCount} report{reportCount !== 1 ? 's' : ''}</span>
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className="bg-primary/10 dark:bg-blue-950/30 rounded-xl p-4" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center gap-2 mb-1">
        <Clock className="w-4 h-4 text-primary dark:text-blue-400" />
        <h4 className="text-sm font-semibold text-foreground">Live Wait Time</h4>
      </div>

      {averageWait != null ? (
        <p className="text-sm text-muted-foreground mb-3">
          <span className="font-bold text-foreground text-lg">~{averageWait} min</span>{' '}
          based on {reportCount} report{reportCount !== 1 ? 's' : ''} · last updated {timeAgo(lastReportedAt)}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground mb-3">
          No recent reports. Be the first to share the current wait time.
        </p>
      )}

      {justSubmitted ? (
        <div className="flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400">
          <CheckCircle2 className="w-4 h-4" /> Thanks for reporting!
        </div>
      ) : !canReport ? (
        <p className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" /> You already reported recently — thank you!
        </p>
      ) : showPicker ? (
        <div className="flex flex-wrap gap-2">
          {WAIT_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => handleReport(opt.value)}
              disabled={isSubmitting}
              className="px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium bg-white dark:bg-gray-800 border border-primary/30 dark:border-blue-800 text-primary dark:text-blue-300 hover:bg-primary/10 dark:hover:bg-blue-900/40 transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>
      ) : (
        <button
          onClick={() => setShowPicker(true)}
          className="text-sm font-medium text-primary dark:text-blue-400 hover:underline"
        >
          Report the current wait time →
        </button>
      )}
    </div>
  );
}
