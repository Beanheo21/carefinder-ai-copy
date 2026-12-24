import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import {
  MessageSquareText, AlertTriangle, MapPin, Ban, Users, ChevronRight, Phone,
} from 'lucide-react';
import MobileHeader from '@/components/MobileHeader';

const DEFAULT_BODY = 'EMERGENCY: [describe what is happening]. My location: [address or nearby landmark].';

const WHEN_TO_USE = [
  { icon: Users, text: "You're Deaf, hard of hearing, or have a speech disability." },
  { icon: Ban, text: "It isn't safe to speak out loud — a home intruder, an abusive partner nearby, or a hostage-type situation." },
  { icon: AlertTriangle, text: 'A medical emergency has left you unable to speak clearly.' },
];

const HOW_TO = [
  'Text the digits 911 like a normal phone number — no dashes or spaces.',
  'Put your location FIRST — texts don’t always carry precise GPS data the way calls do.',
  'State the emergency in plain English, no abbreviations or slang.',
  'Don’t send photos or videos — most 911 centers can’t receive them yet.',
  'Stay ready to reply — the dispatcher will text back with questions.',
];

export default function TextTo911() {
  return (
    <>
      <MobileHeader title="Text-to-911" />
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-5 py-8">

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-5">
              <MessageSquareText className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2 tracking-tight">Text-to-911</h1>
            <p className="text-muted-foreground">
              For when calling isn't possible or isn't safe.
            </p>
          </div>

          {/* Availability warning — this is the single most important caveat */}
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-900 dark:text-amber-300 mb-1">
                Text-to-911 is not available everywhere yet.
              </p>
              <p className="text-sm text-amber-800 dark:text-amber-400">
                If you can safely speak, calling 911 is always faster and more reliable. If you text and don't get
                a reply within a few seconds, try calling if it's safe to do so.
              </p>
            </div>
          </div>

          {/* Primary text action */}
          <a
            href={`sms:911?body=${encodeURIComponent(DEFAULT_BODY)}`}
            className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 text-white rounded-2xl py-4 mb-8 text-lg font-bold shadow-xl active:scale-[.97] transition-all"
            aria-label="Open a text message to 911"
          >
            <MessageSquareText className="w-5 h-5" />
            Text 911 Now
          </a>

          {/* When to use it */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-3">When to text instead of call</h2>
            <div className="space-y-3">
              {WHEN_TO_USE.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-3 bg-card border border-border rounded-2xl p-4">
                    <Icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* How to text */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" /> How to text 911
            </h2>
            <ol className="space-y-3">
              {HOW_TO.map((text, i) => (
                <li key={i} className="flex items-start gap-3 bg-card border border-border rounded-2xl p-4">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Cross-link back to calling */}
          <Link
            to={createPageUrl('CallGuide')}
            className="flex items-center justify-between bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground">Can you safely call instead?</h3>
                <p className="text-sm text-muted-foreground">Calling is faster and works everywhere.</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          </Link>

          <p className="mt-8 text-center text-xs text-muted-foreground leading-relaxed px-4">
            This guide helps you send the text yourself. Never send a test text to 911 — only text during
            a real emergency.
          </p>
        </div>
      </div>
    </>
  );
}
