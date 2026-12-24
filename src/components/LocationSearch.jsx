import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Navigation, Loader2, Search } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function LocationSearch({ onLocationFound }) {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUseCurrentLocation = () => {
    setLoading(true);
    setError('');
    
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLoading(false);
        onLocationFound({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          source: 'geolocation'
        });
      },
      (err) => {
        setLoading(false);
        // Give a specific, actionable message per error type instead of one
        // vague catch-all. PERMISSION_DENIED (code 1) is the most common
        // case in practice: once a user denies (or a browser silently
        // treats a stale/blocked state as denied), the browser will NOT
        // show the permission prompt again on future attempts — it just
        // fails immediately with no popup at all, which otherwise looks
        // exactly like the button "doing nothing."
        if (err.code === 1) {
          setError(
            'Location access is blocked for this site. Tap the lock/site-info icon in your browser\'s address bar, allow Location, then try again — or enter an address below instead.'
          );
        } else if (err.code === 2) {
          setError('Your location is currently unavailable. Please try again or enter an address instead.');
        } else if (err.code === 3) {
          setError('Getting your location took too long. Please try again or enter an address instead.');
        } else {
          setError('Unable to get your location. Please enter an address instead.');
        }
      }
    );
  };

  const handleAddressSearch = async () => {
    if (!address.trim()) {
      setError('Please enter an address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Extract latitude and longitude coordinates for this address: "${address}". Return only the coordinates.`,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            latitude: { type: "number" },
            longitude: { type: "number" },
            formatted_address: { type: "string" }
          }
        }
      });

      if (result.latitude && result.longitude) {
        onLocationFound({
          latitude: result.latitude,
          longitude: result.longitude,
          address: result.formatted_address || address,
          source: 'address'
        });
      } else {
        setError('Could not find location. Please try a different address.');
      }
    } catch (err) {
      setError('Error finding location. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="bg-white/95 rounded-3xl shadow-2xl shadow-blue-200/20 p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Find Care Near You</h2>
            <p className="text-sm text-muted-foreground">We'll show the closest hospitals to your location</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <Button
            onClick={handleUseCurrentLocation}
            disabled={loading}
            className="w-full h-14 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-200/50 gap-3"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Getting your location...
              </>
            ) : (
              <>
                <Navigation className="w-5 h-5" />
                Use My Current Location
              </>
            )}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-muted-foreground font-medium">or enter an address</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Enter city, zip code, or address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddressSearch()}
              aria-label="Enter address to search"
              className="h-12 text-base rounded-xl flex-1 min-w-0"
            />
            <Button
              onClick={handleAddressSearch}
              disabled={loading}
              aria-label="Search for address"
              className="h-12 w-12 shrink-0 bg-gray-900 hover:bg-gray-800 rounded-xl"
            >
              <Search className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}