import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle, Phone, Droplets, Flame, 
  Brain, Bone, Heart, Eye, XCircle, 
  CheckCircle, ArrowLeft, Loader2
} from 'lucide-react';
import EmergencyBanner from '@/components/shared/EmergencyBanner';
import DisclaimerBanner from '@/components/shared/DisclaimerBanner';
import HospitalCard from '@/components/shared/HospitalCard';

const INJURY_TYPES = [
  { 
    id: 'bleeding', 
    label: 'Bleeding', 
    icon: Droplets,
    color: 'red',
    call911: 'Severe or uncontrollable bleeding',
    doThis: [
      'Apply firm, direct pressure with clean cloth',
      'Keep the injured area elevated above heart level if possible',
      'Do not remove the cloth - add more layers if needed',
      'Stay calm and keep the person still'
    ],
    dontDo: [
      'Do NOT remove objects embedded in the wound',
      'Do NOT apply a tourniquet unless trained',
      'Do NOT use hydrogen peroxide on deep wounds'
    ]
  },
  { 
    id: 'burn', 
    label: 'Burn', 
    icon: Flame,
    color: 'orange',
    call911: 'Burns covering large areas, on face/hands/feet, or if person is unresponsive',
    doThis: [
      'Cool the burn under cool (not cold) running water for 10-20 minutes',
      'Remove jewelry or tight items near the burn',
      'Cover loosely with a clean, non-stick bandage',
      'Take over-the-counter pain reliever if needed'
    ],
    dontDo: [
      'Do NOT apply ice directly to the burn',
      'Do NOT use butter, oil, or toothpaste',
      'Do NOT break blisters',
      'Do NOT remove clothing stuck to the burn'
    ]
  },
  { 
    id: 'head_injury', 
    label: 'Head Injury', 
    icon: Brain,
    color: 'purple',
    call911: 'Loss of consciousness, confusion, vomiting, clear fluid from ears/nose, or seizures',
    doThis: [
      'Keep the person still and lying down',
      'Apply gentle pressure to stop bleeding (if any)',
      'Monitor for changes in consciousness',
      'Keep the person awake and talking if possible'
    ],
    dontDo: [
      'Do NOT move the person unless absolutely necessary',
      'Do NOT give food, water, or medication',
      'Do NOT let them fall asleep immediately after',
      'Do NOT apply pressure if skull appears fractured'
    ]
  },
  { 
    id: 'fracture', 
    label: 'Broken Bone', 
    icon: Bone,
    color: 'blue',
    call911: 'Bone protruding through skin, numbness, loss of pulse below injury, or severe deformity',
    doThis: [
      'Keep the injured area still - do not try to realign',
      'Apply ice wrapped in cloth to reduce swelling',
      'Immobilize the joint above and below the injury',
      'Elevate the injured limb if possible'
    ],
    dontDo: [
      'Do NOT try to straighten the bone',
      'Do NOT move the person unless necessary',
      'Do NOT apply pressure directly on the break',
      'Do NOT let the person eat or drink (surgery may be needed)'
    ]
  },
  { 
    id: 'chest_pain', 
    label: 'Chest Pain', 
    icon: Heart,
    color: 'red',
    call911: 'Any chest pain, especially with shortness of breath, arm pain, or sweating',
    doThis: [
      'Have the person sit down and rest',
      'Loosen any tight clothing',
      'If prescribed, help them take their nitroglycerin',
      'Chew an aspirin if not allergic (325mg)'
    ],
    dontDo: [
      'Do NOT leave the person alone',
      'Do NOT let them walk or exert themselves',
      'Do NOT delay calling 911',
      'Do NOT give aspirin if allergic or under 18'
    ]
  },
  { 
    id: 'eye_injury', 
    label: 'Eye Injury', 
    icon: Eye,
    color: 'teal',
    call911: 'Object embedded in eye, chemical exposure, or sudden vision loss',
    doThis: [
      'For chemicals: Flush with water for 15-20 minutes',
      'For objects: Cover both eyes loosely with clean cloth',
      'Keep the person still and lying down',
      'Do not rub or apply pressure'
    ],
    dontDo: [
      'Do NOT rub the eye',
      'Do NOT try to remove embedded objects',
      'Do NOT apply pressure to the eye',
      'Do NOT use cotton balls or fibers near the eye'
    ]
  },
  { 
    id: 'choking', 
    label: 'Choking', 
    icon: AlertTriangle,
    color: 'red',
    call911: 'Cannot cough, speak, or breathe',
    doThis: [
      'Encourage them to cough if they can',
      'Give 5 back blows between shoulder blades with heel of hand',
      'Give 5 abdominal thrusts (Heimlich maneuver)',
      'Repeat back blows and thrusts until object is expelled'
    ],
    dontDo: [
      'Do NOT perform Heimlich on pregnant women or infants',
      'Do NOT slap them on the back if they can cough or speak',
      'Do NOT try to remove object with fingers unless visible',
      'Do NOT give water to help them swallow'
    ]
  },
  { 
    id: 'poisoning', 
    label: 'Poisoning', 
    icon: XCircle,
    color: 'purple',
    call911: 'Unconscious, having seizures, difficulty breathing, or suspected poisoning',
    doThis: [
      'Call Poison Control: 1-800-222-1222',
      'Have the substance container with you when calling',
      'Follow Poison Control instructions exactly',
      'Keep the person calm and still'
    ],
    dontDo: [
      'Do NOT make the person vomit unless instructed',
      'Do NOT give anything by mouth unless directed',
      'Do NOT try to neutralize the poison',
      'Do NOT wait for symptoms to appear before calling'
    ]
  },
  { 
    id: 'seizure', 
    label: 'Seizure', 
    icon: Brain,
    color: 'purple',
    call911: 'First-time seizure, lasts over 5 minutes, person is injured, or has difficulty breathing after',
    doThis: [
      'Clear the area of hard or sharp objects',
      'Cushion their head with something soft',
      'Turn them on their side after seizure stops',
      'Time the seizure and stay with them until fully conscious'
    ],
    dontDo: [
      'Do NOT restrain the person',
      'Do NOT put anything in their mouth',
      'Do NOT give them water or food until fully alert',
      'Do NOT leave them alone immediately after'
    ]
  },
  { 
    id: 'allergic_reaction', 
    label: 'Allergic Reaction', 
    icon: AlertTriangle,
    color: 'orange',
    call911: 'Difficulty breathing, swelling of throat/tongue, dizziness, or rapid pulse',
    doThis: [
      'Use epinephrine auto-injector (EpiPen) if available',
      'Have person lie down with legs elevated',
      'Loosen tight clothing',
      'Be prepared to perform CPR if needed'
    ],
    dontDo: [
      'Do NOT give oral medication if having trouble breathing',
      'Do NOT assume improvement means danger is over',
      'Do NOT make them sit up if dizzy or weak',
      'Do NOT delay calling 911 for severe reactions'
    ]
  },
  { 
    id: 'heatstroke', 
    label: 'Heat Stroke', 
    icon: Flame,
    color: 'red',
    call911: 'Body temperature above 103°F, confusion, unconsciousness, or hot dry skin',
    doThis: [
      'Move person to cool, shaded area immediately',
      'Remove excess clothing',
      'Cool with wet cloths or spray with cool water',
      'Fan the person while applying water'
    ],
    dontDo: [
      'Do NOT give aspirin or acetaminophen',
      'Do NOT give anything to drink if unconscious',
      'Do NOT use ice or very cold water (can cause shock)',
      'Do NOT leave them alone'
    ]
  },
  { 
    id: 'hypothermia', 
    label: 'Hypothermia', 
    icon: AlertTriangle,
    color: 'blue',
    call911: 'Shivering stops, confusion, slurred speech, or loss of coordination',
    doThis: [
      'Move to warm, dry location',
      'Remove wet clothing',
      'Warm center of body first (chest, neck, head)',
      'Give warm, non-alcoholic beverages if conscious'
    ],
    dontDo: [
      'Do NOT apply direct heat (heating pads, hot water)',
      'Do NOT rub or massage limbs',
      'Do NOT give alcohol',
      'Do NOT rewarm too quickly'
    ]
  },
  { 
    id: 'spinal_injury', 
    label: 'Spinal Injury', 
    icon: Bone,
    color: 'red',
    call911: 'Suspected neck or back injury after accident or fall',
    doThis: [
      'Keep person completely still',
      'Support head and neck in position found',
      'Call 911 immediately',
      'Monitor breathing and consciousness'
    ],
    dontDo: [
      'Do NOT move the person unless in immediate danger',
      'Do NOT remove helmet if present',
      'Do NOT try to reposition the head or neck',
      'Do NOT let them sit up or walk'
    ]
  },
  { 
    id: 'stroke', 
    label: 'Stroke', 
    icon: Brain,
    color: 'red',
    call911: 'Face drooping, arm weakness, speech difficulty, sudden confusion, or severe headache',
    doThis: [
      'Note the time symptoms started',
      'Keep person calm and lying down',
      'Loosen any tight clothing',
      'Do not give anything to eat or drink'
    ],
    dontDo: [
      'Do NOT let them drive themselves',
      'Do NOT give aspirin or medication',
      'Do NOT wait to see if symptoms go away',
      'Do NOT leave them alone'
    ]
  },
];

export default function Emergency() {
  const [selectedInjury, setSelectedInjury] = useState(null);

  const { data: hospitals = [], isLoading } = useQuery({
    queryKey: ['hospitals-emergency'],
    queryFn: () => base44.entities.Hospital.filter({ emergency_services: 'Yes' }),
  });

  const injury = INJURY_TYPES.find(i => i.id === selectedInjury);

  if (injury) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <Button
            variant="ghost"
            onClick={() => setSelectedInjury(null)}
            aria-label="Back to injury types"
            className="mb-6 gap-2 h-11 min-w-[44px]"
          >
            <ArrowLeft className="w-4 h-4" /> Back to injury types
          </Button>

          {/* One-tap 911 */}
          <a href="tel:911" className="block mt-6">
            <div className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-2xl p-5 flex items-center justify-center gap-4 shadow-lg shadow-red-200 transition-colors">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold">Call 911 Now</div>
                <div className="text-red-100 text-sm">Tap to dial emergency services</div>
              </div>
            </div>
          </a>

          <div className="mt-8 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                injury.color === 'red' ? 'bg-red-500' :
                injury.color === 'orange' ? 'bg-orange-500' :
                injury.color === 'purple' ? 'bg-purple-500' :
                injury.color === 'blue' ? 'bg-blue-500' : 'bg-teal-500'
              }`}>
                <injury.icon className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">{injury.label} Guidance</h1>
            </div>
          </div>

          {/* When to call 911 */}
          <div className="bg-red-600 text-white rounded-2xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-2">Call 911 immediately if:</h3>
                <p className="text-red-100">{injury.call911}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Do This */}
            <div className="bg-white rounded-2xl border border-green-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Do This</h3>
              </div>
              <ul className="space-y-3">
                {injury.doThis.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Don't Do */}
            <div className="bg-white rounded-2xl border border-red-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Don't Do</h3>
              </div>
              <ul className="space-y-3">
                {injury.dontDo.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nearest ER */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Nearest Emergency Rooms</h2>
            {isLoading ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
              </div>
            ) : hospitals.length === 0 ? (
              <p className="text-gray-600 text-center py-6">No emergency rooms in our database yet.</p>
            ) : (
              <div className="space-y-4">
                {hospitals.slice(0, 2).map(hospital => (
                  <HospitalCard key={hospital.id} hospital={hospital} />
                ))}
              </div>
            )}
          </div>

          <DisclaimerBanner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-2xl mb-6">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Emergency Guidance</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            What to do while waiting for help. Select your situation below.
          </p>
        </div>

        {/* One-tap 911 — main screen */}
        <a href="tel:911" className="block mt-6">
          <div className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-2xl p-5 flex items-center justify-center gap-4 shadow-lg shadow-red-200 transition-colors">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold">Call 911 Now</div>
              <div className="text-red-100 text-sm">Tap to dial emergency services</div>
            </div>
          </div>
        </a>

        <div className="mt-10 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Select type of injury or emergency:</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INJURY_TYPES.map(type => {
              const Icon = type.icon;
              const bgColors = {
                red: 'bg-red-500',
                orange: 'bg-orange-500',
                purple: 'bg-purple-500',
                blue: 'bg-blue-500',
                teal: 'bg-teal-500',
              };

              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedInjury(type.id)}
                  aria-label={`View first aid guidance for ${type.label}`}
                  className="bg-white rounded-2xl border border-gray-200 p-6 text-left active:border-gray-400 active:shadow-md transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <div className={`w-12 h-12 ${bgColors[type.color]} rounded-xl flex items-center justify-center mb-4 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{type.label}</h3>
                </button>
              );
            })}
          </div>
        </div>

        <DisclaimerBanner />
      </div>
    </div>
  );
}