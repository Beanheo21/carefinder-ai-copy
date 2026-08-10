import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import {
  Phone, MapPin, MessageSquare, MessageSquareText, Ear, Volume2, HeartPulse,
  ShieldAlert, ChevronRight, CheckCircle2
} from 'lucide-react';
import MobileHeader from '@/components/MobileHeader';
import { useLanguage } from '@/lib/LanguageContext';

const STEP_ICONS = [MapPin, MessageSquare, Ear, Volume2, HeartPulse, CheckCircle2];
const STEP_KEYS = ['callGuide_step1', 'callGuide_step2', 'callGuide_step3', 'callGuide_step4', 'callGuide_step5', 'callGuide_step6'];

export default function CallGuide() {
  const { t } = useLanguage();
  const steps = STEP_KEYS.map((key, i) => ({
    icon: STEP_ICONS[i],
    title: t(`${key}_title`),
    body: t(`${key}_body`),
  }));

  return (
    <>
      <MobileHeader title="How to Call 911" />
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-5 py-8">

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-5">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2 tracking-tight">{t('callGuide_title')}</h1>
            <p className="text-muted-foreground">
              {t('callGuide_subtitle')}
            </p>
          </div>

          {/* Primary call action */}
          <a
            href="tel:911"
            className="flex items-center justify-center gap-3 w-full bg-red-600 hover:bg-red-700 text-white rounded-2xl py-4 mb-8 text-lg font-bold shadow-xl active:scale-[.97] transition-all pulse-glow-red"
            aria-label="Call 911 now"
          >
            <Phone className="w-5 h-5" />
            {t('callGuide_callNow')}
          </a>

          {/* Steps */}
          <ol className="space-y-3">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li
                  key={i}
                  className="bg-card border border-border rounded-2xl p-5 flex gap-4"
                >
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="mt-2 text-xs font-semibold text-muted-foreground">{i + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* When to call */}
          <div className="mt-8 bg-secondary rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">{t('callGuide_whenToCall')}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('callGuide_whenToCallBody')}
            </p>
          </div>

          {/* Cross-link to find care */}
          <Link
            to={createPageUrl('FindCare')}
            className="mt-4 flex items-center justify-between bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-colors"
          >
            <div>
              <h3 className="font-semibold text-foreground">Not an emergency?</h3>
              <p className="text-sm text-muted-foreground">Find the nearest urgent care or clinic instead.</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          </Link>

          {/* Cross-link to text-to-911 */}
          <Link
            to={createPageUrl('TextTo911')}
            className="mt-3 flex items-center justify-between bg-card border border-border rounded-2xl p-5 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <MessageSquareText className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground">Can't talk right now?</h3>
                <p className="text-sm text-muted-foreground">Learn how to text 911 instead.</p>
              </div>
            </div>
          </Link>

          {/* Disclaimer */}
          <p className="mt-8 text-center text-xs text-muted-foreground leading-relaxed px-4">
            This guide helps you place the call yourself. Novitae does not contact
            or dispatch emergency services on your behalf. In an emergency, dial 911 directly.
          </p>
        </div>
      </div>
    </>
  );
}
