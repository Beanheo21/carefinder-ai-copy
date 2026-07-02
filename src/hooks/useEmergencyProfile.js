/**
 * useEmergencyProfile — on-device medical profile stored in localStorage.
 *
 * Stores: name, date of birth, blood type, allergies, medications, conditions,
 * emergency contacts, organ donor status, and notes.
 * All data stays on-device — nothing is sent to any server.
 * Accessible instantly, even with zero connectivity.
 */

import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'novitae_emergency_profile';

const EMPTY_PROFILE = {
  fullName: '',
  dateOfBirth: '',
  bloodType: '',
  allergies: '',
  medications: '',
  conditions: '',
  emergencyContacts: [], // [{ name, relationship, phone }]
  organDonor: false,
  notes: '',
  photoUri: '', // local data URI of an injury/medical photo
};

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...EMPTY_PROFILE, ...JSON.parse(raw) };
  } catch { /* no-op */ }
  return { ...EMPTY_PROFILE };
}

export function useEmergencyProfile() {
  const [profile, setProfile] = useState(() => loadProfile());

  useEffect(() => {
    const handler = (e) => {
      if (e.key === STORAGE_KEY) setProfile(loadProfile());
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const updateProfile = useCallback((updates) => {
    setProfile(prev => {
      const next = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const addContact = useCallback((contact) => {
    setProfile(prev => {
      const next = {
        ...prev,
        emergencyContacts: [...prev.emergencyContacts, contact],
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeContact = useCallback((index) => {
    setProfile(prev => {
      const next = {
        ...prev,
        emergencyContacts: prev.emergencyContacts.filter((_, i) => i !== index),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearProfile = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setProfile({ ...EMPTY_PROFILE });
  }, []);

  const isComplete = profile.fullName || profile.bloodType || profile.allergies || profile.emergencyContacts.length > 0;

  return { profile, updateProfile, addContact, removeContact, clearProfile, isComplete };
}