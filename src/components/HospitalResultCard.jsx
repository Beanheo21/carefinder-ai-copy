import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Navigation, Star } from 'lucide-react';

export default function HospitalResultCard({ hospital, distance, userLocation }) {
  const getDirectionsUrl = () => {
    return `https://www.google.com/maps/dir/?api=1&origin=${userLocation.latitude},${userLocation.longitude}&destination=${hospital.latitude},${hospital.longitude}`;
  };

  const getRatingColor = (rating) => {
    if (rating === 'Not Available') return 'bg-muted text-muted-foreground';
    const num = parseInt(rating);
    if (num >= 4) return 'bg-green-100 text-green-800';
    if (num >= 3) return 'bg-yellow-100 text-yellow-800';
    return 'bg-orange-100 text-orange-800';
  };

  return (
    <Card className="hover:shadow-xl transition-all duration-300 border-border overflow-hidden w-full">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-teal-50 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-base sm:text-xl mb-2 leading-snug">{hospital.facility_name}</CardTitle>
            <div className="flex items-center gap-2 text-primary font-semibold text-base sm:text-lg">
              <Navigation className="w-5 h-5" />
              {distance.toFixed(1)} miles away
            </div>
          </div>
          {hospital.overall_rating && (
            <Badge className={`${getRatingColor(hospital.overall_rating)} px-3 py-1 gap-1`}>
              <Star className="w-3 h-3" />
              {hospital.overall_rating}
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="pt-6 space-y-4">
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 mt-1 text-muted-foreground/60 flex-shrink-0" />
            <div className="text-sm">
              <div>{hospital.address}</div>
              <div>{hospital.city}, {hospital.state} {hospital.zip_code}</div>
            </div>
          </div>
          
          {hospital.phone && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4 text-muted-foreground/60" />
              <a
                href={`tel:${hospital.phone}`}
                aria-label={`Call ${hospital.facility_name} at ${hospital.phone}`}
                className="text-sm hover:text-primary transition-colors"
              >
                {hospital.phone}
              </a>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {hospital.emergency_services === 'Yes' && (
            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
              Emergency Services
            </Badge>
          )}
          {hospital.birthing_friendly === 'Y' && (
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
              Birthing Friendly
            </Badge>
          )}
          {hospital.hospital_type && (
            <Badge variant="outline" className="text-xs">
              {hospital.hospital_type}
            </Badge>
          )}
        </div>

        <Button
          onClick={() => window.open(getDirectionsUrl(), '_blank')}
          aria-label={`Get directions to ${hospital.facility_name}`}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 gap-2 min-h-[44px]"
        >
          <Navigation className="w-4 h-4" />
          Get Directions
        </Button>
      </CardContent>
    </Card>
  );
}