import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import {
  AlertTriangle, Phone, XCircle,
  CheckCircle, ArrowLeft, Loader2, Play, WifiOff, Wifi,
  Shield, ChevronRight, LifeBuoy, GraduationCap, Search, X,
} from 'lucide-react';

// Common lay terms mapped to guide ids, so searching "heart attack" finds
// Chest Pain, "cut" finds Bleeding, etc.
const SEARCH_SYNONYMS = {
  cpr: ['cardiac arrest', 'not breathing', 'no pulse', 'unconscious', 'collapsed'],
  bleeding: ['cut', 'laceration', 'wound', 'blood'],
  burn: ['scald', 'scalded', 'fire'],
  head_injury: ['concussion', 'hit head', 'bump head'],
  fracture: ['broken', 'break', 'sprain'],
  chest_pain: ['heart attack', 'cardiac', 'chest tightness'],
  choking: ['airway', 'cant breathe', 'heimlich'],
  seizure: ['convulsion', 'epilepsy', 'fit'],
  eye_injury: ['eye', 'chemical in eye'],
  allergic_reaction: ['anaphylaxis', 'allergy', 'epipen', 'bee sting'],
  heatstroke: ['heat exhaustion', 'overheating', 'heat'],
};
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import HospitalCard from '@/components/shared/HospitalCard';
import { getLocalizedGuides, ICON_MAP } from '@/data/firstAidGuides';
import { useFirstAidCache } from '@/hooks/useFirstAidCache';
import GuidedFlowPlayer from '@/components/emergency/GuidedFlowPlayer';
import SOSShare from '@/components/emergency/SOSShare';
import NearbyAEDs from '@/components/emergency/NearbyAEDs';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '@/lib/LanguageContext';

export default function Emergency() {
  const [selectedInjury, setSelectedInjury] = useState(null);
  const [guidedMode, setGuidedMode] = useState(false);
  const [practiceMode, setPracticeMode] = useState(false);
  const [showSOS, setShowSOS] = useState(false);
  const [query, setQuery] = useState('');
  const { cached, isOnline } = useFirstAidCache();
  const { language, t } = useLanguage();
  const guides = getLocalizedGuides(language);

  const q = query.trim().toLowerCase();
  const filteredGuides = q
    ? guides.filter((g) => {
        const hay = [g.label, g.id.replace(/_/g, ' '), ...(SEARCH_SYNONYMS[g.id] || [])]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
    : guides;

  // Deep-link support: a URL like /Emergency?sos=1 opens straight to the SOS
  // share flow. Meant to be wired up to an iOS Shortcut with a Siri phrase
  // (e.g. "Hey Siri, Send SOS") via Shortcuts' "Open URLs" action — no native
  // app or code on our side can register the Siri phrase itself, but any
  // shortcut that opens this URL gets triggered by voice for free.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('sos') === '1') {
      setShowSOS(true);
      params.delete('sos');
      const rest = params.toString();
      window.history.replaceState({}, '', `${window.location.pathname}${rest ? `?${rest}` : ''}`);
    }
  }, []);

  const { data: hospitals = [], isLoading } = useQuery({
    queryKey: ['hospitals-emergency'],
    queryFn: () => base44.entities.Hospital.filter({ emergency_services: 'Yes' }),
  });

  const injury = guides.find(i => i.id === selectedInjury);

  // Interactive guided flow view
  if (injury && guidedMode) {
    return (
      <GuidedFlowPlayer
        guide={injury}
        practiceMode={practiceMode}
        onExit={() => { setGuidedMode(false); setPracticeMode(false); }}
        onComplete={() => { setGuidedMode(false); setPracticeMode(false); }}
      />
    );
  }

  if (injury) {
    const Icon = ICON_MAP[injury.icon] || AlertTriangle;
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="ghost"
              onClick={() => setSelectedInjury(null)}
              aria-label="Back to injury types"
              className="gap-2 h-11 min-w-[44px]"
            >
              <ArrowLeft className="w-4 h-4" /> {t('emergency_backToTypes')}
            </Button>
            {/* Offline indicator */}
            <div className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${
              isOnline
                ? 'text-green-600 bg-green-50'
                : 'text-amber-600 bg-amber-50'
            }`}>
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {isOnline ? t('emergency_online') : t('emergency_offline')}
            </div>
          </div>

          {/* One-tap 911 */}
          <a href="tel:911" className="block mt-2">
            <div className="bg-red-600 hover:bg-red-700 active:scale-[0.97] text-white rounded-2xl p-5 flex items-center justify-center gap-4 shadow-xl transition-all pulse-glow-red">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold">{t('emergency_call911Now')}</div>
                <div className="text-red-100 text-sm">{t('emergency_call911Tap')}</div>
              </div>
            </div>
          </a>

          <div className="mt-8 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                injury.color === 'red' ? 'bg-red-500' :
                injury.color === 'orange' ? 'bg-orange-500' :
                injury.color === 'purple' ? 'bg-purple-500' :
                injury.color === 'blue' ? 'bg-primary/100' : 'bg-teal-500'
              }`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">{injury.label} Guidance</h1>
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
              <div className="text-lg font-bold">{t('emergency_startGuide')}</div>
              <div className="text-blue-100 text-sm">{t('emergency_startGuideSub')}</div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/70" />
          </button>

          {/* Practice Mode — CPR only, for building muscle memory with no
              real-emergency framing (no glowing 911 button, no AED prompt) */}
          {injury.id === 'cpr' && (
            <button
              onClick={() => { setPracticeMode(true); setGuidedMode(true); }}
              className="w-full bg-card border-2 border-dashed border-amber-300 dark:border-amber-800 hover:border-amber-400 rounded-2xl p-4 flex items-center gap-4 transition-colors mb-6"
            >
              <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="text-left flex-1">
                <div className="font-bold text-foreground">Practice Mode</div>
                <div className="text-muted-foreground text-sm">Build muscle memory — no pressure, no real 911 button</div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          )}

          {/* AED locator — CPR-specific, since minutes-to-defibrillation is the
              single biggest survival factor in cardiac arrest */}
          {injury.id === 'cpr' && <NearbyAEDs />}

          {/* When to call 911 */}
          <div className="bg-red-600 text-white rounded-2xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-2">{t('emergency_call911If')}</h3>
                <p className="text-red-100">{injury.call911}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Do This */}
            <div className="bg-card rounded-2xl border border-green-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{t('emergency_doThis')}</h3>
              </div>
              <ul className="space-y-3">
                {injury.doThis.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Don't Do */}
            <div className="bg-card rounded-2xl border border-red-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{t('emergency_dontDo')}</h3>
              </div>
              <ul className="space-y-3">
                {injury.dontDo.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nearest ER */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">{t('emergency_nearestER')}</h2>
            {isLoading ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : hospitals.length === 0 ? (
              <p className="text-muted-foreground text-center py-6">{t('emergency_noER')}</p>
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
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-2xl mb-6">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">{t('emergency_title')}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('emergency_subtitle')}
          </p>
          {/* Offline status indicator */}
          <div className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full mt-4 ${
            isOnline
              ? 'text-green-600 bg-green-50'
              : 'text-amber-600 bg-amber-50'
          }`}>
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {isOnline ? t('emergency_online') : t('emergency_offline')}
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
            <div className="text-lg font-bold">{t('emergency_profileTitle')}</div>
            <div className="text-red-100 text-sm">{t('emergency_profileSubtitle')}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-white/70" />
        </Link>

        {/* One-tap 911 — main screen */}
        <a href="tel:911" className="block mt-6">
          <div className="bg-red-600 hover:bg-red-700 active:scale-[0.97] text-white rounded-2xl p-5 flex items-center justify-center gap-4 shadow-xl transition-all pulse-glow-red">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold">{t('emergency_call911Now')}</div>
              <div className="text-red-100 text-sm">{t('emergency_call911Tap')}</div>
            </div>
          </div>
        </a>

        {/* SOS quick-share of location + medical info */}
        <button onClick={() => setShowSOS(true)} className="block w-full mt-4">
          <div className="bg-card border-2 border-red-200 dark:border-red-900 hover:border-red-300 hover:shadow-lg active:scale-[0.98] rounded-2xl p-5 flex items-center gap-4 transition-all">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0">
              <LifeBuoy className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div className="text-left flex-1">
              <div className="text-lg font-bold text-foreground">{t('emergency_sosTitle')}</div>
              <div className="text-muted-foreground text-sm">{t('emergency_sosSubtitle')}</div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </button>

        {showSOS && <SOSShare onClose={() => setShowSOS(false)} />}

        <div className="mt-10 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">{t('emergency_selectType')}</h2>

          {/* Search the type of emergency */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search an emergency — e.g. choking, burn, heart attack"
              aria-label="Search the type of emergency"
              className="w-full h-12 rounded-2xl border border-border bg-card pl-11 pr-11 text-base text-foreground placeholder:text-muted-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {filteredGuides.length === 0 ? (
            <div className="text-center py-12 bg-card rounded-2xl border border-border">
              <Search className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-foreground font-semibold mb-1">No match for “{query}”</p>
              <p className="text-sm text-muted-foreground">
                Try another term — or if this is an emergency, call 911.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGuides.map(type => {
                const Icon = ICON_MAP[type.icon] || AlertTriangle;
                const bgColors = {
                  red: 'bg-red-500',
                  orange: 'bg-orange-500',
                  purple: 'bg-purple-500',
                  blue: 'bg-primary/100',
                  teal: 'bg-teal-500',
                };

                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedInjury(type.id)}
                    aria-label={`View first aid guidance for ${type.label}`}
                    className="bg-card rounded-2xl border border-border p-6 text-left hover:border-primary/40 hover:shadow-md active:scale-[0.99] transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <div className={`w-12 h-12 ${bgColors[type.color]} rounded-xl flex items-center justify-center mb-4 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{type.label}</h3>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <DisclaimerBanner />
      </div>
    </div>
  );
}