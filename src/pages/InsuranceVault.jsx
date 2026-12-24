import { useState } from 'react';
import MobileHeader from '@/components/MobileHeader';
import { base44 } from '@/api/base44Client';
import { ShieldCheck, Trash2, Loader2, Lock, Plus, ScanLine } from 'lucide-react';

const STORAGE_KEY = 'careguide_insurance_cards';

function getCards() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}

// Best-effort OCR of the uploaded card photo so members don't have to
// retype their ID/group number by hand. Failure here just means the
// card is saved with the manually-typed label instead — never blocks upload.
async function extractCardDetails(file_url) {
  try {
    const schema = {
      type: 'object',
      properties: {
        'Insurance Company': { type: 'string' },
        'Member ID': { type: 'string' },
        'Group Number': { type: 'string' },
        'Plan Type': { type: 'string' },
      },
    };
    const result = await base44.integrations.Core.ExtractDataFromUploadedFile({ file_url, json_schema: schema });
    if (result.status === 'error' || !result.output) return {};
    const output = result.output;
    return {
      company: output['Insurance Company'] || '',
      memberId: output['Member ID'] || '',
      groupNumber: output['Group Number'] || '',
      planType: output['Plan Type'] || '',
    };
  } catch {
    return {};
  }
}

export default function InsuranceVault() {
  const [cards, setCards] = useState(() => getCards());
  const [uploading, setUploading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [label, setLabel] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setUploading(false);
      setScanning(true);
      const extracted = await extractCardDetails(file_url);
      setScanning(false);

      const newCard = {
        id: Date.now(),
        label: label.trim() || extracted.company || 'Insurance Card',
        url: file_url,
        memberId: extracted.memberId || '',
        groupNumber: extracted.groupNumber || '',
        planType: extracted.planType || '',
      };
      const next = [...cards, newCard];
      setCards(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setLabel('');
    } catch {
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setScanning(false);
    }
  };

  const removeCard = (id) => {
    const next = cards.filter(c => c.id !== id);
    setCards(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  return (
    <div className="min-h-screen bg-muted dark:bg-gray-950">
      <MobileHeader title="Insurance Vault" />
      <div className="max-w-2xl mx-auto px-5 py-6 space-y-5">

        {/* Privacy notice */}
        <div className="flex items-start gap-3 bg-primary/10 dark:bg-blue-900/20 rounded-2xl p-4">
          <Lock className="w-5 h-5 text-primary dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800 dark:text-blue-300">
            Your insurance cards are stored securely and only accessible on this device. They're never shared.
          </p>
        </div>

        {/* Upload section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-5 space-y-3">
          <h2 className="font-semibold text-foreground dark:text-white">Add Insurance Card</h2>
          <input
            type="text"
            value={label}
            onChange={e => setLabel(e.target.value)}
            placeholder="Label (e.g. Blue Cross, Medicare)"
            className="w-full px-4 py-3 rounded-xl border border-border dark:border-gray-600 bg-muted dark:bg-gray-700 text-foreground dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <label className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium text-sm cursor-pointer transition-colors ${(uploading || scanning) ? 'bg-muted text-muted-foreground/60' : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 text-white'}`}>
            {uploading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</>
            ) : scanning ? (
              <><ScanLine className="w-4 h-4 animate-pulse" /> Reading card details...</>
            ) : (
              <><Plus className="w-4 h-4" /> Take Photo / Upload Card</>
            )}
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} disabled={uploading || scanning} />
          </label>
          <p className="text-xs text-muted-foreground/60 dark:text-muted-foreground text-center">
            We'll automatically try to read your member ID and group number from the photo.
          </p>
        </div>

        {/* Cards list */}
        {cards.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ShieldCheck className="w-16 h-16 text-muted-foreground/40 dark:text-muted-foreground mb-4" />
            <p className="text-muted-foreground dark:text-muted-foreground/60 text-sm max-w-xs">
              Store photos of your insurance cards here so you always have them when you need them.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="font-semibold text-muted-foreground dark:text-muted-foreground/40 text-sm uppercase tracking-wide px-1">Your Cards</h2>
            {cards.map(card => (
              <div key={card.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 overflow-hidden shadow-sm">
                <img src={card.url} alt={card.label} className="w-full h-48 object-cover" />
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-medium text-foreground dark:text-white">{card.label}</span>
                  <button onClick={() => removeCard(card.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors" aria-label="Remove card">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                {(card.memberId || card.groupNumber || card.planType) && (
                  <div className="px-4 pb-4 flex flex-wrap gap-2">
                    {card.memberId && (
                      <span className="text-xs font-medium bg-primary/10 dark:bg-blue-900/30 text-primary dark:text-blue-300 px-2.5 py-1 rounded-full">
                        Member ID: {card.memberId}
                      </span>
                    )}
                    {card.groupNumber && (
                      <span className="text-xs font-medium bg-primary/10 dark:bg-blue-900/30 text-primary dark:text-blue-300 px-2.5 py-1 rounded-full">
                        Group: {card.groupNumber}
                      </span>
                    )}
                    {card.planType && (
                      <span className="text-xs font-medium bg-primary/10 dark:bg-blue-900/30 text-primary dark:text-blue-300 px-2.5 py-1 rounded-full">
                        {card.planType}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}