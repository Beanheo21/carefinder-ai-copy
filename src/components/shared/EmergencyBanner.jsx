import { Phone, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function EmergencyBanner() {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl p-6 shadow-lg shadow-red-200">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="p-3 bg-white/20 rounded-xl">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-lg font-bold mb-1">Is this a life-threatening emergency?</h3>
          <p className="text-red-100 text-sm">
            Difficulty breathing, chest pain, severe bleeding, or loss of consciousness
          </p>
        </div>
        <a href="tel:911" aria-label="Call 911 emergency services" className="w-full sm:w-auto">
          <Button 
            size="lg"
            className="w-full sm:w-auto min-h-[44px] bg-white text-red-600 hover:bg-red-50 font-bold shadow-lg gap-2"
          >
            <Phone className="w-5 h-5" />
            Call 911
          </Button>
        </a>
      </div>
    </div>
  );
}