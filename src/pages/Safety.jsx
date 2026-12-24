import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { 
  Shield, AlertTriangle, Phone, FileText, 
  XCircle, CheckCircle
} from 'lucide-react';
import MobileHeader from '@/components/MobileHeader';

export default function Safety() {
  return (
    <>
      <MobileHeader title="Safety & Disclaimer" />
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-2xl mb-6">
            <Shield className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Safety & Disclaimer</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Important information about how to use this app safely
          </p>
        </div>

        {/* Emergency Banner */}
        <div className="bg-red-600 text-white rounded-2xl p-6 mb-10">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="p-4 bg-white/20 rounded-xl">
              <Phone className="w-8 h-8" />
            </div>
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold mb-2">For Life-Threatening Emergencies</h2>
              <p className="text-red-100">
                If you or someone else is in immediate danger, experiencing difficulty breathing, 
                chest pain, severe bleeding, or loss of consciousness:
              </p>
            </div>
            <a href="tel:911">
              <Button size="lg" className="bg-white text-red-600 hover:bg-red-50 font-bold text-lg px-8 shadow-xl pulse-glow-red">
                Call 911
              </Button>
            </a>
          </div>
        </div>

        {/* Main Disclaimer */}
        <section className="bg-white rounded-2xl border border-border p-8 mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-amber-100 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Important Disclaimer</h2>
              <p className="text-muted-foreground">Please read this carefully before using the app</p>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <div className="bg-amber-50 rounded-xl p-6 mb-6">
              <p className="text-lg text-amber-900 font-medium mb-0">
                <strong>This app does not provide medical advice.</strong> The information provided is for 
                general informational purposes only and should not be considered as a substitute for 
                professional medical advice, diagnosis, or treatment.
              </p>
            </div>

            <h3 className="text-lg font-semibold text-foreground mt-8 mb-4">Key Points:</h3>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Not a replacement for emergency services:</strong> This app cannot and does not 
                  replace calling 911 or visiting an emergency room for urgent situations.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Not medical advice:</strong> The guidance provided here is basic first-aid 
                  information and general recommendations only.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>No guarantees:</strong> We cannot guarantee the accuracy, availability, 
                  or wait times of any healthcare facility listed.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Always consult professionals:</strong> For any health concerns, always 
                  consult with a qualified healthcare provider.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* When to Call 911 */}
        <section className="bg-white rounded-2xl border border-red-200 p-8 mb-8">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Phone className="w-6 h-6 text-red-500" />
            When to Call 911
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              'Difficulty breathing or shortness of breath',
              'Chest pain or pressure',
              'Severe bleeding that won\'t stop',
              'Loss of consciousness or fainting',
              'Severe allergic reactions',
              'Signs of stroke (face drooping, arm weakness, speech difficulty)',
              'Seizures',
              'Severe burns',
              'Suicidal thoughts or actions',
              'Overdose or poisoning'
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Data Limitations */}
        <section className="bg-white rounded-2xl border border-border p-8 mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-primary/10 rounded-xl">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground mb-2">Data Limitations</h2>
              <p className="text-muted-foreground">Understanding our information sources</p>
            </div>
          </div>

          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-blue-500 mt-1">•</span>
              Healthcare facility information is researched and verified by students
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 mt-1">•</span>
              Data may not be updated in real-time — always call ahead to confirm
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 mt-1">•</span>
              Wait times and availability are estimates only
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 mt-1">•</span>
              We do our best to keep information accurate, but cannot guarantee completeness
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-500 mt-1">•</span>
              If you find incorrect information, please let us know through our feedback form
            </li>
          </ul>
        </section>

        {/* Acceptance */}
        <section className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-foreground mb-4">By Using This App</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            You acknowledge that you have read and understood this disclaimer. You agree that 
            this app provides general information only and is not a substitute for professional 
            medical advice, diagnosis, or treatment.
          </p>
          <Link to={createPageUrl('Home')}>
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0">
              I Understand — Continue to App
            </Button>
          </Link>
        </section>
      </div>
      </div>
    </>
  );
}