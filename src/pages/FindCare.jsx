import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { 
  Heart, Stethoscope, Brain, AlertTriangle, 
  ArrowRight, ArrowLeft, Loader2, Search,
  DollarSign, Clock, CheckCircle
} from 'lucide-react';
import EmergencyBanner from '@/components/shared/EmergencyBanner';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import HospitalCard from '@/components/shared/HospitalCard';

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

const COST_PREFERENCES = [
  { id: 'any', label: 'Any', icon: DollarSign, description: "Cost doesn't matter" },
  { id: 'low_cost', label: 'Low Cost', icon: DollarSign, description: 'Need affordable options' },
  { id: 'free', label: 'Free Only', icon: CheckCircle, description: 'Free or sliding scale only' },
];

export default function FindCare() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    needType: null,
    urgency: null,
    costPreference: null,
  });
  const [showResults, setShowResults] = useState(false);

  const { data: hospitals = [], isLoading } = useQuery({
    queryKey: ['hospitals'],
    queryFn: () => base44.entities.Hospital.list(),
  });

  const getFilteredHospitals = () => {
    let filtered = [...hospitals];
    
    // Filter by need type
    if (selections.needType === 'emergency') {
      filtered = filtered.filter(h => h.has_er);
    } else if (selections.needType === 'mental_health') {
      filtered = filtered.filter(h => h.type === 'mental_health' || h.specialties?.includes('Mental Health'));
    } else if (selections.needType === 'injury') {
      filtered = filtered.filter(h => h.has_er || h.type === 'urgent_care');
    }

    // Filter by cost
    if (selections.costPreference === 'low_cost' || selections.costPreference === 'free') {
      filtered = filtered.filter(h => h.low_cost || h.type === 'free_clinic');
    }

    // Sort by relevance (ER first for emergencies, etc.)
    if (selections.urgency === 'immediate') {
      filtered.sort((a, b) => (b.has_er ? 1 : 0) - (a.has_er ? 1 : 0));
    }

    return filtered;
  };

  const getRecommendationReason = (hospital) => {
    const reasons = [];
    
    if (selections.needType === 'emergency' && hospital.has_er) {
      reasons.push('Has emergency room');
    }
    if (selections.needType === 'mental_health' && (hospital.type === 'mental_health' || hospital.specialties?.includes('Mental Health'))) {
      reasons.push('Specializes in mental health');
    }
    if (selections.costPreference !== 'any' && (hospital.low_cost || hospital.type === 'free_clinic')) {
      reasons.push('Offers affordable care');
    }
    if (hospital.accepts_walkins) {
      reasons.push('Accepts walk-ins');
    }
    if (hospital.verified) {
      reasons.push('Verified by students');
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
    if (step === 3) return selections.costPreference !== null;
    return false;
  };

  if (showResults) {
    const filtered = getFilteredHospitals();
    
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <Button 
            variant="ghost" 
            onClick={handleBack}
            className="mb-8 gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Change preferences
          </Button>

          <EmergencyBanner />

          <div className="mt-8 mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Your Recommendations
            </h1>
            <p className="text-gray-600">
              Based on your needs: {NEED_TYPES.find(n => n.id === selections.needType)?.label} • 
              {URGENCY_LEVELS.find(u => u.id === selections.urgency)?.label} • 
              {COST_PREFERENCES.find(c => c.id === selections.costPreference)?.label}
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No matches found</h3>
              <p className="text-gray-600">Try adjusting your preferences or view all facilities.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filtered.map(hospital => (
                <HospitalCard 
                  key={hospital.id} 
                  hospital={hospital}
                  showReason
                  reason={getRecommendationReason(hospital)}
                />
              ))}
            </div>
          )}

          <div className="mt-10">
            <DisclaimerBanner />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all ${
                i < step ? 'bg-blue-600 text-white' :
                i === step ? 'bg-blue-600 text-white ring-4 ring-blue-100' :
                'bg-gray-100 text-gray-400'
              }`}>
                {i < step ? <CheckCircle className="w-5 h-5" /> : i}
              </div>
              {i < 3 && (
                <div className={`w-20 h-1 mx-2 rounded ${i < step ? 'bg-blue-600' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <EmergencyBanner />

        <div className="mt-10">
          {step === 1 && (
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">
                What type of care do you need?
              </h1>
              <p className="text-gray-600 text-center mb-10">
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
                    blue: 'border-blue-300 bg-blue-50 ring-blue-200',
                  };
                  const iconColors = {
                    red: 'bg-red-500',
                    orange: 'bg-orange-500',
                    purple: 'bg-purple-500',
                    blue: 'bg-blue-500',
                  };

                  return (
                    <button
                      key={need.id}
                      onClick={() => handleSelect('needType', need.id)}
                      className={`p-6 rounded-2xl border-2 text-left transition-all ${
                        isSelected 
                          ? `${colorStyles[need.color]} ring-4` 
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-12 h-12 ${iconColors[need.color]} rounded-xl flex items-center justify-center mb-4`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{need.label}</h3>
                      <p className="text-sm text-gray-600">{need.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">
                How urgent is your need?
              </h1>
              <p className="text-gray-600 text-center mb-10">
                This helps us prioritize the right facilities
              </p>

              <div className="space-y-4">
                {URGENCY_LEVELS.map(level => {
                  const isSelected = selections.urgency === level.id;
                  const colorStyles = {
                    red: 'border-red-300 bg-red-50 ring-red-200',
                    orange: 'border-orange-300 bg-orange-50 ring-orange-200',
                    blue: 'border-blue-300 bg-blue-50 ring-blue-200',
                  };

                  return (
                    <button
                      key={level.id}
                      onClick={() => handleSelect('urgency', level.id)}
                      className={`w-full p-6 rounded-2xl border-2 text-left transition-all ${
                        isSelected 
                          ? `${colorStyles[level.color]} ring-4` 
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <Clock className={`w-6 h-6 ${
                          level.color === 'red' ? 'text-red-500' :
                          level.color === 'orange' ? 'text-orange-500' : 'text-blue-500'
                        }`} />
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{level.label}</h3>
                          <p className="text-sm text-gray-600">{level.description}</p>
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
              <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">
                What's your cost preference?
              </h1>
              <p className="text-gray-600 text-center mb-10">
                We can filter for affordable options
              </p>

              <div className="space-y-4">
                {COST_PREFERENCES.map(pref => {
                  const Icon = pref.icon;
                  const isSelected = selections.costPreference === pref.id;

                  return (
                    <button
                      key={pref.id}
                      onClick={() => handleSelect('costPreference', pref.id)}
                      className={`w-full p-6 rounded-2xl border-2 text-left transition-all ${
                        isSelected 
                          ? 'border-green-300 bg-green-50 ring-4 ring-green-200' 
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                          <Icon className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{pref.label}</h3>
                          <p className="text-sm text-gray-600">{pref.description}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>

            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="bg-blue-600 hover:bg-blue-700 gap-2"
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
  );
}