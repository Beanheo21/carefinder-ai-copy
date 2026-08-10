import { useState, useCallback } from 'react';

const STORAGE_KEY = 'careguide_saved_hospitals';

function getStored() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function useSavedHospitals() {
  const [saved, setSaved] = useState(() => getStored());

  const isSaved = useCallback((id) => saved.some(h => h.id === id), [saved]);

  const toggleSave = useCallback((hospital) => {
    setSaved(prev => {
      const exists = prev.some(h => h.id === hospital.id);
      const next = exists
        ? prev.filter(h => h.id !== hospital.id)
        : [...prev, hospital];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { saved, isSaved, toggleSave };
}