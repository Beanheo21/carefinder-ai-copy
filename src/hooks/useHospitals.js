import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

/**
 * Remove duplicate hospital rows. The Hospital table contains the same
 * facility multiple times (a re-run import appended instead of upserting —
 * roughly 3x), which both shows duplicate cards and multiplies the work every
 * screen does. We key on facility_id, falling back to name+coordinates.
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

function coords(location) {
  if (!location) return null;
  const lat = location.latitude ?? location.lat;
  const lng = location.longitude ?? location.lng;
  if (typeof lat !== 'number' || typeof lng !== 'number') return null;
  return { lat, lng };
}

// ~69 miles per degree of latitude. A 2.2 half-box is ~150 mi in every
// direction: far enough to always find the nearest facilities, small enough
// that we fetch a few hundred rows from the server instead of the whole table.
const BOX_DEG = 2.2;
const NEAR_LIMIT = 1500;
const BROWSE_LIMIT = 400;
const SEARCH_LIMIT = 400;

function boxQuery(lat, lng, deg) {
  // Longitude degrees shrink toward the poles — widen the lng span so the box
  // stays roughly square in real miles.
  const lngSpan = deg / Math.max(Math.cos((lat * Math.PI) / 180), 0.2);
  return {
    latitude: { $gte: lat - deg, $lte: lat + deg },
    longitude: { $gte: lng - lngSpan, $lte: lng + lngSpan },
  };
}

/**
 * Fetch only the hospitals near a location, filtered server-side. Widens the
 * box a couple of times for rural areas that start out sparse. This is what
 * keeps "Find Care" from downloading ~16k rows onto the phone and freezing.
 */
export async function fetchHospitalsNear(location) {
  const c = coords(location);
  if (!c) return [];
  let deg = BOX_DEG;
  let deduped = [];
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const rows = await base44.entities.Hospital.filter(boxQuery(c.lat, c.lng, deg), '-overall_rating', NEAR_LIMIT);
    deduped = dedupeHospitals(rows);
    if (deduped.length >= 15) break;
    deg *= 2.2;
  }
  return deduped;
}

export const hospitalsNearKey = (location) => {
  const c = coords(location);
  return ['hospitals', 'near', c ? `${c.lat.toFixed(1)},${c.lng.toFixed(1)}` : 'none'];
};

export function useHospitalsNear(location, options = {}) {
  return useQuery({
    queryKey: hospitalsNearKey(location),
    queryFn: () => fetchHospitalsNear(location),
    enabled: !!coords(location),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}

/**
 * Server-side search for the browse screen. An empty term returns a small
 * capped list so the page always has something to show without pulling the
 * whole table; a term matches facility name or city on the server.
 */
export async function fetchHospitalsSearch(term) {
  const t = (term || '').trim();
  if (!t) {
    const rows = await base44.entities.Hospital.list('facility_name', BROWSE_LIMIT);
    return dedupeHospitals(rows);
  }
  const rx = { $regex: t, $options: 'i' };
  const rows = await base44.entities.Hospital.filter(
    { $or: [{ facility_name: rx }, { city: rx }] },
    'facility_name',
    SEARCH_LIMIT
  );
  return dedupeHospitals(rows);
}

export const hospitalsSearchKey = (term) => ['hospitals', 'search', (term || '').trim().toLowerCase()];

export function useHospitalsSearch(term, options = {}) {
  return useQuery({
    queryKey: hospitalsSearchKey(term),
    queryFn: () => fetchHospitalsSearch(term),
    staleTime: 2 * 60 * 1000,
    ...options,
  });
}

/**
 * Legacy full-table fetch, kept for callers that genuinely need a broad list.
 * Capped hard so it can never pull the entire bloated table again.
 */
export async function fetchHospitals() {
  const rows = await base44.entities.Hospital.list('facility_name', 2000);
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
