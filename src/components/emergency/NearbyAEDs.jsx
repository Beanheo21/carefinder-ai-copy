import { useState } from 'react';
import { Zap, MapPin, Plus, Loader2, CheckCircle2 } from 'lucide-react';
import { useNearbyAEDs } from '@/hooks/useNearbyAEDs';

export default function NearbyAEDs() {
  const [userLocation, setUserLocation] = useState(null);
  const [locatingUser, setLocatingUser] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  const { aeds, isLoading, submitAedAtCurrentLocation, isSubmitting } = useNearbyAEDs(userLocation);

  const getUserLocation = () => {
    setLocatingUser(true);
    if (!navigator.geolocation) {
      setLocatingUser(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocatingUser(false);
      },
      () => setLocatingUser(false)
    );
  };

  const handleAddAed = () => {
    if (!newName.trim()) return;
    submitAedAtCurrentLocation(newName.trim(), newNotes.trim(), (success) => {
      if (success) {
        setNewName('');
        setNewNotes('');
        setShowAddForm(false);
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 4000);
      }
    });
  };

  return (
    <div className="bg-card rounded-2xl border border-border p-6 mb-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center">
          <Zap className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">Nearby AEDs (Defibrillators)</h3>
      </div>

      {!userLocation ? (
        <button
          onClick={getUserLocation}
          disabled={locatingUser}
          className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-60"
        >
          {locatingUser ? <Loader2 className="w-4 h-4 animate-spin" /> : <MapPin className="w-4 h-4" />}
          {locatingUser ? 'Finding your location...' : 'Find AEDs near me'}
        </button>
      ) : isLoading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : aeds.length === 0 ? (
        <p className="text-sm text-muted-foreground mb-3">No AEDs reported nearby yet. If you know of one, add it below.</p>
      ) : (
        <div className="space-y-2 mb-3">
          {aeds.map(aed => (
            <div key={aed.id} className="flex items-center justify-between gap-3 bg-amber-50 dark:bg-amber-950/20 rounded-xl px-4 py-2.5">
              <div>
                <p className="text-sm font-medium text-foreground">{aed.name}</p>
                {aed.notes && <p className="text-xs text-muted-foreground">{aed.notes}</p>}
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">{aed.distance.toFixed(1)} mi</span>
                <a
                  href={`https://maps.google.com/?q=${aed.latitude},${aed.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 underline"
                >
                  Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {justAdded && (
        <div className="flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400 mt-2">
          <CheckCircle2 className="w-4 h-4" /> Thanks — AED added for others to find.
        </div>
      )}

      {userLocation && !showAddForm && !justAdded && (
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-1.5 text-sm font-medium text-amber-700 dark:text-amber-400 hover:underline mt-1"
        >
          <Plus className="w-4 h-4" /> Know of an AED here? Add it
        </button>
      )}

      {showAddForm && (
        <div className="mt-3 space-y-2">
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            placeholder="Where is it? e.g. \"Front lobby, City Gym\""
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm"
          />
          <input
            value={newNotes}
            onChange={e => setNewNotes(e.target.value)}
            placeholder="Notes (optional) — e.g. \"Red cabinet by front desk\""
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm"
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddAed}
              disabled={!newName.trim() || isSubmitting}
              className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg min-h-[40px] disabled:opacity-60"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Add at my current location
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-sm font-medium text-muted-foreground px-3"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
