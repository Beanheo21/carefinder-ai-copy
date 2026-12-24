import { useState, useMemo } from 'react';
import { useHospitalsNear } from '@/hooks/useHospitals';
import { Button } from '@/components/ui/button';
import { 
  Heart, Stethoscope, Brain, AlertTriangle, 
  ArrowRight, ArrowLeft, Loader2, Search, Clock, CheckCircle
} from 'lucide-react';
import EmergencyBanner from '@/components/shared/EmergencyBanner';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import CareTypeAdvisor from '@/components/shared/CareTypeAdvisor';
import HospitalCard from '@/components/shared/HospitalCard';
import LocationSearch from '@/components/LocationSearch';
import HospitalResultCard from '@/components/HospitalResultCard';
import MobileHeader from '@/components/MobileHeader';
import AmbientBackground from '@/components/shared/AmbientBackground';

const NEED_TYPES = [
  { id: 'emergency', label: 'Emergency', icon: AlertTriangle, color: 'red', description: 'Urgent medical attention needed' },
  { id: 'injury', label: 'Injury', icon: Heart, color: 'orange', description: 'Physical injury or accident' },
  { id: 'mental_health', label: 'Mental Health', icon: Brain, color: 'purple', description: 'Emotional or mental health support' },
  { id: 'general', label: 'General Care', icon: Stethoscope, color: 'blue', description: 'Check-up or non-urgent care' },
];

const URGENCY_LEVELS = [
  { id: 'immediate', label: 'Immediate', description: 'Need care right now', color: 'red' },
  { id: 'today', label: 'Today', description: 'Can wait a few hours', color: 'orange' },
  { id: 'soon', label: 'This Week', description: 'Not urgent but need attention', color: 'blue' },
];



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

export default function FindCare() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    needType: null,
    urgency: null,
    location: null,
  });
  const [showResults, setShowResults] = useState(false);

  const { data: hospitals = [], isLoading, isError, refetch } = useHospitalsNear(selections.location);

  const filteredHospitals = useMemo(() => {
    let filtered = hospitals.filter(h => h.latitude && h.longitude);

    if (selections.needType === 'emergency' || selections.needType === 'injury') {
      filtered = filtered.filter(h => h.emergency_services === 'Yes');
    } else if (selections.needType === 'mental_health') {
      filtered = filtered.filter(h => h.hospital_type?.includes('Psychiatric'));
    }

    if (selections.location) {
      filtered = filtered
        .map(h => ({
          ...h,
          distance: calculateDistance(
            selections.location.latitude,
            selections.location.longitude,
            h.latitude,
            h.longitude
          ),
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 20);
    } else {
      filtered = [...filtered].sort(
        (a, b) => (parseInt(b.overall_rating) || 0) - (parseInt(a.overall_rating) || 0)
      );
    }

    return filtered;
  }, [hospitals, selections.needType, selections.location]);

  const getRecommendationReason = (hospital) => {
    const reasons = [];
    
    if (selections.needType === 'emergency' && hospital.emergency_services === 'Yes') {
      reasons.push('Has emergency services');
    }
    if (selections.needType === 'mental_health' && hospital.hospital_type?.includes('Psychiatric')) {
      reasons.push('Mental health facility');
    }
    if (hospital.distance) {
      reasons.push(`${hospital.distance.toFixed(1)} miles away`);
    }
    if (hospital.overall_rating && hospital.overall_rating !== 'Not Available') {
      reasons.push(`${hospital.overall_rating} star rating`);
    }

    return reasons.join(' • ');
  };

  const handleSelect = (field, value) => {
    setSelections(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (showResults) {
      setShowResults(false);
    } else if (step > 1) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    if (step === 1) return selections.needType !== null;
    if (step === 2) return selections.urgency !== null;
    if (step === 3) return selections.location !== null;
    return false;
  };

  if (showResults) {
    const filtered = filteredHospitals;
    
    return (
      <>
        <MobileHeader title="Your Recommendations" />
        <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6 py-12">

          <EmergencyBanner />

          <div className="mt-8 mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Your Recommendations
            </h1>
            <p className="text-muted-foreground">
            Based on your needs: {NEED_TYPES.find(n => n.id === selections.needType)?.label} • 
            {URGENCY_LEVELS.find(u => u.id === selections.urgency)?.label}
            {selections.location && ' • Near your location'}
            </p>
          </div>

          <CareTypeAdvisor needType={selections.needType} urgency={selections.urgency} />

          {isError ? (
            <div className="text-center py-20 bg-card rounded-2xl border border-border">
              <AlertTriangle className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Couldn't load facilities</h3>
              <p className="text-muted-foreground mb-6">Something went wrong loading hospital data. Check your connection and try again.</p>
              <Button variant="outline" onClick={() => refetch()} aria-label="Retry loading facilities" className="gap-2">
                Try Again
              </Button>
            </div>
          ) : isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-2xl border border-border">
              <Search className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No matches found</h3>
              <p className="text-muted-foreground">Try adjusting your preferences or view all facilities.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map(hospital => (
                selections.location ? (
                  <HospitalResultCard
                    key={hospital.id}
                    hospital={hospital}
                    distance={hospital.distance}
                    userLocation={selections.location}
                  />
                ) : (
                  <HospitalCard 
                    key={hospital.id} 
                    hospital={hospital}
                    showReason
                    reason={getRecommendationReason(hospital)}
                  />
                )
              ))}
            </div>
          )}

          <div className="mt-10">
            <DisclaimerBanner />
          </div>
        </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title="Find Care" />
      <div className="relative min-h-screen bg-background overflow-hidden">
      <AmbientBackground tone="blue" />
      <div className="relative max-w-3xl mx-auto px-6 py-12">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all ${
                i < step ? 'bg-primary text-white' :
                i === step ? 'bg-primary text-white ring-4 ring-primary/20' :
                'bg-muted text-muted-foreground'
              }`}>
                {i < step ? <CheckCircle className="w-5 h-5" /> : i}
              </div>
              {i < 3 && (
                <div className={`w-20 h-1 mx-2 rounded ${i < step ? 'bg-primary' : 'bg-muted'}`} />
              )}
            </div>
          ))}
        </div>

        <EmergencyBanner />

        <div className="mt-10">
          {step === 1 && (
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-3 text-center">
                What type of care do you need?
              </h1>
              <p className="text-muted-foreground text-center mb-10">
                Select the option that best describes your situation
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {NEED_TYPES.map(need => {
                  const Icon = need.icon;
                  const isSelected = selections.needType === need.id;
                  const colorStyles = {
                    red: 'border-red-300 bg-red-50 ring-red-200',
                    orange: 'border-orange-300 bg-orange-50 ring-orange-200',
                    purple: 'border-purple-300 bg-purple-50 ring-purple-200',
                    blue: 'border-blue-300 bg-primary/10 ring-blue-200',
                  };
                  const iconColors = {
                    red: 'bg-red-500',
                    orange: 'bg-orange-500',
                    purple: 'bg-purple-500',
                    blue: 'bg-primary/100',
                  };

                  return (
                    <button
                      key={need.id}
                      onClick={() => handleSelect('needType', need.id)}
                      aria-pressed={isSelected}
                      aria-label={`Select ${need.label}: ${need.description}`}
                      className={`p-6 rounded-2xl border-2 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                        isSelected 
                          ? `${colorStyles[need.color]} ring-4` 
                          : 'border-border bg-white active:border-primary/40'
                      }`}
                    >
                      <div className={`w-12 h-12 ${iconColors[need.color]} rounded-xl flex items-center justify-center mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">{need.label}</h3>
                      <p className="text-sm text-muted-foreground">{need.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-3 text-center">
                How urgent is your need?
              </h1>
              <p className="text-muted-foreground text-center mb-10">
                This helps us prioritize the right facilities
              </p>

              <div className="space-y-4">
                {URGENCY_LEVELS.map(level => {
                  const isSelected = selections.urgency === level.id;
                  const colorStyles = {
                    red: 'border-red-300 bg-red-50 ring-red-200',
                    orange: 'border-orange-300 bg-orange-50 ring-orange-200',
                    blue: 'border-blue-300 bg-primary/10 ring-blue-200',
                  };

                  return (
                    <button
                      key={level.id}
                      onClick={() => handleSelect('urgency', level.id)}
                      aria-pressed={isSelected}
                      aria-label={`Select urgency: ${level.label} — ${level.description}`}
                      className={`w-full p-6 rounded-2xl border-2 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                        isSelected 
                          ? `${colorStyles[level.color]} ring-4` 
                          : 'border-border bg-white active:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <Clock className={`w-6 h-6 ${
                          level.color === 'red' ? 'text-red-500' :
                          level.color === 'orange' ? 'text-orange-500' : 'text-blue-500'
                        }`} />
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{level.label}</h3>
                          <p className="text-sm text-muted-foreground">{level.description}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-3 text-center">
                Where are you located?
              </h1>
              <p className="text-muted-foreground text-center mb-10">
                We'll find the closest facilities to you
              </p>

              <LocationSearch 
                onLocationFound={(location) => handleSelect('location', location)}
              />
            </div>
          )}



          {/* Navigation */}
          <div className="flex items-center justify-between mt-10">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1}
              aria-label="Go back to previous step"
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              aria-label={step === 3 ? 'See recommendations' : 'Continue to next step'}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 gap-2"
            >
              {step === 3 ? 'See Recommendations' : 'Continue'} <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="mt-12">
          <DisclaimerBanner compact />
        </div>
      </div>
      </div>
    </>
  );
}