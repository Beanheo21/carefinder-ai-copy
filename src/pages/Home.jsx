import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Compass, MapPin, AlertCircle, Phone, ArrowRight, HeartPulse, Navigation, Activity } from 'lucide-react';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import LocationSearch from '@/components/LocationSearch';
import AmbientBackground from '@/components/shared/AmbientBackground';

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[260px]">
      {/* floating accent pills for energy */}
      <div className="absolute -left-6 top-24 z-10 hidden sm:flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-lg shadow-primary/10 ring-1 ring-black/5">
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
        <span className="text-xs font-semibold text-foreground">2.1 mi away</span>
      </div>
      <div className="absolute -right-5 bottom-28 z-10 hidden sm:flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-lg shadow-primary/10 ring-1 ring-black/5">
        <Activity className="h-3.5 w-3.5 text-primary" />
        <span className="text-xs font-semibold text-foreground">Open now</span>
      </div>

      <div className="rounded-[2.4rem] bg-foreground p-2.5 shadow-2xl shadow-primary/25">
        <div className="overflow-hidden rounded-[2rem] bg-background">
          <div className="bg-gradient-to-br from-primary to-accent px-5 pb-8 pt-6 text-white">
            <p className="text-xs/5 font-medium text-white/80">Care near you</p>
            <p className="text-lg font-heading font-semibold">3 facilities found</p>
          </div>
          <div className="-mt-4 space-y-2.5 px-3 pb-4">
            {[
              { n: 'Paoli Hospital · ER', d: '2.1 mi · Open', c: '#ef4444' },
              { n: 'AFC Urgent Care', d: '0.9 mi · Short wait', c: '#06b6d4' },
              { n: 'Malvern Clinic', d: '1.4 mi · In-network', c: '#2563eb' },
            ].map((h) => (
              <div key={h.n} className="flex items-center gap-3 rounded-2xl bg-card px-3 py-2.5 shadow-sm ring-1 ring-black/5">
                <span className="h-9 w-9 flex-shrink-0 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${h.c}22` }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: h.c }} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-foreground">{h.n}</p>
                  <p className="truncate text-[11px] text-muted-foreground">{h.d}</p>
                </div>
              </div>
            ))}
            <div className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent py-3 text-[13px] font-semibold text-white">
              <Navigation className="h-4 w-4" /> Use my location
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [showLocationSearch, setShowLocationSearch] = useState(false);
  const navigate = useNavigate();

  const handleLocationFound = (location) => {
    navigate(createPageUrl('Results') + `?lat=${location.latitude}&lng=${location.longitude}`);
  };

  const features = [
    { to: 'FindCare', icon: Compass, tile: 'from-blue-500 to-indigo-500', title: 'Get recommendations', desc: "Answer a few quick questions and get matched to the right facilities for your situation.", cta: 'Find care' },
    { to: 'Emergency', icon: AlertCircle, tile: 'from-rose-500 to-red-500', title: 'Emergency guidance', desc: 'Clear first steps while help is on the way — and when to call 911.', cta: 'View guidance' },
    { to: 'Hospitals', icon: MapPin, tile: 'from-cyan-500 to-teal-500', title: 'Browse facilities', desc: 'Search verified hospitals, urgent cares, and clinics near you.', cta: 'Browse all' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <AmbientBackground tone="blue" />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl sm:text-6xl text-foreground mb-5"
              >
                Find the right care,{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">faster.</span>
              </motion.h1>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                Novitae finds the nearest hospital or clinic for your situation — and walks you
                through first aid while you get there.
              </p>

              {!showLocationSearch ? (
                <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 mb-6">
                  <Button
                    size="lg"
                    onClick={() => setShowLocationSearch(true)}
                    className="h-12 px-7 text-base gap-2 bg-gradient-to-r from-primary to-accent text-white border-0 shadow-lg shadow-primary/30"
                  >
                    <MapPin className="w-5 h-5" />
                    Find care near me
                  </Button>
                  <Link to={createPageUrl('Emergency')}>
                    <Button size="lg" variant="outline" className="h-12 px-7 text-base gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Emergency guidance
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="mb-6">
                  <LocationSearch onLocationFound={handleLocationFound} />
                </div>
              )}

              <div className="max-w-md mx-auto lg:mx-0">
                <DisclaimerBanner compact />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block"
            >
              <PhoneMockup />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Priority actions */}
      <section className="max-w-5xl mx-auto px-6 -mt-2 grid sm:grid-cols-2 gap-4">
        <Link
          to={createPageUrl('EmergencyProfile')}
          className="group relative overflow-hidden rounded-2xl p-6 flex items-center gap-4 bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-lg shadow-red-500/20"
        >
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg text-white mb-0.5">Emergency profile</h3>
            <p className="text-sm text-white/85">Allergies, meds & contacts — on your device, offline.</p>
          </div>
          <ArrowRight className="w-5 h-5 flex-shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>

        <Link
          to={createPageUrl('CallGuide')}
          className="group rounded-2xl p-6 flex items-center gap-4 bg-card border border-border shadow-sm transition-all hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-0.5"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg text-foreground mb-0.5">How to call 911</h3>
            <p className="text-sm text-muted-foreground">A calm, step-by-step guide for when it counts.</p>
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-3 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.to}
                to={createPageUrl(f.to)}
                className="group block bg-card rounded-2xl p-6 border border-border shadow-sm transition-all hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.tile} flex items-center justify-center mb-5 shadow-md`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{f.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold">
                  {f.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trust / CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-accent px-8 py-14 sm:px-14 text-center text-white">
          <AmbientBackground tone="slate" />
          <div className="relative max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl mb-4 text-white">Care access, made simple</h2>
            <p className="text-white/85 leading-relaxed mb-10">
              Built by a student who wanted a faster, calmer way to reach the right care — and to
              know what to do in the moments before you get there.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {[['Free', 'Always'], ['Offline', 'First aid ready'], ['Verified', 'Facility data']].map(([big, small]) => (
                <div key={big} className="text-center">
                  <div className="text-3xl font-heading font-bold text-white">{big}</div>
                  <div className="text-sm text-white/70">{small}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
