import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Compass, MapPin, AlertCircle, Phone, ArrowRight, HeartPulse } from 'lucide-react';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import LocationSearch from '@/components/LocationSearch';
import AmbientBackground from '@/components/shared/AmbientBackground';

export default function Home() {
  const [showLocationSearch, setShowLocationSearch] = useState(false);
  const navigate = useNavigate();

  const handleLocationFound = (location) => {
    navigate(createPageUrl('Results') + `?lat=${location.latitude}&lng=${location.longitude}`);
  };

  const features = [
    {
      to: 'FindCare',
      icon: Compass,
      title: 'Get recommendations',
      desc: "Tell us what you need and we'll point you to the right hospitals and clinics for your situation.",
      cta: 'Find care',
    },
    {
      to: 'Emergency',
      icon: AlertCircle,
      title: 'Emergency guidance',
      desc: 'What to do while help is on the way — clear first steps, and when to call 911.',
      cta: 'View guidance',
    },
    {
      to: 'Hospitals',
      icon: MapPin,
      title: 'Browse all facilities',
      desc: 'Search a verified list of hospitals, urgent cares, and clinics in your community.',
      cta: 'View all',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <AmbientBackground tone="blue" />
        <div className="relative max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl lg:text-7xl text-foreground mb-6"
          >
            Find the right care,
            <br />
            faster.
          </motion.h1>

          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto">
            Novitae finds the nearest hospital or clinic for your situation — and
            walks you through first aid while you get there.
          </p>

          {!showLocationSearch ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
              <Button
                size="lg"
                onClick={() => setShowLocationSearch(true)}
                className="h-12 px-7 text-base gap-2"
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
            <div className="mb-10">
              <LocationSearch onLocationFound={handleLocationFound} />
            </div>
          )}

          <div className="max-w-md mx-auto">
            <DisclaimerBanner compact />
          </div>
        </div>
      </section>

      {/* Primary actions: Emergency Profile + 911 guide */}
      <section className="max-w-4xl mx-auto px-6 pt-14 space-y-4">
        <Link
          to={createPageUrl('EmergencyProfile')}
          className="group block bg-card border border-border rounded-2xl p-6 flex items-center gap-5 transition-colors hover:border-destructive/40"
        >
          <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0">
            <HeartPulse className="w-6 h-6 text-destructive" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg text-foreground mb-0.5">Set up your emergency profile</h3>
            <p className="text-sm text-muted-foreground">
              Blood type, allergies, medications, and contacts — stored on your device, ready offline.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>

        <Link
          to={createPageUrl('CallGuide')}
          className="group block bg-card border border-border rounded-2xl p-6 flex items-center gap-5 transition-colors hover:border-primary/40"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg text-foreground mb-0.5">How to call 911</h3>
            <p className="text-sm text-muted-foreground">
              A calm, step-by-step guide for exactly what to say and do when it counts.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-3 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.to}
                to={createPageUrl(f.to)}
                className="group block bg-card rounded-2xl p-7 border border-border transition-colors hover:border-primary/40"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5 ring-1 ring-primary/10">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{f.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-primary text-sm font-medium">
                  {f.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trust */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-foreground text-background px-8 py-14 sm:px-14 text-center">
          <AmbientBackground tone="slate" />
          <div className="relative max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl mb-4 text-background">Built for your community</h2>
            <p className="text-background/70 leading-relaxed mb-10">
              Novitae was built by a student who wanted this to exist — a free, calm
              way to reach the right care and know what to do in the moments before you get there.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {[
                ['Free', 'Always'],
                ['Offline', 'First aid ready'],
                ['Verified', 'Facility data'],
              ].map(([big, small]) => (
                <div key={big} className="text-center">
                  <div className="text-2xl font-heading text-background">{big}</div>
                  <div className="text-sm text-background/60">{small}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
