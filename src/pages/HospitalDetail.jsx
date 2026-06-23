import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, Phone, Star, Building2, Shield,
  Stethoscope, CheckCircle, MessageSquare, Bookmark, Share2
} from 'lucide-react';
import ReviewForm from '@/components/ReviewForm';
import ReviewsList from '@/components/ReviewsList';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import MobileHeader from '@/components/MobileHeader';
import HospitalDetailSkeleton from '@/components/hospitals/HospitalDetailSkeleton';
import { useSavedHospitals } from '@/hooks/useSavedHospitals';

export default function HospitalDetail() {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const { isSaved, toggleSave } = useSavedHospitals();
  const params = new URLSearchParams(window.location.search);
  const hospitalId = params.get('id');

  const { data: hospital, isLoading } = useQuery({
    queryKey: ['hospital', hospitalId],
    queryFn: async () => {
      const hospitals = await base44.entities.Hospital.filter({ id: hospitalId });
      return hospitals[0];
    },
    enabled: !!hospitalId
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', hospitalId],
    queryFn: () => base44.entities.Review.filter({ hospital_id: hospitalId }),
    enabled: !!hospitalId
  });

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const recommendCount = reviews.filter(r => r.would_recommend).length;
  const recommendPercent = reviews.length > 0 
    ? Math.round((recommendCount / reviews.length) * 100)
    : 0;

  if (isLoading) {
    return (
      <>
        <MobileHeader title="Hospital Details" />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900">
          <HospitalDetailSkeleton />
        </div>
      </>
    );
  }

  if (!hospital) {
    return (
      <>
        <MobileHeader title="Hospital Not Found" />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900 flex items-center justify-center">
          <div className="text-center px-6">
            <Building2 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Hospital Not Found</h2>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title={hospital.facility_name} />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-5xl mx-auto px-6 py-6">

        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 p-8 mb-6 shadow-sm">
          <div className="flex items-start justify-between gap-6 mb-6">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {hospital.emergency_services === 'Yes' && (
                  <Badge className="bg-red-100 text-red-700">Emergency Services</Badge>
                )}
                {hospital.hospital_type && (
                  <Badge variant="outline">{hospital.hospital_type}</Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{hospital.facility_name}</h1>
              
              {averageRating && (
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-5 h-5 ${
                            star <= Math.round(averageRating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">{averageRating}</span>
                    <span className="text-gray-500 dark:text-gray-400">({reviews.length} reviews)</span>
                  </div>
                  {recommendPercent > 0 && (
                    <Badge className="bg-green-100 text-green-700">
                      {recommendPercent}% recommend
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  <div>{hospital.address}</div>
                  <div>{hospital.city}, {hospital.state} {hospital.zip_code}</div>
                </div>
              </div>
              
              {hospital.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <a
                    href={`tel:${hospital.phone}`}
                    aria-label={`Call ${hospital.facility_name} at ${hospital.phone}`}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {hospital.phone}
                  </a>
                </div>
              )}
            </div>

            <div className="flex gap-3 flex-wrap">
              {hospital.phone && (
                <a href={`tel:${hospital.phone}`} className="flex-1 min-w-[80px]" aria-label={`Call ${hospital.facility_name} at ${hospital.phone}`}>
                  <Button variant="outline" className="w-full gap-2">
                    <Phone className="w-4 h-4" />
                    Call
                  </Button>
                </a>
              )}
              <a 
                href={`https://maps.apple.com/?q=${encodeURIComponent(hospital.facility_name + ' ' + hospital.address + ' ' + hospital.city)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[80px]"
                aria-label={`Get directions to ${hospital.facility_name}`}
              >
                <Button className="w-full bg-blue-600 hover:bg-blue-700 gap-2">
                  <MapPin className="w-4 h-4" />
                  Directions
                </Button>
              </a>
              <Button
                variant="outline"
                className={`gap-2 ${isSaved(hospital.id) ? 'border-blue-500 text-blue-600' : ''}`}
                onClick={() => toggleSave(hospital)}
                aria-label={isSaved(hospital.id) ? 'Remove from saved' : 'Save this hospital'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved(hospital.id) ? 'fill-blue-600' : ''}`} />
                {isSaved(hospital.id) ? 'Saved' : 'Save'}
              </Button>
              <Button
                variant="outline"
                className="gap-2"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: hospital.facility_name,
                      text: `${hospital.facility_name} — ${hospital.address}, ${hospital.city}, ${hospital.state}`,
                      url: window.location.href,
                    });
                  }
                }}
                aria-label="Share this hospital"
              >
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Insurances */}
          {hospital.insurances_accepted?.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Insurances Accepted</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {hospital.insurances_accepted.map((insurance, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {insurance}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Specialties */}
          {hospital.specialties_offered?.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Stethoscope className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Specialties Offered</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {hospital.specialties_offered.map((specialty, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Amenities */}
          {hospital.amenities?.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Amenities</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {hospital.amenities.map((amenity, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Reviews Section */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Reviews & Ratings</h2>
            </div>
            <Button
              onClick={() => setShowReviewForm(!showReviewForm)}
              aria-label={showReviewForm ? 'Cancel writing a review' : 'Write a review for this hospital'}
              aria-expanded={showReviewForm}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {showReviewForm ? 'Cancel' : 'Write a Review'}
            </Button>
          </div>

          {showReviewForm && (
            <div className="mb-8">
              <ReviewForm 
                hospitalId={hospital.id} 
                onSuccess={() => setShowReviewForm(false)}
              />
            </div>
          )}

          <ReviewsList hospitalId={hospital.id} />
        </div>

        <DisclaimerBanner />
        </div>
      </div>
    </>
  );
}