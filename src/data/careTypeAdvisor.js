/**
 * Care-Type Advisor — the thing a map app fundamentally can't do: tell you
 * WHICH kind of care to seek, not just WHERE it is. Maps out ER vs. Urgent
 * Care vs. Telehealth vs. Self-Care with rough cost/time tradeoffs so people
 * don't default to the most expensive option (the ER) out of uncertainty.
 *
 * These are rough national ballparks for guidance only — not a quote or
 * medical judgment. Always defer to 911 for life-threatening situations.
 */

export const CARE_TYPES = {
  er: {
    id: 'er',
    label: 'Emergency Room',
    costRange: '$1,000–$3,000+',
    timeRange: 'Typically a 1–6 hour wait',
    description: 'For symptoms that could be life-threatening or need immediate, hospital-level treatment.',
  },
  urgent_care: {
    id: 'urgent_care',
    label: 'Urgent Care',
    costRange: '$100–$300',
    timeRange: 'Usually seen within 20–60 min',
    description: 'For same-day issues that aren\'t life-threatening — sprains, minor cuts, infections, fevers.',
  },
  telehealth: {
    id: 'telehealth',
    label: 'Telehealth / Virtual Visit',
    costRange: '$0–$80',
    timeRange: 'Often available within 10–30 min',
    description: 'For symptoms a clinician can evaluate remotely — rashes, colds, prescription refills, mental health check-ins.',
  },
  self_care: {
    id: 'self_care',
    label: 'Self-Care at Home',
    costRange: '$0',
    timeRange: 'N/A',
    description: 'For mild symptoms that typically resolve with rest, fluids, and over-the-counter medication.',
  },
};

/**
 * Returns { primary, alternates, note, crisisLine } for a given need type + urgency
 * selected in the FindCare wizard.
 */
export function getCareRecommendation(needType, urgency) {
  // Mental health crisis takes priority over everything else.
  if (needType === 'mental_health' && urgency === 'immediate') {
    return {
      primary: CARE_TYPES.er,
      alternates: [],
      note: 'If there is any risk of immediate self-harm or harm to others, call or text 988 (Suicide & Crisis Lifeline) or go to the nearest ER right now.',
      crisisLine: true,
    };
  }
  if (needType === 'mental_health') {
    return {
      primary: CARE_TYPES.telehealth,
      alternates: [CARE_TYPES.urgent_care],
      note: 'Many mental health concerns can be addressed with a virtual therapy or psychiatry visit. If things escalate, call or text 988 any time.',
      crisisLine: true,
    };
  }

  if (needType === 'emergency') {
    return {
      primary: CARE_TYPES.er,
      alternates: [],
      note: 'You selected "Emergency." If you can, call 911 rather than driving yourself.',
      crisisLine: false,
    };
  }

  if (needType === 'injury') {
    if (urgency === 'immediate') {
      return {
        primary: CARE_TYPES.er,
        alternates: [CARE_TYPES.urgent_care],
        note: 'Go to the ER for heavy bleeding, suspected broken bones with deformity, or head/neck injuries. Urgent care can handle most other injuries faster and for far less.',
        crisisLine: false,
      };
    }
    if (urgency === 'today') {
      return {
        primary: CARE_TYPES.urgent_care,
        alternates: [CARE_TYPES.er],
        note: 'Urgent care can X-ray, splint, and stitch most injuries same-day for a fraction of the ER cost.',
        crisisLine: false,
      };
    }
    return {
      primary: CARE_TYPES.telehealth,
      alternates: [CARE_TYPES.urgent_care, CARE_TYPES.self_care],
      note: 'For a minor, non-worsening injury, a virtual visit can advise whether an in-person exam is even needed.',
      crisisLine: false,
    };
  }

  // general
  if (urgency === 'immediate') {
    return {
      primary: CARE_TYPES.urgent_care,
      alternates: [CARE_TYPES.telehealth],
      note: 'Most "need it now" general concerns are handled well by urgent care at a fraction of ER cost and wait time.',
      crisisLine: false,
    };
  }
  if (urgency === 'today') {
    return {
      primary: CARE_TYPES.telehealth,
      alternates: [CARE_TYPES.urgent_care],
      note: 'A same-day virtual visit is often the fastest and cheapest option for non-urgent symptoms.',
      crisisLine: false,
    };
  }
  return {
    primary: CARE_TYPES.self_care,
    alternates: [CARE_TYPES.telehealth],
    note: 'If symptoms are mild, home care may be enough. Book a routine visit with your primary care provider if it doesn\'t improve.',
    crisisLine: false,
  };
}
