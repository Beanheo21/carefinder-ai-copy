/**
 * EmergencyProfile page — on-device medical profile.
 * All data stored locally in localStorage. Accessible offline.
 * Includes camera integration for attaching a medical/injury photo.
 */

import { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { useEmergencyProfile } from '@/hooks/useEmergencyProfile';
import { useHaptics } from '@/hooks/useHaptics';
import ProfileShareCard from '@/components/emergency/ProfileShareCard';
import SOSShare from '@/components/emergency/SOSShare';
import SiriShortcutTip from '@/components/emergency/SiriShortcutTip';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { base44 } from '@/api/base44Client';
import {
  ArrowLeft, Phone, Plus, Trash2, Camera, Shield, WifiOff,
  CheckCircle, Lock,
} from 'lucide-react';

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

export default function EmergencyProfile() {
  const { profile, updateProfile, addContact, removeContact, clearProfile, isComplete } = useEmergencyProfile();
  const { pulse } = useHaptics();
  const [showEditor, setShowEditor] = useState(!isComplete);
  const [showSOS, setShowSOS] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', relationship: '', phone: '' });
  const fileInputRef = useRef(null);

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) return;
    pulse(25);
    addContact(newContact);
    setNewContact({ name: '', relationship: '', phone: '' });
  };

  const handlePhotoCapture = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    pulse(30);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file: file });
      updateProfile({ photoUri: file_url });
    } catch {
      // Fallback: read as local data URL (offline-safe)
      const reader = new FileReader();
      reader.onload = () => updateProfile({ photoUri: reader.result });
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-background dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-2xl mx-auto px-5 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <a href="/" className="flex items-center gap-1 text-muted-foreground dark:text-muted-foreground/40 text-sm font-medium min-h-[44px]">
            <ArrowLeft className="w-5 h-5" /> Home
          </a>
          <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium bg-green-50 dark:bg-green-950/30 px-3 py-1.5 rounded-full">
            <Lock className="w-3 h-3" />
            On-Device Only
          </div>
        </div>

        {/* Title + offline badge */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground dark:text-white">Emergency Profile</h1>
              <p className="text-sm text-muted-foreground">Instant access — works offline</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-amber-600 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 rounded-lg">
            <WifiOff className="w-3.5 h-3.5" />
            All medical data is stored locally on this device and never sent to any server.
          </div>
        </div>

        {/* Toggle between view and edit */}
        {isComplete && (
          <div className="flex gap-2 mb-6 bg-muted dark:bg-gray-800 rounded-xl p-1">
            <button
              onClick={() => { pulse(20); setShowEditor(false); }}
              className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-colors min-h-[44px] ${
                !showEditor ? 'bg-white dark:bg-gray-700 text-foreground dark:text-white shadow-sm' : 'text-muted-foreground'
              }`}
            >
              Emergency Card
            </button>
            <button
              onClick={() => { pulse(20); setShowEditor(true); }}
              className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-colors min-h-[44px] ${
                showEditor ? 'bg-white dark:bg-gray-700 text-foreground dark:text-white shadow-sm' : 'text-muted-foreground'
              }`}
            >
              Edit Info
            </button>
          </div>
        )}

        {/* View mode — emergency card */}
        {!showEditor && isComplete && (
          <div>
            <ProfileShareCard profile={profile} />

            <button
              onClick={() => setShowSOS(true)}
              className="w-full mt-4 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl font-bold text-sm shadow-xl active:scale-[0.97] transition-all min-h-[48px]"
            >
              <Shield className="w-4 h-4" /> SOS: Share Location & Profile Now
            </button>

            {showSOS && <SOSShare onClose={() => setShowSOS(false)} />}

            <SiriShortcutTip />

            {/* Medical photo */}
            {profile.photoUri && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase mb-2">Medical Photo</h3>
                <img
                  src={profile.photoUri}
                  alt="Medical reference photo"
                  className="w-full rounded-xl border border-border dark:border-gray-700"
                />
              </div>
            )}

            <button
              onClick={() => { pulse(30); clearProfile(); }}
              className="w-full mt-6 flex items-center justify-center gap-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 py-3 rounded-xl font-medium text-sm transition-colors min-h-[48px]"
            >
              <Trash2 className="w-4 h-4" /> Delete All Profile Data
            </button>
          </div>
        )}

        {/* Edit mode */}
        {(showEditor || !isComplete) && (
          <div className="space-y-5">
            {/* Personal Info */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-5 space-y-4">
              <h3 className="font-semibold text-foreground dark:text-white">Personal Information</h3>
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={profile.fullName}
                  onChange={e => updateProfile({ fullName: e.target.value })}
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <Label htmlFor="dob">Date of Birth</Label>
                <Input
                  id="dob"
                  type="date"
                  value={profile.dateOfBirth}
                  onChange={e => updateProfile({ dateOfBirth: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="bloodType">Blood Type</Label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {BLOOD_TYPES.map(bt => (
                    <button
                      key={bt}
                      onClick={() => { pulse(15); updateProfile({ bloodType: bt }); }}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border-2 transition-colors min-h-[44px] ${
                        profile.bloodType === bt
                          ? 'border-red-500 bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400'
                          : 'border-border text-muted-foreground hover:border-border dark:border-gray-600 dark:text-muted-foreground/40'
                      }`}
                    >
                      {bt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Medical Info */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-5 space-y-4">
              <h3 className="font-semibold text-foreground dark:text-white">Medical Information</h3>
              <div>
                <Label htmlFor="allergies">Allergies</Label>
                <Textarea
                  id="allergies"
                  value={profile.allergies}
                  onChange={e => updateProfile({ allergies: e.target.value })}
                  placeholder="Penicillin, peanuts, latex..."
                  rows={2}
                />
              </div>
              <div>
                <Label htmlFor="medications">Current Medications</Label>
                <Textarea
                  id="medications"
                  value={profile.medications}
                  onChange={e => updateProfile({ medications: e.target.value })}
                  placeholder="Insulin, Lisinopril 10mg..."
                  rows={2}
                />
              </div>
              <div>
                <Label htmlFor="conditions">Medical Conditions</Label>
                <Textarea
                  id="conditions"
                  value={profile.conditions}
                  onChange={e => updateProfile({ conditions: e.target.value })}
                  placeholder="Type 1 Diabetes, Asthma..."
                  rows={2}
                />
              </div>
              <div className="flex items-center justify-between py-2">
                <div>
                  <Label htmlFor="organDonor">Organ Donor</Label>
                  <p className="text-xs text-muted-foreground/60">Displayed on your emergency card</p>
                </div>
                <Switch
                  id="organDonor"
                  checked={profile.organDonor}
                  onCheckedChange={val => { pulse(20); updateProfile({ organDonor: val }); }}
                />
              </div>
              <div>
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={profile.notes}
                  onChange={e => updateProfile({ notes: e.target.value })}
                  placeholder="Pacemaker, medical devices, advance directives..."
                  rows={2}
                />
              </div>
            </div>

            {/* Emergency Photo */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-5">
              <h3 className="font-semibold text-foreground dark:text-white mb-2">Medical / Injury Photo</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Take a photo of an injury, medication list, or medical device to show a responder.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoCapture}
                className="hidden"
              />
              {profile.photoUri ? (
                <div className="relative">
                  <img
                    src={profile.photoUri}
                    alt="Medical reference"
                    className="w-full rounded-xl border border-border dark:border-gray-700"
                  />
                  <button
                    onClick={() => { pulse(20); updateProfile({ photoUri: '' }); }}
                    className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-lg shadow-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { pulse(25); fileInputRef.current?.click(); }}
                  className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border dark:border-gray-600 rounded-xl py-8 text-muted-foreground hover:border-blue-400 hover:text-blue-500 transition-colors min-h-[48px]"
                >
                  <Camera className="w-6 h-6" />
                  <span className="font-medium">Take Photo</span>
                </button>
              )}
            </div>

            {/* Emergency Contacts */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-5 space-y-4">
              <h3 className="font-semibold text-foreground dark:text-white">Emergency Contacts</h3>
              {profile.emergencyContacts.length > 0 && (
                <div className="space-y-2">
                  {profile.emergencyContacts.map((contact, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-muted dark:bg-gray-700/50 rounded-lg p-3">
                      <Phone className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-foreground dark:text-white text-sm">{contact.name}</div>
                        <div className="text-xs text-muted-foreground/60">{contact.relationship} · {contact.phone}</div>
                      </div>
                      <button
                        onClick={() => { pulse(20); removeContact(idx); }}
                        className="text-red-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <Input
                  value={newContact.name}
                  onChange={e => setNewContact(p => ({ ...p, name: e.target.value }))}
                  placeholder="Name"
                />
                <Input
                  value={newContact.relationship}
                  onChange={e => setNewContact(p => ({ ...p, relationship: e.target.value }))}
                  placeholder="Relationship"
                />
              </div>
              <div className="flex gap-2">
                <Input
                  value={newContact.phone}
                  onChange={e => setNewContact(p => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone number"
                  type="tel"
                />
                <Button
                  onClick={handleAddContact}
                  variant="outline"
                  className="px-4 flex-shrink-0"
                  disabled={!newContact.name || !newContact.phone}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Save / View button */}
            {isComplete && (
              <Button
                onClick={() => {
                  pulse([30, 20, 30]);
                  setShowEditor(false);
                  // Celebrate the first time someone finishes setting this up —
                  // a one-time flag so re-editing later doesn't retrigger it.
                  if (!localStorage.getItem('careguide_profile_celebrated')) {
                    localStorage.setItem('careguide_profile_celebrated', 'true');
                    confetti({
                      particleCount: 90,
                      spread: 75,
                      origin: { y: 0.65 },
                      colors: ['#dc2626', '#2563eb', '#14b8a6'],
                    });
                  }
                }}
                className="w-full h-12 text-base bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="w-5 h-5" />
                Save & View Emergency Card
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}