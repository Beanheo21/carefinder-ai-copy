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
import WaitTimeReporter from '@/components/hospitals/WaitTimeReporter';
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
        <div className="min-h-screen bg-background">
          <HospitalDetailSkeleton />
        </div>
      </>
    );
  }

  if (!hospital) {
    return (
      <>
        <MobileHeader title="Hospital Not Found" />
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center px-6">
            <Building2 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Hospital Not Found</h2>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title={hospital.facility_name} />
      <div className="min-h-screen bg-background">
        <div className="max-w-5xl mx-auto px-6 py-6">

        {/* Header */}
        <div className="bg-card rounded-3xl border border-border p-8 mb-6 shadow-sm">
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
              <h1 className="text-3xl font-bold text-foreground mb-4">{hospital.facility_name}</h1>
              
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
                              : 'text-muted-foreground/40'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xl font-bold text-foreground">{averageRating}</span>
                    <span className="text-muted-foreground">({reviews.length} reviews)</span>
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
                <MapPin className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <div>{hospital.address}</div>
                  <div>{hospital.city}, {hospital.state} {hospital.zip_code}</div>
                </div>
              </div>
              
              {hospital.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <a
                    href={`tel:${hospital.phone}`}
                    aria-label={`Call ${hospital.facility_name} at ${hospital.phone}`}
                    className="text-sm text-primary hover:underline"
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
                <Button className="w-full bg-primary hover:bg-primary/90 gap-2">
                  <MapPin className="w-4 h-4" />
                  Directions
                </Button>
              </a>
              <Button
                variant="outline"
                className={`gap-2 ${isSaved(hospital.id) ? 'border-primary text-primary' : ''}`}
                onClick={() => toggleSave(hospital)}
                aria-label={isSaved(hospital.id) ? 'Remove from saved' : 'Save this hospital'}
              >
                <Bookmark className={`w-4 h-4 ${isSaved(hospital.id) ? 'fill-primary' : ''}`} />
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

          <div className="mt-6">
            <WaitTimeReporter hospitalId={hospital.id} />
          </div>
        </div>

        {/* Details */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Insurances */}
          {hospital.insurances_accepted?.length > 0 && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">Insurances Accepted</h3>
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
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-2 mb-4">
                <Stethoscope className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <h3 className="font-semibold text-foreground">Specialties Offered</h3>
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
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                <h3 className="font-semibold text-foreground">Amenities</h3>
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
        <div className="bg-card rounded-3xl border border-border p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Reviews & Ratings</h2>
            </div>
            <Button
              onClick={() => setShowReviewForm(!showReviewForm)}
              aria-label={showReviewForm ? 'Cancel writing a review' : 'Write a review for this hospital'}
              aria-expanded={showReviewForm}
              className="bg-primary hover:bg-primary/90"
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