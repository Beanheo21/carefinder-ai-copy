import { useSavedHospitals } from '@/hooks/useSavedHospitals';
import MobileHeader from '@/components/MobileHeader';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Bookmark, MapPin, Phone, ChevronRight, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SavedHospitals() {
  const { saved, toggleSave } = useSavedHospitals();

  return (
    <div className="min-h-screen bg-muted dark:bg-gray-950">
      <MobileHeader title="Saved Facilities" />
      <div className="max-w-2xl mx-auto px-5 py-6 space-y-4">
        {saved.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Bookmark className="w-16 h-16 text-muted-foreground/40 dark:text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-muted-foreground dark:text-muted-foreground/40 mb-2">No saved facilities</h2>
            <p className="text-muted-foreground dark:text-muted-foreground/60 mb-6 max-w-xs">
              Bookmark hospitals and clinics to access them instantly — even offline.
            </p>
            <Link to={createPageUrl('Hospitals')}>
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0">Browse Facilities</Button>
            </Link>
          </div>
        ) : (
          saved.map(hospital => (
            <div key={hospital.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 shadow-sm overflow-hidden">
              <Link
                to={createPageUrl('HospitalDetail') + `?id=${hospital.id}`}
                className="flex items-center justify-between px-5 py-4"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground dark:text-white truncate">{hospital.facility_name}</h3>
                  {hospital.address && (
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-muted-foreground/60 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground dark:text-muted-foreground/60 truncate">
                        {hospital.city}, {hospital.state}
                      </span>
                    </div>
                  )}
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground/60 flex-shrink-0 ml-2" />
              </Link>
              <div className="border-t border-border dark:border-gray-700 flex">
                {hospital.phone && (
                  <a
                    href={`tel:${hospital.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3 text-sm text-primary dark:text-blue-400 font-medium hover:bg-primary/10 dark:hover:bg-blue-900/20 transition-colors"
                  >
                    <Phone className="w-4 h-4" /> Call
                  </a>
                )}
                {hospital.phone && <div className="w-px bg-muted dark:bg-gray-700" />}
                <a
                  href={`https://maps.apple.com/?q=${encodeURIComponent(hospital.facility_name + ' ' + hospital.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 text-sm text-teal-600 dark:text-teal-400 font-medium hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors"
                >
                  <MapPin className="w-4 h-4" /> Directions
                </a>
                <div className="w-px bg-muted dark:bg-gray-700" />
                <button
                  onClick={() => toggleSave(hospital)}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  aria-label="Remove from saved"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}