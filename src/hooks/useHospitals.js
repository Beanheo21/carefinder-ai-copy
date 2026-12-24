import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

/**
 * Remove duplicate hospital rows. The Hospital table can contain the same
 * facility multiple times (a re-run import appends instead of upserting),
 * which both shows duplicate cards and multiplies the work every screen does
 * over the list. We key on facility_id, falling back to name+coordinates.
 */
export function dedupeHospitals(rows) {
  if (!Array.isArray(rows)) return [];
  const seen = new Set();
  const out = [];
  for (const h of rows) {
    if (!h) continue;
    const key = h.facility_id || `${h.facility_name ?? ''}|${h.latitude ?? ''}|${h.longitude ?? ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(h);
  }
  return out;
}

/**
 * Single source of truth for fetching hospitals. Every screen and the
 * navigation prefetch share this exact query (same key + same fetcher) so the
 * data is fetched once, cached, and always deduplicated the same way.
 */
export async function fetchHospitals() {
  const rows = await base44.entities.Hospital.list();
  return dedupeHospitals(rows);
}

export const HOSPITALS_QUERY_KEY = ['hospitals'];

export function useHospitals(options = {}) {
  return useQuery({
    queryKey: HOSPITALS_QUERY_KEY,
    queryFn: fetchHospitals,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}
