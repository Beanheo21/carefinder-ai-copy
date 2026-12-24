import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Shield, AlertTriangle, Phone, CheckCircle, XCircle } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';

export default function TermsAgreement({ onAccept }) {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleScroll = (e) => {
    const element = e.target;
    const bottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 50;
    if (bottom && !hasScrolled) {
      setHasScrolled(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-amber-50 to-white dark:from-gray-950 dark:to-gray-900 z-50 overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto overscroll-none" onScroll={handleScroll}>
        <div className="max-w-3xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 dark:bg-amber-900 rounded-2xl mb-6">
              <Shield className="w-8 h-8 text-amber-600 dark:text-amber-400" />
            </div>
            <h1 className="text-3xl font-bold text-foreground dark:text-white mb-3">Safety & Terms of Use</h1>
            <p className="text-lg text-muted-foreground dark:text-muted-foreground/60">
              Please read and accept before continuing
            </p>
          </div>

          {/* Emergency Banner */}
          <div className="bg-red-600 dark:bg-red-700 text-white rounded-2xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/20 rounded-xl flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-2">For Life-Threatening Emergencies</h2>
                <p className="text-red-100 mb-4">
                  If you or someone else is in immediate danger, experiencing difficulty breathing, 
                  chest pain, severe bleeding, or loss of consciousness:
                </p>
                <a href="tel:911">
                  <Button size="lg" className="bg-white text-red-600 hover:bg-red-50 font-bold select-none shadow-xl pulse-glow-red">
                    Call 911 Now
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Main Disclaimer */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-6 mb-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-amber-100 dark:bg-amber-900 rounded-xl">
                <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground dark:text-white mb-2">Important Disclaimer</h2>
                <p className="text-muted-foreground dark:text-muted-foreground/60">Please read this carefully</p>
              </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-5 mb-6">
              <p className="text-base text-amber-900 dark:text-amber-200 font-medium">
                <strong>This app does not provide medical advice.</strong> The information provided is for 
                general informational purposes only and should not be considered as a substitute for 
                professional medical advice, diagnosis, or treatment.
              </p>
            </div>

            <h3 className="text-base font-semibold text-foreground dark:text-white mb-4">Key Points:</h3>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground dark:text-muted-foreground/40">
                  <strong>Not a replacement for emergency services:</strong> This app cannot and does not 
                  replace calling 911 or visiting an emergency room for urgent situations.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground dark:text-muted-foreground/40">
                  <strong>Not medical advice:</strong> The guidance provided here is basic first-aid 
                  information and general recommendations only.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground dark:text-muted-foreground/40">
                  <strong>No guarantees:</strong> We cannot guarantee the accuracy, availability, 
                  or wait times of any healthcare facility listed.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground dark:text-muted-foreground/40">
                  <strong>Always consult professionals:</strong> For any health concerns, always 
                  consult with a qualified healthcare provider.
                </span>
              </li>
            </ul>
          </section>

          {/* Data Limitations */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl border border-border dark:border-gray-700 p-6 mb-8">
            <h2 className="text-lg font-bold text-foreground dark:text-white mb-4">Data Limitations</h2>
            <ul className="space-y-2 text-sm text-muted-foreground dark:text-muted-foreground/40">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 dark:text-blue-400 mt-1">•</span>
                Healthcare facility information is researched and verified by students
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 dark:text-blue-400 mt-1">•</span>
                Data may not be updated in real-time — always call ahead to confirm
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 dark:text-blue-400 mt-1">•</span>
                Wait times and availability are estimates only
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 dark:text-blue-400 mt-1">•</span>
                We cannot guarantee completeness or accuracy of information
              </li>
            </ul>
          </section>
        </div>
      </div>

      {/* Fixed Bottom Acceptance */}
      <div 
        className="bg-white dark:bg-gray-800 border-t border-border dark:border-gray-700 px-6 py-4 select-none"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 1rem)' }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Checkbox 
              id="terms" 
              checked={agreed} 
              onCheckedChange={setAgreed}
              disabled={!hasScrolled}
            />
            <label 
              htmlFor="terms" 
              className={`text-sm cursor-pointer ${
                hasScrolled 
                  ? 'text-foreground dark:text-white' 
                  : 'text-muted-foreground/60 dark:text-muted-foreground'
              }`}
            >
              I have read and understand this disclaimer. I agree that this app provides general information 
              only and is not a substitute for professional medical advice, diagnosis, or treatment.
            </label>
          </div>
          
          {!hasScrolled && (
            <p className="text-xs text-amber-600 dark:text-amber-400 mb-3">
              Please scroll to the bottom to continue
            </p>
          )}
          
          <Button
            onClick={onAccept}
            disabled={!agreed || !hasScrolled}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 dark:bg-primary/100 dark:hover:bg-primary font-semibold h-12"
          >
            I Understand — Continue to App
          </Button>
        </div>
      </div>
    </div>
  );
}