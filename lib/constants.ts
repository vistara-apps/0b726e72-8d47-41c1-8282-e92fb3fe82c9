import { LegalGuide } from './types';

export const STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming'
];

export const LANGUAGES = {
  en: 'English',
  es: 'Español'
};

export const SAMPLE_LEGAL_GUIDES: Record<string, LegalGuide> = {
  'california-en': {
    guideId: 'california-en',
    state: 'California',
    language: 'en',
    content: `Your Rights in California:
    • You have the right to remain silent
    • You have the right to refuse searches of your person, belongings, or vehicle
    • You have the right to ask if you are free to leave
    • You have the right to record police interactions in public
    • You have the right to an attorney`,
    script: `"I am exercising my right to remain silent. I do not consent to any searches. Am I free to leave?"`,
    doNotSay: [
      "I didn't do anything wrong",
      "Why are you stopping me?",
      "This is harassment",
      "I know my rights"
    ],
    lastUpdated: '2024-01-15'
  },
  'california-es': {
    guideId: 'california-es',
    state: 'California',
    language: 'es',
    content: `Sus Derechos en California:
    • Tiene derecho a permanecer en silencio
    • Tiene derecho a rechazar registros de su persona, pertenencias o vehículo
    • Tiene derecho a preguntar si puede irse
    • Tiene derecho a grabar interacciones policiales en público
    • Tiene derecho a un abogado`,
    script: `"Estoy ejerciendo mi derecho a permanecer en silencio. No consiento ningún registro. ¿Puedo irme?"`,
    doNotSay: [
      "No hice nada malo",
      "¿Por qué me detiene?",
      "Esto es acoso",
      "Conozco mis derechos"
    ],
    lastUpdated: '2024-01-15'
  }
};
