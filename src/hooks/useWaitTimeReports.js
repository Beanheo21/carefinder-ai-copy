/**
 * Crowd-sourced ER/facility wait times — the "Waze for ERs" feature.
 * Anyone using the app can report how long they waited; recent reports
 * (last 4 hours) are averaged into a live estimate shown on hospital cards.
 * This is data Google Maps simply doesn't have.
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const RECENT_WINDOW_MS = 4 * 60 * 60 * 1000; // only trust reports from the last 4 hours
const REPORT_COOLDOWN_MS = 15 * 60 * 1000; // one report per hospital per device per 15 min
const COOLDOWN_KEY_PREFIX = 'careguide_wait_report_';

function getReportTimestamp(report) {
  return new Date(report.created_date || report.reported_at || 0).getTime();
}

export function useWaitTimeReports(hospitalId) {
  const queryClient = useQueryClient();

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ['waitTimeReports', hospitalId],
    queryFn: () => base44.entities.WaitTimeReport.filter({ hospital_id: hospitalId }, '-created_date', 20),
    enabled: !!hospitalId,
    staleTime: 60 * 1000,
  });

  const now = Date.now();
  const recentReports = reports.filter(r => now - getReportTimestamp(r) < RECENT_WINDOW_MS);

  const averageWait = recentReports.length > 0
    ? Math.round(recentReports.reduce((sum, r) => sum + (r.wait_minutes || 0), 0) / recentReports.length)
    : null;

  const lastReportedAt = recentReports.length > 0
    ? Math.max(...recentReports.map(getReportTimestamp))
    : null;

  const cooldownKey = `${COOLDOWN_KEY_PREFIX}${hospitalId}`;
  const lastSubmitted = Number(localStorage.getItem(cooldownKey) || 0);
  const canReport = now - lastSubmitted > REPORT_COOLDOWN_MS;

  const submitReport = useMutation({
    mutationFn: (waitMinutes) => base44.entities.WaitTimeReport.create({
      hospital_id: hospitalId,
      wait_minutes: waitMinutes,
    }),
    onSuccess: () => {
      localStorage.setItem(cooldownKey, String(Date.now()));
      queryClient.invalidateQueries({ queryKey: ['waitTimeReports', hospitalId] });
    },
  });

  return {
    averageWait,
    reportCount: recentReports.length,
    lastReportedAt,
    isLoading,
    canReport,
    submitReport: submitReport.mutate,
    isSubmitting: submitReport.isPending,
  };
}

export function timeAgo(timestampMs) {
  if (!timestampMs) return '';
  const diffMin = Math.round((Date.now() - timestampMs) / 60000);
  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  return `${diffHr}h ago`;
}
