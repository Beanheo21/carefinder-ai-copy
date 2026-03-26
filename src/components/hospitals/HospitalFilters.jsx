import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Filter, X, AlertCircle, CheckCircle, Building2, SlidersHorizontal } from 'lucide-react';

const HOSPITAL_TYPES = [
  { value: 'all', label: 'All Types' },
  { value: 'Acute Care Hospitals', label: 'General / Acute Care' },
  { value: 'Critical Access Hospitals', label: 'Critical Access' },
  { value: 'Psychiatric', label: 'Psychiatric' },
  { value: 'Childrens', label: "Children's" },
  { value: 'Rehabilitation', label: 'Rehabilitation' },
  { value: 'Urgent', label: 'Urgent Care' },
];

const SORT_OPTIONS = [
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'name_desc', label: 'Name (Z–A)' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'distance', label: 'Nearest First' },
];

const QUICK_FILTERS = [
  { id: 'has_er', label: 'Emergency Room', icon: AlertCircle },
  { id: 'verified', label: 'Verified', icon: CheckCircle },
];

export default function HospitalFilters({
  hospitalType, setHospitalType,
  selectedInsurance, setSelectedInsurance,
  sortBy, setSortBy,
  quickFilters, toggleQuickFilter,
  allInsurances,
  hasDistanceData,
  activeCount,
  onClear,
}) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 mb-6 shadow-sm space-y-4">
      {/* Row 1: Type + Insurance + Sort */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Hospital Type */}
        <div>
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide mb-1.5 block">
            Hospital Type
          </label>
          <Select value={hospitalType} onValueChange={setHospitalType}>
            <SelectTrigger className="h-11 dark:bg-gray-900 dark:border-gray-600">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              {HOSPITAL_TYPES.map(t => (
                <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Insurance */}
        <div>
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide mb-1.5 block">
            Insurance Accepted
          </label>
          <Select value={selectedInsurance} onValueChange={setSelectedInsurance}>
            <SelectTrigger className="h-11 dark:bg-gray-900 dark:border-gray-600">
              <SelectValue placeholder="Any Insurance" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Insurance</SelectItem>
              {allInsurances.map(ins => (
                <SelectItem key={ins} value={ins}>{ins}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort */}
        <div>
          <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide mb-1.5 block">
            Sort By
          </label>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="h-11 dark:bg-gray-900 dark:border-gray-600">
              <SelectValue placeholder="Sort by..." />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.filter(o => o.value !== 'distance' || hasDistanceData).map(o => (
                <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
              ))}
              {!hasDistanceData && (
                <SelectItem value="distance" disabled>Nearest First (use Find Nearby)</SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Row 2: Quick filter chips + clear */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide select-none">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Quick:
        </span>
        {QUICK_FILTERS.map(filter => {
          const Icon = filter.icon;
          const isActive = quickFilters.includes(filter.id);
          return (
            <button
              key={filter.id}
              onClick={() => toggleQuickFilter(filter.id)}
              aria-pressed={isActive}
              aria-label={`${isActive ? 'Remove' : 'Apply'} filter: ${filter.label}`}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full text-sm font-medium transition-all select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                isActive
                  ? 'bg-blue-600 dark:bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              {filter.label}
            </button>
          );
        })}
        {activeCount > 0 && (
          <button
            onClick={onClear}
            aria-label={`Clear all ${activeCount} active filters`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full text-sm font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 transition-all ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            <X className="w-4 h-4" /> Clear filters ({activeCount})
          </button>
        )}
      </div>
    </div>
  );
}