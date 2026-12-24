import { DollarSign, Clock, Phone, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { getCareRecommendation } from '@/data/careTypeAdvisor';

export default function CareTypeAdvisor({ needType, urgency }) {
  const [showAlternates, setShowAlternates] = useState(false);
  const { primary, alternates, note, crisisLine } = getCareRecommendation(needType, urgency);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-blue-950/30 dark:to-teal-950/20 border border-blue-100 dark:border-blue-900 rounded-2xl p-6 mb-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-blue-400 mb-2">
        Recommended level of care
      </p>
      <h3 className="text-2xl font-bold text-foreground dark:text-white mb-2">{primary.label}</h3>
      <p className="text-sm text-muted-foreground dark:text-muted-foreground/40 mb-4">{primary.description}</p>

      <div className="flex flex-wrap gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground dark:text-gray-200">
          <DollarSign className="w-4 h-4 text-green-600" /> {primary.costRange}
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-foreground dark:text-gray-200">
          <Clock className="w-4 h-4 text-primary" /> {primary.timeRange}
        </div>
      </div>

      <p className="text-sm text-muted-foreground dark:text-muted-foreground/40 bg-white/70 dark:bg-black/20 rounded-xl p-3 mb-2">
        {note}
      </p>

      {crisisLine && (
        <a
          href="tel:988"
          className="flex items-center justify-center gap-2 w-full bg-purple-700 hover:bg-purple-800 text-white rounded-xl py-3 mt-2 font-semibold transition-colors"
        >
          <Phone className="w-4 h-4" /> Call or Text 988 — Suicide & Crisis Lifeline
        </a>
      )}

      {alternates.length > 0 && (
        <div className="mt-3">
          <button
            onClick={() => setShowAlternates(v => !v)}
            className="flex items-center gap-1.5 text-sm font-medium text-primary dark:text-blue-400 hover:underline"
          >
            {showAlternates ? 'Hide' : 'See'} other options
            {showAlternates ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {showAlternates && (
            <div className="mt-3 space-y-2">
              {alternates.map(alt => (
                <div key={alt.id} className="bg-white/70 dark:bg-black/20 rounded-xl p-3">
                  <p className="font-semibold text-sm text-foreground dark:text-white">{alt.label}</p>
                  <p className="text-xs text-muted-foreground dark:text-muted-foreground/60 mb-1">{alt.description}</p>
                  <div className="flex gap-3 text-xs text-muted-foreground dark:text-muted-foreground/40">
                    <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{alt.costRange}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{alt.timeRange}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-muted-foreground dark:text-muted-foreground/60 mt-3 flex items-start gap-1.5">
        <MessageCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
        Cost and wait estimates are rough national ballparks, not a quote — actual cost depends on your insurance and location.
      </p>
    </div>
  );
}
