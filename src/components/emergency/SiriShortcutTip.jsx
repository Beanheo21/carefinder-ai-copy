import { useState } from 'react';
import { Mic, ChevronDown, ChevronUp, Copy, CheckCircle2 } from 'lucide-react';

export default function SiriShortcutTip() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const sosUrl = `${window.location.origin}/Emergency?sos=1`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sosUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch { /* clipboard unavailable — nothing more we can do */ }
  };

  return (
    <div className="mt-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        className="w-full flex items-center gap-2 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        <Mic className="w-4 h-4 text-purple-500 flex-shrink-0" />
        <span className="flex-1 text-left">Trigger SOS with "Hey Siri"</span>
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {open && (
        <div className="px-4 pb-4 text-sm text-gray-600 dark:text-gray-400 space-y-2">
          <p>On iPhone, you can make Siri open this SOS screen for you:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Open the <strong>Shortcuts</strong> app → tap <strong>+</strong> to create a new shortcut</li>
            <li>Add the <strong>Open URLs</strong> action and paste the link below</li>
            <li>Tap the shortcut's settings (⋯) → <strong>Add to Siri</strong> → record a phrase like "Send SOS"</li>
          </ol>
          <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 mt-2">
            <code className="flex-1 text-xs text-gray-700 dark:text-gray-300 truncate">{sosUrl}</code>
            <button onClick={handleCopy} aria-label="Copy SOS link" className="flex-shrink-0 text-primary">
              {copied ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
