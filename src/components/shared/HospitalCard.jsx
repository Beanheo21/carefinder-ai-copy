import { MapPin, Phone, Clock, CheckCircle, DollarSign, Stethoscope, Star, ThumbsUp, Shield, Wifi, Car, Coffee } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import WaitTimeReporter from '@/components/hospitals/WaitTimeReporter';

function getTypeBadgeColor(hospitalType = '') {
  const t = hospitalType.toLowerCase();
  if (t.includes('psychiatric') || t.includes('mental')) return 'bg-pink-100 text-pink-700';
  if (t.includes('urgent')) return 'bg-teal-100 text-teal-700';
  if (t.includes('rehab')) return 'bg-purple-100 text-purple-700';
  if (t.includes('critical access') || t.includes('clinic')) return 'bg-green-100 text-green-700';
  return 'bg-primary/10 text-primary';
}

export default function HospitalCard({ hospital, showReason = false, reason = '' }) {
  const amenityIcons = {
    'Parking': Car,
    'Cafeteria': Coffee,
    'Wi-Fi': Wifi,
    'WiFi': Wifi,
  };

  // Fetch reviews for this hospital
  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', hospital.id],
    queryFn: () => base44.entities.Review.filter({ hospital_id: hospital.id }),
    enabled: !!hospital.id
  });

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const recommendCount = reviews.filter(r => r.would_recommend).length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-6 hover:shadow-lg hover:shadow-gray-100 dark:hover:shadow-gray-900 transition-all duration-300">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {hospital.hospital_type && (
              <Badge className={`${getTypeBadgeColor(hospital.hospital_type)} font-medium`}>
                {hospital.hospital_type}
              </Badge>
            )}
            {hospital.emergency_services === 'Yes' && (
              <Badge className="bg-red-100 text-red-700 font-medium">ER Available</Badge>
            )}
            {hospital.verified && (
              <Badge variant="outline" className="text-green-600 border-green-200 gap-1">
                <CheckCircle className="w-3 h-3" /> Verified
              </Badge>
            )}
          </div>
          <Link 
            to={`${createPageUrl('HospitalDetail')}?id=${hospital.id}`}
            className="hover:text-primary dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded-sm"
          >
            <h3 className="text-xl font-semibold text-foreground dark:text-white hover:underline">{hospital.facility_name}</h3>
          </Link>
          
          {/* Ratings */}
          {averageRating && (
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-semibold text-foreground dark:text-white">{averageRating}</span>
              </div>
              <span className="text-sm text-muted-foreground dark:text-muted-foreground/60">({reviews.length} reviews)</span>
              {recommendCount > 0 && (
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <ThumbsUp className="w-3 h-3" />
                  {recommendCount} recommend
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3 mb-5">
      <div className="flex items-start gap-3 text-muted-foreground dark:text-muted-foreground/40">
          <MapPin className="w-5 h-5 text-muted-foreground/60 dark:text-muted-foreground flex-shrink-0 mt-0.5" />
          <span className="text-sm">{hospital.address}</span>
        </div>
        
        {hospital.phone && (
          <div className="flex items-center gap-3 text-muted-foreground dark:text-muted-foreground/40">
            <Phone className="w-5 h-5 text-muted-foreground/60 dark:text-muted-foreground flex-shrink-0" />
            <a
              href={`tel:${hospital.phone}`}
              aria-label={`Call ${hospital.facility_name} at ${hospital.phone}`}
              className="text-sm hover:text-primary dark:hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded-sm"
            >
              {hospital.phone}
            </a>
          </div>
        )}
        
        {hospital.hours && (
          <div className="flex items-center gap-3 text-muted-foreground dark:text-muted-foreground/40">
            <Clock className="w-5 h-5 text-muted-foreground/60 dark:text-muted-foreground flex-shrink-0" />
            <span className="text-sm">{hospital.hours}</span>
          </div>
        )}

        {/* Specialties Offered */}
        {hospital.specialties_offered?.length > 0 && (
          <div className="flex items-start gap-3 pt-2">
            <Stethoscope className="w-5 h-5 text-muted-foreground/60 flex-shrink-0 mt-0.5" />
            <div className="flex flex-wrap gap-1.5">
              {hospital.specialties_offered.slice(0, 3).map((spec, idx) => (
                <span key={idx} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md">
                  {spec}
                </span>
              ))}
              {hospital.specialties_offered.length > 3 && (
                <span className="text-xs text-muted-foreground px-2 py-1">
                  +{hospital.specialties_offered.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Insurances Accepted */}
        {hospital.insurances_accepted?.length > 0 && (
          <div className="flex items-start gap-3 pt-2">
            <Shield className="w-5 h-5 text-muted-foreground/60 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-1">Insurances Accepted:</p>
              <div className="flex flex-wrap gap-1.5">
                {hospital.insurances_accepted.slice(0, 3).map((insurance, idx) => (
                  <span key={idx} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md">
                    {insurance}
                  </span>
                ))}
                {hospital.insurances_accepted.length > 3 && (
                  <span className="text-xs text-muted-foreground px-2 py-1">
                    +{hospital.insurances_accepted.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Amenities */}
        {hospital.amenities?.length > 0 && (
          <div className="flex items-start gap-3 pt-2">
            <div className="flex flex-wrap gap-2">
              {hospital.amenities.map((amenity, idx) => {
                const Icon = amenityIcons[amenity] || CheckCircle;
                return (
                  <span key={idx} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                    <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                    {amenity}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-2">
          {hospital.accepts_walkins && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              Walk-ins Welcome
            </span>
          )}
          {hospital.low_cost && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
              <DollarSign className="w-3.5 h-3.5 text-green-500" />
              Low Cost Options
            </span>
          )}
        </div>

        {hospital.id && (
          <div className="pt-1">
            <WaitTimeReporter hospitalId={hospital.id} />
          </div>
        )}
      </div>

      {showReason && reason && (
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl p-4 mb-5 border border-blue-100">
          <p className="text-sm text-blue-800 font-medium">Why we recommend this:</p>
          <p className="text-sm text-primary mt-1">{reason}</p>
        </div>
      )}

      <div className="flex gap-3">
        {hospital.phone && (
          <a
            href={`tel:${hospital.phone}`}
            className="flex-1"
            aria-label={`Call ${hospital.facility_name} at ${hospital.phone}`}
          >
            <Button variant="outline" className="w-full gap-2 min-h-[44px]">
              <Phone className="w-4 h-4" />
              Call
            </Button>
          </a>
        )}
        <a 
          href={`https://maps.google.com/?q=${encodeURIComponent(hospital.address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1"
          aria-label={`Get directions to ${hospital.facility_name}`}
        >
          <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 gap-2 min-h-[44px]">
            <MapPin className="w-4 h-4" />
            Get Directions
          </Button>
        </a>
      </div>
    </div>
  );
}