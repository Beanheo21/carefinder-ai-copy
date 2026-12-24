import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
  Compass, MapPin, AlertCircle, Phone, ArrowRight, HeartPulse,
  Navigation, Activity, ShieldCheck, Zap, WifiOff, ListChecks,
} from 'lucide-react';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import LocationSearch from '@/components/LocationSearch';

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[270px]">
      {/* glow behind device */}
      <div className="absolute inset-0 -z-10 translate-y-6 scale-95 rounded-[3rem] bg-gradient-to-br from-blue-500 to-cyan-400 blur-3xl opacity-40" />

      <div className="absolute -left-7 top-28 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-xl ring-1 ring-black/5">
        <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
        <span className="text-xs font-semibold text-slate-900">2.1 mi away</span>
      </div>
      <div className="absolute -right-6 bottom-32 z-10 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-xl ring-1 ring-black/5">
        <Activity className="h-3.5 w-3.5 text-blue-600" />
        <span className="text-xs font-semibold text-slate-900">Open now</span>
      </div>

      <div className="rounded-[2.6rem] bg-slate-900 p-2.5 shadow-2xl ring-1 ring-white/10">
        <div className="overflow-hidden rounded-[2.1rem] bg-white">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-500 px-5 pb-9 pt-7 text-white">
            <p className="text-xs font-medium text-white/80">Care near you</p>
            <p className="text-xl font-heading font-bold">3 facilities found</p>
          </div>
          <div className="-mt-5 space-y-2.5 px-3 pb-4">
            {[
              { n: 'Paoli Hospital · ER', d: '2.1 mi · Open', c: '#ef4444' },
              { n: 'AFC Urgent Care', d: '0.9 mi · Short wait', c: '#06b6d4' },
              { n: 'Malvern Clinic', d: '1.4 mi · In-network', c: '#2563eb' },
            ].map((h) => (
              <div key={h.n} className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 shadow-sm ring-1 ring-black/5">
                <span className="h-9 w-9 flex-shrink-0 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${h.c}22` }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: h.c }} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-slate-900">{h.n}</p>
                  <p className="truncate text-[11px] text-slate-500">{h.d}</p>
                </div>
              </div>
            ))}
            <div className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-[13px] font-semibold text-white">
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

  const stats = [
    { icon: MapPin, label: '5,000+ verified facilities' },
    { icon: Zap, label: 'Matches in seconds' },
    { icon: WifiOff, label: 'First aid works offline' },
  ];

  const steps = [
    { icon: ListChecks, title: 'Tell us what you need', desc: 'Answer a few quick questions about your situation.' },
    { icon: Compass, title: 'See the nearest match', desc: 'We rank facilities by distance, services, and wait.' },
    { icon: Navigation, title: 'Go — with guidance', desc: 'Get directions and first-aid steps for the way there.' },
  ];

  const features = [
    { to: 'FindCare', icon: Compass, tile: 'from-blue-500 to-indigo-500', title: 'Get recommendations', desc: "Matched to the right facilities for your situation.", cta: 'Find care' },
    { to: 'Emergency', icon: AlertCircle, tile: 'from-rose-500 to-red-500', title: 'Emergency guidance', desc: 'First steps while help is on the way.', cta: 'View guidance' },
    { to: 'Hospitals', icon: MapPin, tile: 'from-cyan-500 to-teal-500', title: 'Browse facilities', desc: 'Verified hospitals, urgent cares & clinics.', cta: 'Browse all' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ===== HERO (dark, dramatic) ===== */}
      <section className="relative overflow-hidden bg-slate-950">
        {/* animated color glows */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-40 -left-32 h-[36rem] w-[36rem] rounded-full blur-3xl ambient-float-slow"
               style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.55), transparent 70%)' }} />
          <div className="absolute -top-20 right-[-10rem] h-[34rem] w-[34rem] rounded-full blur-3xl ambient-float-slower"
               style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.45), transparent 70%)' }} />
          <div className="absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] rounded-full blur-3xl ambient-float-slow"
               style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.35), transparent 70%)' }} />
          <div className="absolute inset-0 opacity-[0.15]"
               style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)', backgroundSize: '26px 26px',
                        maskImage: 'radial-gradient(120% 90% at 50% 0%, black, transparent 70%)',
                        WebkitMaskImage: 'radial-gradient(120% 90% at 50% 0%, black, transparent 70%)' }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-24">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-cyan-200 backdrop-blur mb-6"
              >
                <ShieldCheck className="h-4 w-4" /> Your pocket guide to care
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl sm:text-6xl lg:text-[4.2rem] text-white mb-5"
              >
                Find the right care,{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">faster.</span>
              </motion.h1>

              <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                Novitae finds the nearest hospital or clinic for your situation — and walks you
                through first aid while you get there.
              </p>

              {!showLocationSearch ? (
                <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 mb-7">
                  <Button
                    size="lg"
                    onClick={() => setShowLocationSearch(true)}
                    className="h-12 px-7 text-base gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-0 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50"
                  >
                    <MapPin className="w-5 h-5" />
                    Find care near me
                  </Button>
                  <Link to={createPageUrl('Emergency')}>
                    <Button size="lg" variant="outline"
                      className="h-12 px-7 text-base gap-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
                      <AlertCircle className="w-5 h-5" />
                      Emergency guidance
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="mb-7">
                  <LocationSearch onLocationFound={handleLocationFound} />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2">
                {stats.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="inline-flex items-center gap-1.5 text-sm text-slate-400">
                      <Icon className="h-4 w-4 text-cyan-400" /> {s.label}
                    </div>
                  );
                })}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <PhoneMockup />
            </motion.div>
          </div>
        </div>
        <div className="h-10 bg-gradient-to-b from-transparent to-background" />
      </section>

      {/* ===== Priority actions ===== */}
      <section className="max-w-5xl mx-auto px-6 -mt-10 relative grid sm:grid-cols-2 gap-4">
        <Link
          to={createPageUrl('EmergencyProfile')}
          className="group relative overflow-hidden rounded-2xl p-6 flex items-center gap-4 bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-xl shadow-red-500/25"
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
          className="group rounded-2xl p-6 flex items-center gap-4 bg-card border border-border shadow-lg transition-all hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-0.5"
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

      {/* ===== Disclaimer ===== */}
      <section className="max-w-3xl mx-auto px-6 pt-10">
        <DisclaimerBanner compact />
      </section>

      {/* ===== How it works ===== */}
      <section className="max-w-5xl mx-auto px-6 py-14">
        <h2 className="text-2xl sm:text-3xl text-center text-foreground mb-10">Care in three steps</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative rounded-2xl bg-card border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-4xl font-heading font-bold text-muted/70 leading-none">{i + 1}</span>
                </div>
                <h3 className="text-lg text-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== Explore ===== */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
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

      {/* ===== CTA ===== */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-8 py-14 sm:px-14 text-center">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -top-24 left-1/4 h-80 w-80 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.5), transparent 70%)' }} />
            <div className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.4), transparent 70%)' }} />
          </div>
          <div className="relative max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl mb-4 text-white">Care access, made simple</h2>
            <p className="text-slate-300 leading-relaxed mb-8">
              Built by a student who wanted a faster, calmer way to reach the right care —
              and to know what to do before you get there.
            </p>
            <Button
              size="lg"
              onClick={() => navigate(createPageUrl('FindCare'))}
              className="h-12 px-8 text-base gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-0 shadow-lg shadow-cyan-500/30"
            >
              Find care now <ArrowRight className="w-5 h-5" />
            </Button>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {[['Free', 'Always'], ['Offline', 'First aid ready'], ['Verified', 'Facility data']].map(([big, small]) => (
                <div key={big} className="text-center">
                  <div className="text-3xl font-heading font-bold text-white">{big}</div>
                  <div className="text-sm text-slate-400">{small}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
