/**
 * UI string dictionary for the English/Spanish toggle. Scoped to
 * safety-critical, high-traffic copy rather than the entire app.
 */
export const STRINGS = {
  // Emergency banner
  emergencyBanner_title: { en: 'Is this a life-threatening emergency?', es: '¿Es esta una emergencia potencialmente mortal?' },
  emergencyBanner_body: { en: 'Difficulty breathing, chest pain, severe bleeding, or loss of consciousness', es: 'Dificultad para respirar, dolor en el pecho, sangrado severo o pérdida del conocimiento' },
  emergencyBanner_call911: { en: 'Call 911', es: 'Llamar al 911' },

  // Disclaimer banner
  disclaimer_compact: { en: 'This is not medical advice. For emergencies, call 911.', es: 'Esto no es un consejo médico. Para emergencias, llame al 911.' },
  disclaimer_readMore: { en: 'Read full disclaimer', es: 'Leer aviso completo' },
  disclaimer_title: { en: 'Important Safety Notice', es: 'Aviso de seguridad importante' },
  disclaimer_body: { en: "This app provides general guidance only and is not a substitute for professional medical advice. If you're experiencing a life-threatening emergency, call 911 immediately.", es: 'Esta aplicación ofrece orientación general y no sustituye el consejo médico profesional. Si tiene una emergencia potencialmente mortal, llame al 911 de inmediato.' },

  // Emergency page
  emergency_title: { en: 'Emergency Guidance', es: 'Guía de emergencia' },
  emergency_subtitle: { en: 'What to do while waiting for help. Select your situation below.', es: 'Qué hacer mientras espera ayuda. Seleccione su situación a continuación.' },
  emergency_online: { en: 'Online', es: 'En línea' },
  emergency_offline: { en: 'Offline — all guides cached & available', es: 'Sin conexión — todas las guías están disponibles' },
  emergency_call911Now: { en: 'Call 911 Now', es: 'Llamar al 911 ahora' },
  emergency_call911Tap: { en: 'Tap to dial emergency services', es: 'Toque para marcar servicios de emergencia' },
  emergency_selectType: { en: 'Select type of injury or emergency:', es: 'Seleccione el tipo de lesión o emergencia:' },
  emergency_profileTitle: { en: 'My Emergency Profile', es: 'Mi perfil de emergencia' },
  emergency_profileSubtitle: { en: 'Medical info, allergies & contacts — offline ready', es: 'Información médica, alergias y contactos — disponible sin conexión' },
  emergency_sosTitle: { en: 'SOS: Share My Location', es: 'SOS: Compartir mi ubicación' },
  emergency_sosSubtitle: { en: 'Send your GPS location & medical info to a contact', es: 'Envíe su ubicación GPS e información médica a un contacto' },
  emergency_backToTypes: { en: 'Back to injury types', es: 'Volver a los tipos de lesiones' },
  emergency_startGuide: { en: 'Start Interactive Guide', es: 'Iniciar guía interactiva' },
  emergency_startGuideSub: { en: 'Step-by-step with built-in timers & haptic pacing', es: 'Paso a paso con temporizadores y vibración incorporados' },
  emergency_call911If: { en: 'Call 911 immediately if:', es: 'Llame al 911 de inmediato si:' },
  emergency_doThis: { en: 'Do This', es: 'Haga esto' },
  emergency_dontDo: { en: "Don't Do", es: 'No haga esto' },
  emergency_nearestER: { en: 'Nearest Emergency Rooms', es: 'Salas de emergencia más cercanas' },
  emergency_noER: { en: 'No emergency rooms in our database yet.', es: 'Aún no hay salas de emergencia en nuestra base de datos.' },

  // Call guide
  callGuide_title: { en: 'Calling 911', es: 'Llamando al 911' },
  callGuide_subtitle: { en: "What to say and do, step by step. Stay calm — you've got this.", es: 'Qué decir y hacer, paso a paso. Mantenga la calma — usted puede hacerlo.' },
  callGuide_callNow: { en: 'Call 911 Now', es: 'Llamar al 911 ahora' },
  callGuide_step1_title: { en: 'Give your location first', es: 'Dé su ubicación primero' },
  callGuide_step1_body: { en: "It's the most important thing. Say the address, cross streets, or a nearby landmark right away — if the call drops, responders can still reach you.", es: 'Es lo más importante. Diga la dirección, las calles cercanas o un punto de referencia de inmediato — si la llamada se corta, los servicios de emergencia aún podrán encontrarlo.' },
  callGuide_step2_title: { en: 'Say what happened', es: 'Diga qué sucedió' },
  callGuide_step2_body: { en: 'Briefly describe the emergency and how many people are hurt.', es: 'Describa brevemente la emergencia y cuántas personas están heridas.' },
  callGuide_step3_title: { en: 'Answer their questions', es: 'Responda sus preguntas' },
  callGuide_step3_body: { en: 'Stay calm and answer clearly. Their questions do not slow the response down.', es: 'Mantenga la calma y responda con claridad. Sus preguntas no retrasan la respuesta.' },
  callGuide_step4_title: { en: 'Put the phone on speaker', es: 'Ponga el teléfono en altavoz' },
  callGuide_step4_body: { en: 'Free up your hands so you can follow instructions for CPR or first aid.', es: 'Libere sus manos para poder seguir instrucciones de RCP o primeros auxilios.' },
  callGuide_step5_title: { en: 'Follow their instructions', es: 'Siga sus instrucciones' },
  callGuide_step5_body: { en: 'Do exactly what the dispatcher tells you.', es: 'Haga exactamente lo que le indique el operador.' },
  callGuide_step6_title: { en: "Don't hang up", es: 'No cuelgue' },
  callGuide_step6_body: { en: "Stay on the line until the dispatcher tells you it's okay to hang up.", es: 'Permanezca en la línea hasta que el operador le diga que puede colgar.' },
  callGuide_whenToCall: { en: 'When to call 911', es: 'Cuándo llamar al 911' },
  callGuide_whenToCallBody: { en: "Call for any life-threatening emergency: trouble breathing, chest pain, severe bleeding, loss of consciousness, a serious injury, or if you're ever unsure. It's always better to call.", es: 'Llame ante cualquier emergencia potencialmente mortal: dificultad para respirar, dolor en el pecho, sangrado severo, pérdida del conocimiento, una lesión grave, o si tiene dudas. Siempre es mejor llamar.' },

  // Settings — accessibility section
  settings_display: { en: 'Display & Accessibility', es: 'Pantalla y accesibilidad' },
  settings_theme: { en: 'Theme', es: 'Tema' },
  settings_theme_system: { en: 'System', es: 'Sistema' },
  settings_theme_light: { en: 'Light', es: 'Claro' },
  settings_theme_dark: { en: 'Dark', es: 'Oscuro' },
  settings_textSize: { en: 'Text Size', es: 'Tamaño de texto' },
  settings_textSize_normal: { en: 'Normal', es: 'Normal' },
  settings_textSize_large: { en: 'Large', es: 'Grande' },
  settings_textSize_xlarge: { en: 'X-Large', es: 'Muy grande' },
  settings_highContrast: { en: 'High Contrast', es: 'Alto contraste' },
  settings_highContrastSub: { en: 'Stronger borders and text for low-vision use', es: 'Bordes y texto más fuertes para baja visión' },
  settings_language: { en: 'Language', es: 'Idioma' },
};
