import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle, Phone, XCircle, 
  CheckCircle, ArrowLeft, Loader2, Play, WifiOff, Wifi,
  Shield, ChevronRight,
} from 'lucide-react';
import EmergencyBanner from '@/components/shared/EmergencyBanner';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import HospitalCard from '@/components/shared/HospitalCard';
import { FIRST_AID_GUIDES, ICON_MAP } from '@/data/firstAidGuides';
import { useFirstAidCache } from '@/hooks/useFirstAidCache';
import GuidedFlowPlayer from '@/components/emergency/GuidedFlowPlayer';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Emergency() {
  const [selectedInjury, setSelectedInjury] = useState(null);
  const [guidedMode, setGuidedMode] = useState(false);
  const { cached, isOnline } = useFirstAidCache();

  const { data: hospitals = [], isLoading } = useQuery({
    queryKey: ['hospitals-emergency'],
    queryFn: () => base44.entities.Hospital.filter({ emergency_services: 'Yes' }),
  });

  const injury = FIRST_AID_GUIDES.find(i => i.id === selectedInjury);

  // Interactive guided flow view
  if (injury && guidedMode) {
    return (
      <GuidedFlowPlayer
        guide={injury}
        onExit={() => setGuidedMode(false)}
        onComplete={() => setGuidedMode(false)}
      />
    );
  }

  if (injury) {
    const Icon = ICON_MAP[injury.icon] || AlertTriangle;
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="ghost"
              onClick={() => setSelectedInjury(null)}
              aria-label="Back to injury types"
              className="gap-2 h-11 min-w-[44px]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to injury types
            </Button>
            {/* Offline indicator */}
            <div className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${
              isOnline
                ? 'text-green-600 bg-green-50'
                : 'text-amber-600 bg-amber-50'
            }`}>
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {isOnline ? 'Online' : 'Offline — guides available'}
            </div>
          </div>

          {/* One-tap 911 */}
          <a href="tel:911" className="block mt-2">
            <div className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-2xl p-5 flex items-center justify-center gap-4 shadow-lg shadow-red-200 transition-colors">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold">Call 911 Now</div>
                <div className="text-red-100 text-sm">Tap to dial emergency services</div>
              </div>
            </div>
          </a>

          <div className="mt-8 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                injury.color === 'red' ? 'bg-red-500' :
                injury.color === 'orange' ? 'bg-orange-500' :
                injury.color === 'purple' ? 'bg-purple-500' :
                injury.color === 'blue' ? 'bg-blue-500' : 'bg-teal-500'
              }`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">{injury.label} Guidance</h1>
            </div>
          </div>

          {/* Start Guided Flow — interactive step-through experience */}
          <button
            onClick={() => setGuidedMode(true)}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl p-5 flex items-center gap-4 shadow-lg shadow-blue-200 transition-colors mb-6"
          >
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Play className="w-6 h-6 text-white" />
            </div>
            <div className="text-left flex-1">
              <div className="text-lg font-bold">Start Interactive Guide</div>
              <div className="text-blue-100 text-sm">Step-by-step with built-in timers & haptic pacing</div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/70" />
          </button>

          {/* When to call 911 */}
          <div className="bg-red-600 text-white rounded-2xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-2">Call 911 immediately if:</h3>
                <p className="text-red-100">{injury.call911}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Do This */}
            <div className="bg-white rounded-2xl border border-green-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Do This</h3>
              </div>
              <ul className="space-y-3">
                {injury.doThis.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Don't Do */}
            <div className="bg-white rounded-2xl border border-red-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Don't Do</h3>
              </div>
              <ul className="space-y-3">
                {injury.dontDo.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nearest ER */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Nearest Emergency Rooms</h2>
            {isLoading ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
              </div>
            ) : hospitals.length === 0 ? (
              <p className="text-gray-600 text-center py-6">No emergency rooms in our database yet.</p>
            ) : (
              <div className="space-y-4">
                {hospitals.slice(0, 2).map(hospital => (
                  <HospitalCard key={hospital.id} hospital={hospital} />
                ))}
              </div>
            )}
          </div>

          <DisclaimerBanner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-2xl mb-6">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Emergency Guidance</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            What to do while waiting for help. Select your situation below.
          </p>
          {/* Offline status indicator */}
          <div className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full mt-4 ${
            isOnline
              ? 'text-green-600 bg-green-50'
              : 'text-amber-600 bg-amber-50'
          }`}>
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {isOnline ? 'Online' : 'Offline — all guides cached & available'}
          </div>
        </div>

        {/* Emergency Profile quick access */}
        <Link
          to={createPageUrl('EmergencyProfile')}
          className="block bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-2xl p-4 flex items-center gap-4 shadow-lg shadow-red-200 transition-colors mb-6"
        >
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 text-left">
            <div className="text-lg font-bold">My Emergency Profile</div>
            <div className="text-red-100 text-sm">Medical info, allergies & contacts — offline ready</div>
          </div>
          <ChevronRight className="w-5 h-5 text-white/70" />
        </Link>

        {/* One-tap 911 — main screen */}
        <a href="tel:911" className="block mt-6">
          <div className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-2xl p-5 flex items-center justify-center gap-4 shadow-lg shadow-red-200 transition-colors">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold">Call 911 Now</div>
              <div className="text-red-100 text-sm">Tap to dial emergency services</div>
            </div>
          </div>
        </a>

        <div className="mt-10 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Select type of injury or emergency:</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FIRST_AID_GUIDES.map(type => {
              const Icon = ICON_MAP[type.icon] || AlertTriangle;
              const bgColors = {
                red: 'bg-red-500',
                orange: 'bg-orange-500',
                purple: 'bg-purple-500',
                blue: 'bg-blue-500',
                teal: 'bg-teal-500',
              };

              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedInjury(type.id)}
                  aria-label={`View first aid guidance for ${type.label}`}
                  className="bg-white rounded-2xl border border-gray-200 p-6 text-left active:border-gray-400 active:shadow-md transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <div className={`w-12 h-12 ${bgColors[type.color]} rounded-xl flex items-center justify-center mb-4 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{type.label}</h3>
                </button>
              );
            })}
          </div>
        </div>

        <DisclaimerBanner />
      </div>
    </div>
  );
}