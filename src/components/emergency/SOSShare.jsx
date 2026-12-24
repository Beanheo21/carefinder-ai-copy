/**
 * SOS Quick-Share — one tap to send your exact GPS location plus a summary
 * of your Emergency Profile (blood type, allergies, conditions) to a saved
 * contact via SMS, or through the native share sheet. Something a map app
 * has no reason to build, but is exactly what matters in the first seconds
 * of an emergency when you can't type coherently.
 */
import { useState } from 'react';
import { LifeBuoy, Loader2, MapPin, Send, Copy, CheckCircle2, X } from 'lucide-react';
import { useEmergencyProfile } from '@/hooks/useEmergencyProfile';
import { useHaptics } from '@/hooks/useHaptics';

function buildMessage(profile, coords) {
  const mapsUrl = coords ? `https://maps.google.com/?q=${coords.lat},${coords.lng}` : null;
  const lines = ['I need help.'];
  if (mapsUrl) lines.push(`My location: ${mapsUrl}`);
  if (profile?.bloodType) lines.push(`Blood type: ${profile.bloodType}`);
  if (profile?.allergies) lines.push(`Allergies: ${profile.allergies}`);
  if (profile?.conditions) lines.push(`Conditions: ${profile.conditions}`);
  lines.push('Sent from CareGuide SOS.');
  return lines.join('\n');
}

export default function SOSShare({ onClose }) {
  const { profile } = useEmergencyProfile();
  const { pulse } = useHaptics();
  const [locating, setLocating] = useState(false);
  const [coords, setCoords] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const getLocation = () => {
    setLocating(true);
    setError(null);
    if (!navigator.geolocation) {
      setError('Location is not supported on this device.');
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
        pulse(30);
      },
      () => {
        setError('Could not get your location. Check location permissions.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const message = buildMessage(profile, coords);
  const contacts = profile?.emergencyContacts || [];

  const handleSendToContact = (phone) => {
    pulse(25);
    window.location.href = `sms:${phone}?body=${encodeURIComponent(message)}`;
  };

  const handleNativeShare = async () => {
    pulse(25);
    if (navigator.share) {
      try {
        await navigator.share({ text: message });
      } catch { /* user cancelled — no-op */ }
    } else {
      handleCopy();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      pulse(20);
      setTimeout(() => setCopied(false), 2500);
    } catch { /* clipboard unavailable — nothing more we can do */ }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-card rounded-3xl w-full max-w-md p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
              <LifeBuoy className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-lg font-bold text-foreground">SOS Quick-Share</h2>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-2 -m-2 text-muted-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          Send your exact location and key medical info to someone who can help — instantly.
        </p>

        {!coords ? (
          <button
            onClick={getLocation}
            disabled={locating}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 text-white rounded-xl py-3.5 font-semibold mb-4 min-h-[48px] transition-colors disabled:opacity-70"
          >
            {locating ? <Loader2 className="w-5 h-5 animate-spin" /> : <MapPin className="w-5 h-5" />}
            {locating ? 'Getting your location...' : 'Get My Location'}
          </button>
        ) : (
          <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-3 mb-4 flex items-center gap-2 text-sm text-green-700 dark:text-green-400 font-medium">
            <CheckCircle2 className="w-4 h-4" /> Location ready to send
          </div>
        )}

        {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

        <div className="bg-muted rounded-xl p-3 mb-4 text-xs text-muted-foreground whitespace-pre-line">
          {message}
        </div>

        {contacts.length > 0 && (
          <div className="mb-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Send to a saved contact</p>
            {contacts.map((c, idx) => (
              <button
                key={idx}
                onClick={() => handleSendToContact(c.phone)}
                className="w-full flex items-center justify-between bg-accent hover:bg-accent/70 rounded-xl px-4 py-3 min-h-[48px] transition-colors"
              >
                <span className="text-sm font-medium text-foreground">{c.name} <span className="text-muted-foreground font-normal">· {c.relationship}</span></span>
                <Send className="w-4 h-4 text-primary" />
              </button>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={handleNativeShare}
            className="flex-1 flex items-center justify-center gap-2 border border-border rounded-xl py-3 min-h-[48px] font-medium text-foreground hover:bg-accent transition-colors"
          >
            <Send className="w-4 h-4" /> Share...
          </button>
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 border border-border rounded-xl py-3 min-h-[48px] font-medium text-foreground hover:bg-accent transition-colors"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        {contacts.length === 0 && (
          <p className="text-xs text-muted-foreground text-center mt-4">
            Add emergency contacts in your Emergency Profile to send directly by text.
          </p>
        )}
      </div>
    </div>
  );
}
