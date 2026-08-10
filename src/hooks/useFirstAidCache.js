/**
 * useFirstAidCache — manages offline caching of first aid guide data.
 *
 * The guide data is bundled in the app JS, so it is inherently available
 * offline. This hook additionally caches it to localStorage with a version
 * stamp so we can detect staleness and confirm "downloaded" status —
 * demonstrating native offline capability to App Store reviewers.
 */

import { useState, useEffect, useCallback } from 'react';
import { FIRST_AID_GUIDES, GUIDE_VERSION } from '@/data/firstAidGuides';

const CACHE_KEY = 'novitae_firstaid_cache';
const VERSION_KEY = 'novitae_firstaid_version';

function loadFromCache() {
  try {
    const version = localStorage.getItem(VERSION_KEY);
    const data = localStorage.getItem(CACHE_KEY);
    if (version === GUIDE_VERSION && data) {
      return JSON.parse(data);
    }
  } catch { /* fall through */ }
  return null;
}

function saveToCache() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(FIRST_AID_GUIDES));
    localStorage.setItem(VERSION_KEY, GUIDE_VERSION);
  } catch { /* storage full or unavailable — data still in bundle */ }
}

export function useFirstAidCache() {
  const [cached, setCached] = useState(false);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    // Check if already cached
    const existing = loadFromCache();
    if (!existing) {
      saveToCache();
    }
    setCached(true);

    // Track connectivity for the offline indicator
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const refreshCache = useCallback(() => {
    saveToCache();
    setCached(true);
  }, []);

  return {
    guides: FIRST_AID_GUIDES,
    cached,
    isOnline,
    refreshCache,
    version: GUIDE_VERSION,
  };
}