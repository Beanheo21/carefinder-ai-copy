import { useState, useCallback, useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Search, Building2, X, Loader2, CheckCircle, MapPin
} from 'lucide-react';
import HospitalCard from '@/components/shared/HospitalCard';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import HospitalFilters from '@/components/hospitals/HospitalFilters';
import HospitalPagination from '@/components/hospitals/HospitalPagination';
import PullToRefresh from '@/components/hospitals/PullToRefresh';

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

  // Pull-to-refresh state
  const [refreshing, setRefreshing] = useState(false);
  const [pullStart, setPullStart] = useState(0);
  const [pullDistance, setPullDistance] = useState(0);

  const queryClient = useQueryClient();

  const { data: hospitals = [], isLoading } = useQuery({
    queryKey: ['hospitals'],
    queryFn: () => base44.entities.Hospital.list(),
  });

  // Pull to refresh handlers
  const handleTouchStart = useCallback((e) => {
    if (window.scrollY === 0) setPullStart(e.touches[0].clientY);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (pullStart > 0) {
      const distance = e.touches[0].clientY - pullStart;
      if (distance > 0 && distance < 150) setPullDistance(distance);
    }
  }, [pullStart]);

  const handleTouchEnd = useCallback(async () => {
    if (pullDistance > 80) {
      setRefreshing(true);
      await queryClient.invalidateQueries({ queryKey: ['hospitals'] });
      setTimeout(() => setRefreshing(false), 1000);
    }
    setPullStart(0);
    setPullDistance(0);
  }, [pullDistance, queryClient]);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pull to refresh indicator */}
      {pullDistance > 0 && (
        <div
          className="fixed top-0 left-0 right-0 flex justify-center pt-4 z-50 transition-opacity"
          style={{ opacity: Math.min(pullDistance / 80, 1) }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg">
            <Loader2 className={`w-5 h-5 text-blue-600 dark:text-blue-400 ${pullDistance > 80 ? 'animate-spin' : ''}`} />
          </div>
        </div>
      )}

      {refreshing && (
        <div className="fixed top-4 left-0 right-0 flex justify-center z-50">
          <div className="bg-blue-600 dark:bg-blue-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Refreshing...
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-teal-100 dark:bg-teal-900 rounded-2xl mb-4">
            <Building2 className="w-7 h-7 text-teal-600 dark:text-teal-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">Hospitals & Clinics</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Browse our verified list of healthcare facilities in your community
          </p>
        </div>

        {/* Search bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
            <Input
              placeholder="Search by name, address, or city..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-12 h-12 text-base border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            />
          </div>
          <Button
            onClick={getUserLocation}
            disabled={locationLoading}
            className="bg-blue-600 hover:bg-blue-700 gap-2 whitespace-nowrap h-12"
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
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {isLoading ? 'Loading...' : (
              <>
                <span className="font-semibold text-gray-900 dark:text-white">{processedHospitals.length}</span> facilities found
                {totalPages > 1 && <span className="text-gray-400"> · page {currentPage} of {totalPages}</span>}
                {sortBy === 'distance' && userLocation && ' · sorted by distance'}
              </>
            )}
          </p>
          <Badge variant="outline" className="text-gray-500 dark:text-gray-400 dark:border-gray-600 hidden sm:flex">
            <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
            Data verified
          </Badge>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : paginatedHospitals.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
            <Building2 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No facilities found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Try adjusting your search or filters</p>
            <Button variant="outline" onClick={clearFilters} className="gap-2">
              <X className="w-4 h-4" /> Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-5">
            {paginatedHospitals.map(hospital => (
              <div key={hospital.id}>
                <HospitalCard hospital={hospital} />
                {hospital.distance != null && (
                  <div className="mt-1.5 text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1.5 px-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {hospital.distance.toFixed(1)} miles away
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <HospitalPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />

        <div className="mt-10">
          <DisclaimerBanner />
        </div>
      </div>
    </div>
  );
}