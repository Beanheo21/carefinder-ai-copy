import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Heart, MapPin, AlertCircle, Shield, ArrowRight, HeartPulse } from 'lucide-react';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import LocationSearch from '@/components/LocationSearch';

export default function Home() {
  const [showLocationSearch, setShowLocationSearch] = useState(false);
  const navigate = useNavigate();

  const handleLocationFound = (location) => {
    navigate(createPageUrl('Results') + `?lat=${location.latitude}&lng=${location.longitude}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground tracking-tight leading-tight mb-6">
              Find the right care
              <span className="block text-primary">
                faster, safer
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
              Discover the closest hospitals to your location with verified data and real-time directions.
            </p>

            {!showLocationSearch ? (
              <>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <Button 
                    size="lg" 
                    onClick={() => setShowLocationSearch(true)}
                    className="h-14 px-8 text-lg bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 shadow-lg shadow-blue-200 gap-2"
                  >
                    <MapPin className="w-5 h-5" />
                    Find Care Near Me
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  
                  <Link to={createPageUrl('Emergency')}>
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="h-14 px-8 text-lg border-2 gap-2"
                    >
                      <AlertCircle className="w-5 h-5" />
                      Emergency Guidance
                    </Button>
                  </Link>
                </div>
              </>
            ) : (
              <div className="mb-8">
                <LocationSearch onLocationFound={handleLocationFound} />
              </div>
            )}

            <DisclaimerBanner compact />
          </div>
        </div>
      </section>

      {/* Emergency Profile Banner */}
      <section className="max-w-6xl mx-auto px-6 pb-4">
        <Link
          to={createPageUrl('EmergencyProfile')}
          className="block bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-6 transition-all duration-300 hover:shadow-xl hover:shadow-red-200"
        >
          <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
            <HeartPulse className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-white mb-1">Set Up Your Emergency Profile</h3>
            <p className="text-red-100">
              Store blood type, allergies, medications & contacts on-device. Works offline — ready when you need it most.
            </p>
          </div>
          <div className="flex items-center gap-2 text-white font-medium">
            Get Started <ArrowRight className="w-5 h-5" />
          </div>
        </Link>
      </section>

      {/* 911 Call Guide quick access */}
      <section className="max-w-6xl mx-auto px-6 pt-4">
        <Link
          to={createPageUrl('CallGuide')}
          className="block bg-card border border-border rounded-3xl p-6 flex items-center gap-5 hover:border-primary/40 hover:shadow-lg transition-all duration-300"
        >
          <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-7 h-7 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-0.5">How to Call 911</h3>
            <p className="text-muted-foreground text-sm">
              Know exactly what to say and do — a calm, step-by-step guide for the moment it counts.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        </Link>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <Link 
            to={createPageUrl('FindCare')} 
            className="group bg-card rounded-3xl p-8 border border-border hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Get Recommendations</h3>
            <p className="text-muted-foreground leading-relaxed">
              Tell us what you need and we'll match you with the right hospitals and clinics for your situation.
            </p>
            <span className="inline-flex items-center gap-2 text-blue-600 font-medium mt-4 group-hover:gap-3 transition-all">
              Find Care <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link 
            to={createPageUrl('Emergency')} 
            className="group bg-card rounded-3xl p-8 border border-border hover:border-red-200 hover:shadow-xl hover:shadow-red-100/50 transition-all duration-300"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Emergency Guidance</h3>
            <p className="text-muted-foreground leading-relaxed">
              Learn what to do while waiting for help — immediate safety steps and when to call 911.
            </p>
            <span className="inline-flex items-center gap-2 text-red-600 font-medium mt-4 group-hover:gap-3 transition-all">
              View Guidance <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <Link 
            to={createPageUrl('Hospitals')} 
            className="group bg-card rounded-3xl p-8 border border-border hover:border-teal-200 hover:shadow-xl hover:shadow-teal-100/50 transition-all duration-300"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Browse All Facilities</h3>
            <p className="text-muted-foreground leading-relaxed">
              Search our verified list of hospitals, urgent cares, and clinics in your community.
            </p>
            <span className="inline-flex items-center gap-2 text-teal-600 font-medium mt-4 group-hover:gap-3 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Trust Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 sm:p-14 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-6">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Built for Your Community</h2>
          <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            This app was created by students who care about making healthcare access easier. 
            All recommendations are verified and designed to help — not replace — professional medical care.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">100%</div>
              <div className="text-sm text-slate-300">Student-Built</div>
            </div>
            <div className="w-px h-10 bg-slate-700 hidden sm:block" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">Free</div>
              <div className="text-sm text-slate-300">Always</div>
            </div>
            <div className="w-px h-10 bg-slate-700 hidden sm:block" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">Verified</div>
              <div className="text-sm text-slate-300">Data</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-3xl p-10 sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="text-white text-center sm:text-left">
            <h2 className="text-3xl font-bold mb-2">Need help right now?</h2>
            <p className="text-blue-50">Get matched with the right care in under a minute.</p>
          </div>
          <Link to={createPageUrl('FindCare')}>
            <Button size="lg" className="h-14 px-8 bg-white text-blue-600 hover:bg-blue-50 font-semibold gap-2">
              Get Started <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}