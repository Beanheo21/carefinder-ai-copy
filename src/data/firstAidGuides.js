/**
 * First Aid Guide Database
 *
 * This data is bundled directly in the app bundle and cached to localStorage
 * on first load, ensuring 100% offline availability — critical for emergencies
 * in poor-signal areas.
 *
 * Each guide contains structured `steps` for the interactive GuidedFlowPlayer:
 *   - type: 'alert' | 'instruction' | 'timer' | 'metronome' | 'warning'
 *   - duration: seconds (for 'timer' steps)
 *   - bpm: beats per minute (for 'metronome' steps, e.g. CPR)
 *   - label: short label for timer/metronome UI
 */

import {
  Droplets, Flame, Brain, Bone, Heart, Eye,
  AlertTriangle, XCircle, HeartPulse, Wind, Snowflake, Activity,
} from 'lucide-react';
import { FIRST_AID_GUIDES_ES } from './firstAidGuides.es';

export const ICON_MAP = {
  Droplets, Flame, Brain, Bone, Heart, Eye,
  AlertTriangle, XCircle, HeartPulse, Wind, Snowflake, Activity,
};

export const FIRST_AID_GUIDES = [
  {
    id: 'cpr',
    label: 'CPR',
    icon: 'HeartPulse',
    color: 'red',
    call911: 'Perform CPR only if the person is unresponsive and not breathing normally. Call 911 immediately or have someone call.',
    doThis: [
      'Place the person on their back on a firm, flat surface',
      'Place the heel of one hand on the center of the chest, other hand on top',
      'Push hard and fast — at least 2 inches deep, 100–120 compressions per minute',
      'Continue until help arrives or the person shows signs of life',
    ],
    dontDo: [
      'Do NOT stop compressions for more than 10 seconds',
      'Do NOT lean on the chest between compressions — allow full recoil',
      'Do NOT bend your elbows — push straight down',
      'Do NOT perform CPR on someone breathing normally',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 First', text: 'If the person is unresponsive and not breathing normally, call 911 immediately or have someone nearby call. If alone, call 911 first.' },
      { type: 'instruction', title: 'Position the Person', text: 'Place the person on their back on a firm, flat surface. Kneel beside their chest.' },
      { type: 'instruction', title: 'Hand Placement', text: 'Place the heel of one hand on the center of the chest (lower half of the breastbone). Place your other hand on top, interlocking your fingers.' },
      { type: 'metronome', title: 'Begin Chest Compressions', text: 'Push HARD and FAST. Compress at least 2 inches deep at a rate of 100–120 compressions per minute. The metronome below will pace you with haptic pulses. Allow the chest to fully recoil between compressions.', bpm: 110, label: 'CPR Compression Metronome' },
      { type: 'instruction', title: 'Continue Until Help Arrives', text: 'Keep going. Do not stop for more than 10 seconds at a time. If an AED arrives, use it immediately and follow its voice prompts.' },
      { type: 'warning', title: 'Full Recoil', text: 'Do NOT lean on the chest between compressions. Let the chest come all the way back up before the next push.' },
    ],
  },
  {
    id: 'bleeding',
    label: 'Bleeding',
    icon: 'Droplets',
    color: 'red',
    call911: 'Severe or uncontrollable bleeding, or blood is spurting.',
    doThis: [
      'Apply firm, direct pressure with clean cloth',
      'Keep the injured area elevated above heart level if possible',
      'Do not remove the cloth — add more layers if needed',
      'Stay calm and keep the person still',
    ],
    dontDo: [
      'Do NOT remove objects embedded in the wound',
      'Do NOT apply a tourniquet unless trained',
      'Do NOT use hydrogen peroxide on deep wounds',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 if Severe', text: 'Call 911 if bleeding is severe, uncontrollable, spurting, or if the person shows signs of shock (pale, clammy, confused).' },
      { type: 'instruction', title: 'Apply Direct Pressure', text: 'Place a clean cloth or gauze over the wound and press firmly with your hands. Use your fingers or palm depending on wound size.' },
      { type: 'timer', title: 'Maintain Continuous Pressure', text: 'Keep applying firm, continuous pressure. Do not lift the cloth to check — add more layers on top if blood soaks through.', duration: 300, label: 'Pressure Timer (5 min)' },
      { type: 'instruction', title: 'Elevate the Wound', text: 'If possible and if it does not cause more pain, raise the injured area above the level of the heart to slow bleeding.' },
      { type: 'warning', title: 'Do NOT Remove Embedded Objects', text: 'If an object is embedded in the wound, do NOT pull it out. Apply pressure around it, not on it.' },
      { type: 'instruction', title: 'Keep the Person Still', text: 'Have the person lie down and stay calm. Movement increases blood flow. Monitor for signs of shock.' },
    ],
  },
  {
    id: 'burn',
    label: 'Burn',
    icon: 'Flame',
    color: 'orange',
    call911: 'Burns covering large areas, on face/hands/feet, or if person is unresponsive.',
    doThis: [
      'Cool the burn under cool (not cold) running water for 10–20 minutes',
      'Remove jewelry or tight items near the burn',
      'Cover loosely with a clean, non-stick bandage',
      'Take over-the-counter pain reliever if needed',
    ],
    dontDo: [
      'Do NOT apply ice directly to the burn',
      'Do NOT use butter, oil, or toothpaste',
      'Do NOT break blisters',
      'Do NOT remove clothing stuck to the burn',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 for Severe Burns', text: 'Call 911 for burns covering large areas, burns on the face/hands/feet/groin, chemical burns, or if the person is unresponsive.' },
      { type: 'timer', title: 'Cool Under Running Water', text: 'Hold the burn under cool (NOT cold) running water for at least 20 minutes. This reduces pain, swelling, and tissue damage. Start the timer now.', duration: 1200, label: 'Cooling Timer (20 min)' },
      { type: 'instruction', title: 'Remove Tight Items', text: 'While cooling, gently remove jewelry, rings, watches, or tight clothing near the burn before swelling begins.' },
      { type: 'instruction', title: 'Cover the Burn', text: 'After cooling, cover loosely with a clean, non-stick dressing or plastic wrap. Do not wrap tightly.' },
      { type: 'warning', title: 'Do NOT Apply Home Remedies', text: 'Do NOT apply ice, butter, oil, toothpaste, or any creams. These trap heat and worsen the injury.' },
      { type: 'warning', title: 'Do NOT Break Blisters', text: 'Leave blisters intact — they protect against infection. Do not peel away burned clothing stuck to the skin.' },
    ],
  },
  {
    id: 'head_injury',
    label: 'Head Injury',
    icon: 'Brain',
    color: 'purple',
    call911: 'Loss of consciousness, confusion, vomiting, clear fluid from ears/nose, or seizures.',
    doThis: [
      'Keep the person still and lying down',
      'Apply gentle pressure to stop bleeding (if any)',
      'Monitor for changes in consciousness',
      'Keep the person awake and talking if possible',
    ],
    dontDo: [
      'Do NOT move the person unless absolutely necessary',
      'Do NOT give food, water, or medication',
      'Do NOT let them fall asleep immediately after',
      'Do NOT apply pressure if skull appears fractured',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 for Serious Symptoms', text: 'Call 911 if there is loss of consciousness, confusion, repeated vomiting, clear fluid from ears or nose, seizures, or unequal pupil size.' },
      { type: 'instruction', title: 'Keep the Person Still', text: 'Have the person lie down and keep their head and neck still. Do not move them unless they are in immediate danger.' },
      { type: 'instruction', title: 'Monitor Consciousness', text: 'Keep checking if the person is awake and responsive. Ask simple questions and note any changes.' },
      { type: 'timer', title: 'Observation Period', text: 'Continue monitoring for at least 30 minutes. Watch for worsening symptoms: confusion, drowsiness, vomiting, or headache that gets worse.', duration: 1800, label: 'Observation Timer (30 min)' },
      { type: 'warning', title: 'Do NOT Give Food or Water', text: 'Do NOT give food, water, or medication in case surgery or imaging is needed. Do not let them sleep for the first few hours.' },
    ],
  },
  {
    id: 'fracture',
    label: 'Broken Bone',
    icon: 'Bone',
    color: 'blue',
    call911: 'Bone protruding through skin, numbness, loss of pulse below injury, or severe deformity.',
    doThis: [
      'Keep the injured area still — do not try to realign',
      'Apply ice wrapped in cloth to reduce swelling',
      'Immobilize the joint above and below the injury',
      'Elevate the injured limb if possible',
    ],
    dontDo: [
      'Do NOT try to straighten the bone',
      'Do NOT move the person unless necessary',
      'Do NOT apply pressure directly on the break',
      'Do NOT let the person eat or drink (surgery may be needed)',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 for Serious Fractures', text: 'Call 911 if bone is visible, the limb looks deformed, or there is numbness/loss of pulse below the injury.' },
      { type: 'instruction', title: 'Keep It Still', text: 'Do NOT try to straighten or realign the bone. Keep the injured area in the position you found it.' },
      { type: 'timer', title: 'Apply Ice (Wrapped)', text: 'Apply an ice pack wrapped in a cloth to the area to reduce swelling. Do not put ice directly on skin. Keep it on for 20 minutes.', duration: 1200, label: 'Ice Timer (20 min)' },
      { type: 'instruction', title: 'Immobilize', text: 'Splint the joint above and below the injury using a rigid object (board, rolled magazine) padded with cloth. Secure gently — do not cut off circulation.' },
      { type: 'instruction', title: 'Elevate', text: 'If it does not cause more pain, raise the injured limb above heart level to reduce swelling.' },
      { type: 'warning', title: 'Do NOT Eat or Drink', text: 'Do NOT let the person eat or drink — surgery may require an empty stomach.' },
    ],
  },
  {
    id: 'chest_pain',
    label: 'Chest Pain',
    icon: 'Heart',
    color: 'red',
    call911: 'Any chest pain, especially with shortness of breath, arm pain, or sweating.',
    doThis: [
      'Have the person sit down and rest',
      'Loosen any tight clothing',
      'If prescribed, help them take their nitroglycerin',
      'Chew an aspirin if not allergic (325mg)',
    ],
    dontDo: [
      'Do NOT leave the person alone',
      'Do NOT let them walk or exert themselves',
      'Do NOT delay calling 911',
      'Do NOT give aspirin if allergic or under 18',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 NOW', text: 'Call 911 for ANY chest pain, especially with shortness of breath, sweating, nausea, or pain radiating to the arm/jaw/back. Do not wait.' },
      { type: 'instruction', title: 'Sit and Rest', text: 'Have the person sit down in a comfortable position and stay still. Do not let them walk or exert themselves.' },
      { type: 'instruction', title: 'Loosen Clothing', text: 'Loosen any tight clothing, especially around the neck and chest. Open windows for fresh air if indoors.' },
      { type: 'instruction', title: 'Aspirin (If Safe)', text: 'If the person is not allergic and is over 18, have them chew a regular aspirin (325mg). This can help during a heart attack.' },
      { type: 'instruction', title: 'Nitroglycerin', text: 'If the person has prescribed nitroglycerin, help them take it as directed. Do not give if it belongs to someone else.' },
      { type: 'warning', title: 'Stay With Them', text: 'Do NOT leave the person alone. If they become unresponsive and stop breathing, begin CPR immediately.' },
    ],
  },
  {
    id: 'choking',
    label: 'Choking',
    icon: 'AlertTriangle',
    color: 'red',
    call911: 'Cannot cough, speak, or breathe.',
    doThis: [
      'Encourage them to cough if they can',
      'Give 5 back blows between shoulder blades with heel of hand',
      'Give 5 abdominal thrusts (Heimlich maneuver)',
      'Repeat back blows and thrusts until object is expelled',
    ],
    dontDo: [
      'Do NOT perform Heimlich on pregnant women or infants',
      'Do NOT slap them on the back if they can cough or speak',
      'Do NOT try to remove object with fingers unless visible',
      'Do NOT give water to help them swallow',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 If Severe', text: 'If the person cannot cough, speak, or breathe, call 911 immediately or have someone call. Begin interventions right away.' },
      { type: 'instruction', title: 'Encourage Coughing', text: 'If the person can cough or make sounds, encourage them to keep coughing forcefully. Do not interfere — coughing is the most effective way to clear an airway.' },
      { type: 'instruction', title: '5 Back Blows', text: 'If coughing fails: lean the person forward. Give 5 sharp blows between the shoulder blades with the heel of your hand.' },
      { type: 'instruction', title: '5 Abdominal Thrusts', text: 'Stand behind the person. Make a fist above their navel. Grasp the fist with your other hand and pull inward and upward sharply — 5 times (Heimlich maneuver).' },
      { type: 'instruction', title: 'Alternate and Repeat', text: 'Continue alternating: 5 back blows, 5 abdominal thrusts. Repeat until the object is expelled or the person becomes unconscious.' },
      { type: 'warning', title: 'If They Become Unconscious', text: 'If the person collapses, call 911 if not already called, and begin CPR. Check the mouth before each set of compressions.' },
    ],
  },
  {
    id: 'seizure',
    label: 'Seizure',
    icon: 'Brain',
    color: 'purple',
    call911: 'First-time seizure, lasts over 5 minutes, person is injured, or has difficulty breathing after.',
    doThis: [
      'Clear the area of hard or sharp objects',
      'Cushion their head with something soft',
      'Turn them on their side after seizure stops',
      'Time the seizure and stay with them until fully conscious',
    ],
    dontDo: [
      'Do NOT restrain the person',
      'Do NOT put anything in their mouth',
      'Do NOT give them water or food until fully alert',
      'Do NOT leave them alone immediately after',
    ],
    steps: [
      { type: 'alert', title: 'Time the Seizure', text: 'Note the exact time the seizure starts. Call 911 if it is a first-time seizure, lasts more than 5 minutes, or if the person is injured.' },
      { type: 'instruction', title: 'Clear the Area', text: 'Move hard or sharp objects away from the person. Do not move the person unless they are in danger.' },
      { type: 'instruction', title: 'Protect the Head', text: 'Place something soft and flat (like a folded jacket) under their head. Remove glasses if worn.' },
      { type: 'timer', title: 'Seizure Duration Timer', text: 'Time the seizure. If it lasts longer than 5 minutes, call 911 immediately (status epilepticus is a medical emergency).', duration: 300, label: 'Seizure Timer (5 min)' },
      { type: 'instruction', title: 'Recovery Position', text: 'After the seizure stops, gently roll the person onto their side to keep the airway clear. Loosen tight clothing around the neck.' },
      { type: 'warning', title: 'Do NOT Restrain or Put Objects in Mouth', text: 'Do NOT hold the person down or put anything in their mouth — they cannot swallow their tongue. Do not give food or water until fully alert.' },
    ],
  },
  {
    id: 'eye_injury',
    label: 'Eye Injury',
    icon: 'Eye',
    color: 'teal',
    call911: 'Object embedded in eye, chemical exposure, or sudden vision loss.',
    doThis: [
      'For chemicals: Flush with water for 15–20 minutes',
      'For objects: Cover both eyes loosely with clean cloth',
      'Keep the person still and lying down',
      'Do not rub or apply pressure',
    ],
    dontDo: [
      'Do NOT rub the eye',
      'Do NOT try to remove embedded objects',
      'Do NOT apply pressure to the eye',
      'Do NOT use cotton balls or fibers near the eye',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 for Serious Injuries', text: 'Call 911 for objects embedded in the eye, chemical exposure, or sudden vision loss.' },
      { type: 'timer', title: 'Chemical Flush', text: 'For chemical exposure: Immediately flush the affected eye with lukewarm water for at least 20 minutes. Hold the eye open under gently running water or in a container. Start the timer.', duration: 1200, label: 'Eye Flush Timer (20 min)' },
      { type: 'instruction', title: 'Cover Both Eyes', text: 'For embedded objects: Do NOT remove. Cover both eyes loosely with a clean shield (cup or pad) to prevent eye movement. Bandage the uninjured eye too — both eyes move together.' },
      { type: 'instruction', title: 'Keep Still', text: 'Have the person lie down and keep as still as possible. Reassure them until help arrives.' },
      { type: 'warning', title: 'Do NOT Rub or Remove', text: 'Do NOT rub the eye, apply pressure, or try to remove embedded objects. Do not use cotton or fibrous materials near the eye.' },
    ],
  },
  {
    id: 'allergic_reaction',
    label: 'Allergic Reaction',
    icon: 'AlertTriangle',
    color: 'orange',
    call911: 'Difficulty breathing, swelling of throat/tongue, dizziness, or rapid pulse.',
    doThis: [
      'Use epinephrine auto-injector (EpiPen) if available',
      'Have person lie down with legs elevated',
      'Loosen tight clothing',
      'Be prepared to perform CPR if needed',
    ],
    dontDo: [
      'Do NOT give oral medication if having trouble breathing',
      'Do NOT assume improvement means danger is over',
      'Do NOT make them sit up if dizzy or weak',
      'Do NOT delay calling 911 for severe reactions',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 for Anaphylaxis', text: 'Call 911 if there is difficulty breathing, swelling of the throat/tongue, dizziness, or rapid pulse. This is a life-threatening emergency.' },
      { type: 'instruction', title: 'Use Epinephrine', text: 'If the person has an epinephrine auto-injector (EpiPen), use it immediately. Inject into the outer thigh. Press and hold for 3–10 seconds per device instructions.' },
      { type: 'instruction', title: 'Position Correctly', text: 'Have the person lie down with legs elevated. If they are having trouble breathing or are vomiting, sit them up or turn them on their side.' },
      { type: 'instruction', title: 'Loosen Clothing', text: 'Loosen tight clothing, especially around the neck and chest.' },
      { type: 'warning', title: 'Be Ready for CPR', text: 'If the person becomes unresponsive and stops breathing, begin CPR immediately. A second dose of epinephrine may be needed if symptoms return — follow device instructions.' },
    ],
  },
  {
    id: 'heatstroke',
    label: 'Heat Stroke',
    icon: 'Flame',
    color: 'red',
    call911: 'Body temperature above 103°F, confusion, unconsciousness, or hot dry skin.',
    doThis: [
      'Move person to cool, shaded area immediately',
      'Remove excess clothing',
      'Cool with wet cloths or spray with cool water',
      'Fan the person while applying water',
    ],
    dontDo: [
      'Do NOT give aspirin or acetaminophen',
      'Do NOT give anything to drink if unconscious',
      'Do NOT use ice or very cold water (can cause shock)',
      'Do NOT leave them alone',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 Immediately', text: 'Heat stroke is a medical emergency. Call 911 if the person has a body temperature above 103°F, is confused, unconscious, or has hot/dry skin.' },
      { type: 'instruction', title: 'Move to Shade', text: 'Move the person to a cool, shaded, or air-conditioned area immediately.' },
      { type: 'instruction', title: 'Remove Clothing', text: 'Remove excess clothing to help the body cool down.' },
      { type: 'instruction', title: 'Cool the Body', text: 'Apply cool wet cloths, spray with cool water, or sponge the person. Fan them continuously to speed evaporation. Focus on the neck, armpits, and groin.' },
      { type: 'warning', title: 'Do NOT Use Ice', text: 'Do NOT use ice or very cold water — it can cause blood vessels to constrict and worsen the condition. Do not give aspirin or acetaminophen.' },
    ],
  },
  {
    id: 'hypothermia',
    label: 'Hypothermia',
    icon: 'Snowflake',
    color: 'blue',
    call911: 'Shivering stops, confusion, slurred speech, or loss of coordination.',
    doThis: [
      'Move to warm, dry location',
      'Remove wet clothing',
      'Warm center of body first (chest, neck, head)',
      'Give warm, non-alcoholic beverages if conscious',
    ],
    dontDo: [
      'Do NOT apply direct heat (heating pads, hot water)',
      'Do NOT rub or massage limbs',
      'Do NOT give alcohol',
      'Do NOT rewarm too quickly',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 for Severe Hypothermia', text: 'Call 911 if shivering has stopped, or if there is confusion, slurred speech, or loss of coordination — these are signs of severe hypothermia.' },
      { type: 'instruction', title: 'Move to Warmth', text: 'Move the person to a warm, dry location. Shield them from wind and cold.' },
      { type: 'instruction', title: 'Remove Wet Clothing', text: 'Carefully remove wet clothing and replace with dry, warm layers. Handle the person gently — rough movement can trigger dangerous heart rhythms.' },
      { type: 'instruction', title: 'Warm the Core First', text: 'Focus on warming the center of the body: chest, neck, head, and groin. Use dry blankets, warm (not hot) water bottles, or body heat.' },
      { type: 'warning', title: 'Do NOT Rewarm Too Quickly', text: 'Do NOT use direct heat like heating pads, hot water, or hot baths. Do NOT rub or massage the limbs. Do NOT give alcohol — it lowers core temperature.' },
    ],
  },
  {
    id: 'spinal_injury',
    label: 'Spinal Injury',
    icon: 'Bone',
    color: 'red',
    call911: 'Suspected neck or back injury after accident or fall.',
    doThis: [
      'Keep person completely still',
      'Support head and neck in position found',
      'Call 911 immediately',
      'Monitor breathing and consciousness',
    ],
    dontDo: [
      'Do NOT move the person unless in immediate danger',
      'Do NOT remove helmet if present',
      'Do NOT try to reposition the head or neck',
      'Do NOT let them sit up or walk',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 Immediately', text: 'Call 911 for any suspected neck or back injury after a fall, accident, or diving incident. Do not move the person.' },
      { type: 'instruction', title: 'Keep Completely Still', text: 'Tell the person not to move. Immobilize the head and neck in the exact position found. Support both sides of the head with your hands.' },
      { type: 'instruction', title: 'Monitor Breathing', text: 'Check that the person is breathing. If breathing stops and you must open the airway, use the jaw-thrust maneuver (do NOT tilt the head back).' },
      { type: 'warning', title: 'Do NOT Move Them', text: 'Do NOT move the person unless they are in immediate, life-threatening danger (fire, traffic, drowning). Do NOT remove a helmet. Do NOT reposition the head or neck.' },
    ],
  },
  {
    id: 'stroke',
    label: 'Stroke',
    icon: 'Activity',
    color: 'red',
    call911: 'Face drooping, arm weakness, speech difficulty, sudden confusion, or severe headache.',
    doThis: [
      'Note the time symptoms started',
      'Keep person calm and lying down',
      'Loosen any tight clothing',
      'Do not give anything to eat or drink',
    ],
    dontDo: [
      'Do NOT let them drive themselves',
      'Do NOT give aspirin or medication',
      'Do NOT wait to see if symptoms go away',
      'Do NOT leave them alone',
    ],
    steps: [
      { type: 'alert', title: 'Call 911 — Note the Time', text: 'Call 911 immediately. Note the exact time symptoms started — this is critical for treatment. Use BE FAST: Balance, Eyes, Face, Arms, Speech, Time.' },
      { type: 'instruction', title: 'Keep Calm and Lying Down', text: 'Have the person lie down with their head and shoulders slightly elevated. Keep them calm and reassure them.' },
      { type: 'instruction', title: 'Monitor and Note Symptoms', text: 'Check for face drooping, arm weakness, speech difficulty. Note any changes to report to responders.' },
      { type: 'warning', title: 'Do NOT Give Food, Water, or Medication', text: 'Do NOT give aspirin (could worsen a hemorrhagic stroke), food, or water. Do NOT let them drive. Do NOT wait to see if symptoms pass.' },
    ],
  },
  {
    id: 'poisoning',
    label: 'Poisoning',
    icon: 'XCircle',
    color: 'purple',
    call911: 'Unconscious, having seizures, difficulty breathing, or suspected poisoning.',
    doThis: [
      'Call Poison Control: 1-800-222-1222',
      'Have the substance container with you when calling',
      'Follow Poison Control instructions exactly',
      'Keep the person calm and still',
    ],
    dontDo: [
      'Do NOT make the person vomit unless instructed',
      'Do NOT give anything by mouth unless directed',
      'Do NOT try to neutralize the poison',
      'Do NOT wait for symptoms to appear before calling',
    ],
    steps: [
      { type: 'alert', title: 'Call Poison Control or 911', text: 'Call Poison Control at 1-800-222-1222. Call 911 if the person is unconscious, seizing, or having trouble breathing.' },
      { type: 'instruction', title: 'Gather Information', text: 'Find the substance container or plant. Note what was taken, how much, and when. Have this ready when you call.' },
      { type: 'instruction', title: 'Follow Instructions', text: 'Follow Poison Control instructions exactly. They will tell you whether to induce vomiting, give fluids, or go to the ER.' },
      { type: 'warning', title: 'Do NOT Induce Vomiting', text: 'Do NOT make the person vomit unless Poison Control tells you to. Do NOT give milk, water, or anything by mouth unless directed. Do NOT try to neutralize the poison.' },
    ],
  },
];

export const GUIDE_VERSION = '2.0.0';

/**
 * Returns FIRST_AID_GUIDES with label/call911/doThis/dontDo/steps swapped
 * for their Spanish equivalents when language is 'es'. Falls back to the
 * English field for anything missing a translation.
 */
export function getLocalizedGuides(language) {
  if (language !== 'es') return FIRST_AID_GUIDES;
  return FIRST_AID_GUIDES.map(guide => {
    const es = FIRST_AID_GUIDES_ES[guide.id];
    if (!es) return guide;
    return {
      ...guide,
      label: es.label ?? guide.label,
      call911: es.call911 ?? guide.call911,
      doThis: es.doThis ?? guide.doThis,
      dontDo: es.dontDo ?? guide.dontDo,
      steps: guide.steps.map((step, idx) => {
        const esStep = es.steps?.[idx];
        return esStep ? { ...step, title: esStep.title, text: esStep.text } : step;
      }),
    };
  });
}