/**
 * Crowd-sourced AED (defibrillator) locations — surfaced right in the CPR
 * guide. Anyone can drop a pin for an AED they know about; the closest
 * ones are shown with distance, sorted nearest-first. This is exactly the
 * kind of hyper-local, community-maintained data a general map app doesn't have.
 */
import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

function calculateDistanceMiles(lat1, lon1, lat2, lon2) {
  const R = 3959;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function useNearbyAEDs(userLocation) {
  const queryClient = useQueryClient();
  const [locating, setLocating] = useState(false);

  const { data: aeds = [], isLoading } = useQuery({
    queryKey: ['aedLocations'],
    queryFn: () => base44.entities.AEDLocation.list(),
  });

  const nearby = userLocation
    ? aeds
        .filter(a => Number.isFinite(a.latitude) && Number.isFinite(a.longitude))
        .map(a => ({
          ...a,
          distance: calculateDistanceMiles(userLocation.lat, userLocation.lng, a.latitude, a.longitude),
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 5)
    : [];

  const addAed = useMutation({
    mutationFn: ({ name, notes, latitude, longitude }) =>
      base44.entities.AEDLocation.create({ name, notes, latitude, longitude }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['aedLocations'] });
    },
  });

  const submitAedAtCurrentLocation = useCallback((name, notes, onDone) => {
    setLocating(true);
    if (!navigator.geolocation) {
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        addAed.mutate(
          {
            name,
            notes,
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          },
          { onSuccess: () => onDone?.(true), onError: () => onDone?.(false) }
        );
        setLocating(false);
      },
      () => {
        setLocating(false);
        onDone?.(false);
      }
    );
  }, [addAed]);

  return {
    aeds: nearby,
    isLoading,
    submitAedAtCurrentLocation,
    isSubmitting: addAed.isPending || locating,
  };
}
