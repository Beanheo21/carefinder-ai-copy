import { useState, useEffect, useCallback, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useHospitalsNear, useHospitalsSearch, HOSPITALS_QUERY_KEY } from '@/hooks/useHospitals';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Search, Building2, X, Loader2, CheckCircle, MapPin, List, Map as MapIcon, Scale
} from 'lucide-react';
import HospitalCard from '@/components/shared/HospitalCard';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import HospitalFilters from '@/components/hospitals/HospitalFilters';
import HospitalPagination from '@/components/hospitals/HospitalPagination';
import PullToRefresh from '@/components/hospitals/PullToRefresh';
import HospitalCardSkeleton from '@/components/hospitals/HospitalCardSkeleton';
import HospitalsMap from '@/components/hospitals/HospitalsMap';
import HospitalCompareModal from '@/components/hospitals/HospitalCompareModal';
import PageHero from '@/components/shared/PageHero';

const MAX_COMPARE = 3;

const PAGE_SIZE = 12;

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 3959;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function Hospitals() {
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilters, setQuickFilters] = useState([]);
  const [hospitalType, setHospitalType] = useState('all');
  const [selectedInsurance, setSelectedInsurance] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState('list');
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);

  const queryClient = useQueryClient();

  // Debounce the text query so each keystroke doesn't fire a server search.
  const [debouncedSearch, setDebouncedSearch] = useState('');
  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(id);
  }, [searchQuery]);

  // When the user taps "Find Nearby" we fetch a location box; otherwise we run
  // a server-side search (empty term = a small capped list). Either way we pull
  // a few hundred rows, never the whole ~16k table.
  const near = useHospitalsNear(userLocation);
  const searched = useHospitalsSearch(debouncedSearch, { enabled: !userLocation });
  const active = userLocation ? near : searched;
  const { data: hospitals = [], isLoading, isError, refetch } = active;

  const handleRefresh = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: HOSPITALS_QUERY_KEY });
  }, [queryClient]);

  const toggleQuickFilter = (id) => {
    setCurrentPage(1);
    setQuickFilters(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  // Derive all unique insurances from the data
  const allInsurances = useMemo(() => {
    const set = new Set();
    hospitals.forEach(h => h.insurances_accepted?.forEach(ins => set.add(ins)));
    return [...set].sort();
  }, [hospitals]);

  const getUserLocation = () => {
    setLocationLoading(true);
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      setLocationLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setSortBy('distance');
        setCurrentPage(1);
        setLocationLoading(false);
      },
      () => {
        alert('Unable to get your location. Please allow location access.');
        setLocationLoading(false);
      }
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setQuickFilters([]);
    setHospitalType('all');
    setSelectedInsurance('all');
    setSortBy('name');
    setCurrentPage(1);
  };

  const activeFilterCount = [
    hospitalType !== 'all',
    selectedInsurance !== 'all',
    ...quickFilters.map(() => true),
    !!searchQuery,
  ].filter(Boolean).length;

  // Filter + sort pipeline
  const processedHospitals = useMemo(() => {
    let result = hospitals.filter(h => {
      const matchesSearch = !searchQuery ||
        h.facility_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.address?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.city?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType = hospitalType === 'all' ||
        h.hospital_type?.includes(hospitalType);

      const matchesInsurance = selectedInsurance === 'all' ||
        h.insurances_accepted?.includes(selectedInsurance);

      const matchesQuick = quickFilters.every(f => {
        if (f === 'has_er') return h.emergency_services === 'Yes';
        if (f === 'verified') return h.verified;
        return true;
      });

      return matchesSearch && matchesType && matchesInsurance && matchesQuick;
    });

    // Attach distance
    result = result.map(h => {
      if (userLocation && h.latitude && h.longitude) {
        return { ...h, distance: calculateDistance(userLocation.lat, userLocation.lng, h.latitude, h.longitude) };
      }
      return h;
    });

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === 'distance') return (a.distance ?? Infinity) - (b.distance ?? Infinity);
      if (sortBy === 'name') return (a.facility_name ?? '').localeCompare(b.facility_name ?? '');
      if (sortBy === 'name_desc') return (b.facility_name ?? '').localeCompare(a.facility_name ?? '');
      if (sortBy === 'rating') return (b.overall_rating ?? 0) - (a.overall_rating ?? 0);
      return 0;
    });

    return result;
  }, [hospitals, searchQuery, hospitalType, selectedInsurance, quickFilters, sortBy, userLocation]);

  const totalPages = Math.ceil(processedHospitals.length / PAGE_SIZE);
  const paginatedHospitals = processedHospitals.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    document.querySelector('main')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const toggleCompare = (hospitalId) => {
    setCompareIds(prev => {
      if (prev.includes(hospitalId)) return prev.filter(id => id !== hospitalId);
      if (prev.length >= MAX_COMPARE) return prev; // cap silently — checkbox below is disabled anyway
      return [...prev, hospitalId];
    });
  };

  const compareHospitals = compareIds
    .map(id => processedHospitals.find(h => h.id === id))
    .filter(Boolean);

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="min-h-screen bg-background">
      <PageHero
        icon={Building2}
        title="Hospitals & Clinics"
        subtitle="Browse a verified list of healthcare facilities in your community"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Search bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by name, address, or city..."
              value={searchQuery}
              onChange={handleSearchChange}
              aria-label="Search hospitals by name, address, or city"
              className="pl-12 h-12 text-base border-border dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            />
          </div>
          <Button
            onClick={getUserLocation}
            disabled={locationLoading}
            className="bg-primary hover:bg-primary/90 gap-2 whitespace-nowrap h-12"
          >
            {locationLoading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Getting Location...</>
            ) : (
              <><MapPin className="w-4 h-4" /> Find Nearby</>
            )}
          </Button>
        </div>

        {/* Advanced filters */}
        <HospitalFilters
          hospitalType={hospitalType}
          setHospitalType={(v) => { setHospitalType(v); setCurrentPage(1); }}
          selectedInsurance={selectedInsurance}
          setSelectedInsurance={(v) => { setSelectedInsurance(v); setCurrentPage(1); }}
          sortBy={sortBy}
          setSortBy={(v) => { setSortBy(v); setCurrentPage(1); }}
          quickFilters={quickFilters}
          toggleQuickFilter={toggleQuickFilter}
          allInsurances={allInsurances}
          hasDistanceData={!!userLocation}
          activeCount={activeFilterCount}
          onClear={clearFilters}
        />

        {/* Results meta */}
        <div className="flex items-center justify-between mb-5 gap-3">
          <p className="text-sm text-muted-foreground">
            {isLoading ? 'Loading...' : (
              <>
                <span className="font-semibold text-foreground">{processedHospitals.length}</span> facilities found
                {view === 'list' && totalPages > 1 && <span className="text-muted-foreground/60"> · page {currentPage} of {totalPages}</span>}
                {sortBy === 'distance' && userLocation && ' · sorted by distance'}
              </>
            )}
          </p>
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center bg-muted rounded-full p-1">
              <button
                onClick={() => setView('list')}
                aria-pressed={view === 'list'}
                aria-label="Show list view"
                className={`flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-full text-xs font-medium transition-colors ${
                  view === 'list' ? 'bg-white dark:bg-gray-700 text-foreground shadow-sm' : 'text-muted-foreground'
                }`}
              >
                <List className="w-3.5 h-3.5" /> List
              </button>
              <button
                onClick={() => setView('map')}
                aria-pressed={view === 'map'}
                aria-label="Show map view"
                className={`flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-full text-xs font-medium transition-colors ${
                  view === 'map' ? 'bg-white dark:bg-gray-700 text-foreground shadow-sm' : 'text-muted-foreground'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" /> Map
              </button>
            </div>
            <Badge variant="outline" className="text-muted-foreground dark:text-muted-foreground/60 dark:border-gray-600 hidden sm:flex">
              <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
              Data verified
            </Badge>
          </div>
        </div>

        {/* Results */}
        {isError ? (
          <div className="text-center py-20 bg-card rounded-2xl border border-border">
            <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Couldn't load facilities</h3>
            <p className="text-muted-foreground mb-6">Something went wrong loading hospital data. Check your connection and try again.</p>
            <Button variant="outline" onClick={() => refetch()} aria-label="Retry loading facilities" className="gap-2">
              <Search className="w-4 h-4" /> Try Again
            </Button>
          </div>
        ) : isLoading ? (
          <div className="grid lg:grid-cols-2 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <HospitalCardSkeleton key={i} />
            ))}
          </div>
        ) : processedHospitals.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-2xl border border-border">
            <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No facilities found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your search or filters</p>
            <Button variant="outline" onClick={clearFilters} aria-label="Clear all filters and search" className="gap-2">
              <X className="w-4 h-4" /> Clear Filters
            </Button>
          </div>
        ) : view === 'map' ? (
          <HospitalsMap hospitals={processedHospitals} userLocation={userLocation} height={560} />
        ) : (
          <div className="grid lg:grid-cols-2 gap-5">
            {paginatedHospitals.map(hospital => {
              const isComparing = compareIds.includes(hospital.id);
              const compareDisabled = !isComparing && compareIds.length >= MAX_COMPARE;
              return (
                <div key={hospital.id} className="relative">
                  <label
                    className={`absolute top-4 right-4 z-10 flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full cursor-pointer select-none ${
                      isComparing ? 'bg-primary text-primary-foreground' : 'bg-white/90 dark:bg-gray-900/90 text-muted-foreground border border-border'
                    } ${compareDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={isComparing}
                      disabled={compareDisabled}
                      onChange={() => toggleCompare(hospital.id)}
                      className="sr-only"
                    />
                    <Scale className="w-3.5 h-3.5" /> Compare
                  </label>
                  <HospitalCard hospital={hospital} />
                  {hospital.distance != null && (
                    <div className="mt-1.5 text-sm text-primary font-medium flex items-center gap-1.5 px-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {hospital.distance.toFixed(1)} miles away
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}


        {view === 'list' && (
          <HospitalPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}

        <div className="mt-10">
          <DisclaimerBanner />
        </div>
      </div>
      </div>

      {/* Floating compare bar */}
      {compareIds.length > 0 && !showCompare && (
        <div className="fixed bottom-20 left-0 right-0 z-40 flex justify-center px-4">
          <div className="bg-gray-900 dark:bg-muted text-white dark:text-foreground rounded-full shadow-2xl px-5 py-3 flex items-center gap-4">
            <span className="text-sm font-medium">{compareIds.length} of {MAX_COMPARE} selected</span>
            <button
              onClick={() => setShowCompare(true)}
              disabled={compareIds.length < 2}
              className="text-sm font-bold bg-primary text-primary-foreground rounded-full px-4 py-1.5 disabled:opacity-40"
            >
              Compare
            </button>
            <button onClick={() => setCompareIds([])} aria-label="Clear comparison selection" className="text-muted-foreground">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {showCompare && compareHospitals.length > 0 && (
        <HospitalCompareModal hospitals={compareHospitals} onClose={() => setShowCompare(false)} />
      )}
    </PullToRefresh>
  );
}