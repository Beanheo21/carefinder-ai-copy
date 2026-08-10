import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Loader2, MapPin, Navigation, List, Map as MapIcon } from 'lucide-react';
import HospitalResultCard from '@/components/HospitalResultCard';
import MobileHeader from '@/components/MobileHeader';
import HospitalsMap from '@/components/hospitals/HospitalsMap';
import AmbientBackground from '@/components/shared/AmbientBackground';

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 3959; // Earth radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export default function Results() {
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const userLat = parseFloat(urlParams.get('lat'));
  const userLng = parseFloat(urlParams.get('lng'));

  // IMPORTANT: previously this used `initialData: []`, which tells React
  // Query to treat an empty array as genuinely fresh data. Combined with
  // this app's 3-minute global staleTime, that meant if this was the first
  // page in a session to request hospital data (e.g. tapping "Find Care
  // Near Me" before ever visiting Hospitals/FindCare), React Query believed
  // it already had "fresh" (empty) data and skipped the real fetch entirely
  // for up to 3 minutes — showing "No hospitals found" even though real
  // data existed on the server. Defaulting via destructuring instead (like
  // Hospitals.jsx and FindCare.jsx already do correctly) doesn't fool the
  // staleness tracking, so the real fetch always actually runs.
  const { data: hospitals = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['hospitals'],
    queryFn: () => base44.entities.Hospital.list(),
  });

  const [sortedHospitals, setSortedHospitals] = useState([]);
  const [view, setView] = useState('list');

  useEffect(() => {
    if (!userLat || !userLng) {
      navigate(createPageUrl('Home'));
      return;
    }

    if (hospitals.length > 0) {
      const hospitalsWithDistance = hospitals
        .filter(h => h.latitude && h.longitude)
        .map(hospital => ({
          ...hospital,
          distance: calculateDistance(userLat, userLng, hospital.latitude, hospital.longitude)
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 20);

      setSortedHospitals(hospitalsWithDistance);
    }
  }, [hospitals, userLat, userLng, navigate]);

  if (!userLat || !userLng) {
    return null;
  }

  return (
    <>
      <MobileHeader title="Hospitals Near You" />
      <div className="relative min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50 overflow-hidden">
      <AmbientBackground tone="blue" />
      <div className="relative max-w-6xl mx-auto px-6 py-12">

        <div className="bg-white/95 rounded-3xl shadow-xl shadow-blue-200/20 p-8 mb-8 border border-white/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Navigation className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                Hospitals Near You
              </h1>
              <p className="text-gray-600">
                Showing {sortedHospitals.length} closest facilities
              </p>
            </div>
          </div>
        </div>

        {!isLoading && !isError && sortedHospitals.length > 0 && (
          <div className="flex justify-end mb-4">
            <div className="flex items-center bg-white/95 rounded-full p-1 shadow-sm border border-white/20">
              <button
                onClick={() => setView('list')}
                aria-pressed={view === 'list'}
                aria-label="Show list view"
                className={`flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-full text-xs font-medium transition-colors ${
                  view === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600'
                }`}
              >
                <List className="w-3.5 h-3.5" /> List
              </button>
              <button
                onClick={() => setView('map')}
                aria-pressed={view === 'map'}
                aria-label="Show map view"
                className={`flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-full text-xs font-medium transition-colors ${
                  view === 'map' ? 'bg-blue-600 text-white' : 'text-gray-600'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" /> Map
              </button>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
            <p className="text-gray-600">Finding hospitals near you...</p>
          </div>
        ) : isError ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <p className="text-red-700 mb-4">Error loading hospitals. Please try again.</p>
            <button
              onClick={() => refetch()}
              className="px-4 py-2 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : sortedHospitals.length === 0 ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 text-center">
            <MapPin className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
            <p className="text-yellow-800 font-medium">No hospitals found in the database.</p>
            <p className="text-yellow-600 text-sm mt-2">Please try again later.</p>
          </div>
        ) : view === 'map' ? (
          <HospitalsMap
            hospitals={sortedHospitals}
            userLocation={{ lat: userLat, lng: userLng }}
            height={520}
          />
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {sortedHospitals.map((hospital) => (
              <HospitalResultCard
                key={hospital.id}
                hospital={hospital}
                distance={hospital.distance}
                userLocation={{ latitude: userLat, longitude: userLng }}
              />
            ))}
          </div>
        )}
      </div>
      </div>
    </>
  );
}