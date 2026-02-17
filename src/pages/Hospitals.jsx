import { useState, useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, Building2, Filter, X, Loader2, 
  CheckCircle, AlertCircle, DollarSign, MapPin 
} from 'lucide-react';
import HospitalCard from '@/components/shared/HospitalCard';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';

const FILTERS = [
  { id: 'has_er', label: 'Emergency Room', icon: AlertCircle },
  { id: 'urgent_care', label: 'Urgent Care', icon: Building2 },
  { id: 'verified', label: 'Verified', icon: CheckCircle },
];

export default function Hospitals() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [sortByDistance, setSortByDistance] = useState(false);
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
    if (window.scrollY === 0) {
      setPullStart(e.touches[0].clientY);
    }
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (pullStart > 0) {
      const distance = e.touches[0].clientY - pullStart;
      if (distance > 0 && distance < 150) {
        setPullDistance(distance);
      }
    }
  }, [pullStart]);

  const handleTouchEnd = useCallback(async () => {
    if (pullDistance > 80) {
      setRefreshing(true);
      await queryClient.invalidateQueries({ queryKey: ['hospitals'] });
      setTimeout(() => {
        setRefreshing(false);
      }, 1000);
    }
    setPullStart(0);
    setPullDistance(0);
  }, [pullDistance, queryClient]);

  const toggleFilter = (filterId) => {
    setActiveFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(f => f !== filterId)
        : [...prev, filterId]
    );
  };

  const clearFilters = () => {
    setActiveFilters([]);
    setSearchQuery('');
  };

  const getUserLocation = () => {
    setLocationLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setSortByDistance(true);
          setLocationLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please allow location access in your browser.');
          setLocationLoading(false);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
      setLocationLoading(false);
    }
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 3959; // Radius of Earth in miles
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const filteredHospitals = hospitals.filter(hospital => {
    // Search filter
    const matchesSearch = !searchQuery || 
      hospital.facility_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.address?.toLowerCase().includes(searchQuery.toLowerCase());

    // Active filters
    const matchesFilters = activeFilters.every(filter => {
      if (filter === 'has_er') return hospital.emergency_services === 'Yes';
      if (filter === 'urgent_care') return hospital.hospital_type?.includes('Urgent');
      if (filter === 'verified') return hospital.verified;
      return true;
    });

    return matchesSearch && matchesFilters;
  });

  // Calculate distances and sort if user location is available
  const hospitalsWithDistance = filteredHospitals.map(hospital => {
    if (userLocation && hospital.latitude && hospital.longitude) {
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        hospital.latitude,
        hospital.longitude
      );
      return { ...hospital, distance };
    }
    return hospital;
  });

  const sortedHospitals = sortByDistance && userLocation
    ? [...hospitalsWithDistance].sort((a, b) => (a.distance || Infinity) - (b.distance || Infinity))
    : hospitalsWithDistance;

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

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-2xl mb-6">
            <Building2 className="w-8 h-8 text-teal-600 dark:text-teal-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Hospitals & Clinics</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Browse our verified list of healthcare facilities in your community
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 mb-8 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
              <Input
                placeholder="Search by name or address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-lg border-gray-200 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
              />
            </div>
            <Button 
              onClick={getUserLocation}
              disabled={locationLoading}
              className="bg-blue-600 hover:bg-blue-700 gap-2 whitespace-nowrap"
            >
              {locationLoading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Getting Location...</>
              ) : (
                <><MapPin className="w-4 h-4" /> Find Nearby</>
              )}
            </Button>
            {(activeFilters.length > 0 || searchQuery) && (
              <Button 
                variant="outline" 
                onClick={clearFilters}
                className="gap-2"
              >
                <X className="w-4 h-4" /> Clear All
              </Button>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 select-none">
              <Filter className="w-4 h-4" /> Filter:
            </span>
            {FILTERS.map(filter => {
              const Icon = filter.icon;
              const isActive = activeFilters.includes(filter.id);
              
              return (
                <button
                  key={filter.id}
                  onClick={() => toggleFilter(filter.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all select-none ${
                    isActive 
                      ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            {isLoading ? 'Loading...' : `${sortedHospitals.length} facilities found`}
            {sortByDistance && userLocation && ' - sorted by distance'}
          </p>
          <Badge variant="outline" className="text-gray-500 dark:text-gray-400 dark:border-gray-600">
            <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
            Data verified
          </Badge>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : sortedHospitals.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
            <Building2 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No facilities found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {searchQuery || activeFilters.length > 0 
                ? 'Try adjusting your search or filters'
                : 'No healthcare facilities have been added yet'}
            </p>
            {(searchQuery || activeFilters.length > 0) && (
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">
            {sortedHospitals.map(hospital => (
              <div key={hospital.id}>
                <HospitalCard hospital={hospital} />
                {hospital.distance && (
                  <div className="mt-2 text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {hospital.distance.toFixed(1)} miles away
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-12">
          <DisclaimerBanner />
        </div>
      </div>
    </div>
  );
}