import { useState, useEffect } from 'react';
import MobileHeader from '@/components/MobileHeader';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { ShieldCheck, Upload, Trash2, Loader2, Lock, Plus } from 'lucide-react';

const STORAGE_KEY = 'careguide_insurance_cards';

function getCards() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}

export default function InsuranceVault() {
  const [cards, setCards] = useState(() => getCards());
  const [uploading, setUploading] = useState(false);
  const [label, setLabel] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      const newCard = { id: Date.now(), label: label.trim() || 'Insurance Card', url: file_url };
      const next = [...cards, newCard];
      setCards(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setLabel('');
    } catch {
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const removeCard = (id) => {
    const next = cards.filter(c => c.id !== id);
    setCards(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <MobileHeader title="Insurance Vault" />
      <div className="max-w-2xl mx-auto px-5 py-6 space-y-5">

        {/* Privacy notice */}
        <div className="flex items-start gap-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4">
          <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800 dark:text-blue-300">
            Your insurance cards are stored securely and only accessible on this device. They're never shared.
          </p>
        </div>

        {/* Upload section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 space-y-3">
          <h2 className="font-semibold text-gray-900 dark:text-white">Add Insurance Card</h2>
          <input
            type="text"
            value={label}
            onChange={e => setLabel(e.target.value)}
            placeholder="Label (e.g. Blue Cross, Medicare)"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <label className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium text-sm cursor-pointer transition-colors ${uploading ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
            {uploading ? <><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</> : <><Plus className="w-4 h-4" /> Take Photo / Upload Card</>}
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} disabled={uploading} />
          </label>
        </div>

        {/* Cards list */}
        {cards.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ShieldCheck className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs">
              Store photos of your insurance cards here so you always have them when you need them.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wide px-1">Your Cards</h2>
            {cards.map(card => (
              <div key={card.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
                <img src={card.url} alt={card.label} className="w-full h-48 object-cover" />
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-medium text-gray-900 dark:text-white">{card.label}</span>
                  <button onClick={() => removeCard(card.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors" aria-label="Remove card">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}