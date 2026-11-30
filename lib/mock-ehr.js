import { DemoError } from './voice-server.js';

export const ehrReasons = Object.freeze({
  missed_visit: 'Check in after a missed clinic visit',
  medication_access: 'Check in about getting medication',
  appointment_followup: 'Follow up before an upcoming appointment',
  returning_to_care: 'Support a return to care',
});

export const defaultEhr = Object.freeze({ patientName: 'Alex Morgan', reason: 'missed_visit',
  medication: 'Buprenorphine', lastVisit: 'Missed the last two visits',
  nextAppointment: 'Tuesday at 10:00 AM', notes: 'Work schedule changed. Getting to the clinic has been difficult.',
  clinicName: 'Warbler Health', language: 'en' });

export const ehrLanguages = Object.freeze(['en', 'es']);
const cleanText = value => value.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim();

export function openingLine(clinicName, language) {
  return language === 'es'
    ? `Hola, soy Warbler, un asistente de llamadas en nombre de ${clinicName}. Esta es la llamada de demostración que pidió, con un expediente de paciente ficticio. Hoy le llamo para ver cómo está.`
    : `Hi, I’m Warbler, a call assistant on behalf of ${clinicName}. This is the demo call you requested, using a fictional patient record. I’m here to check in with you today.`;
}

export function sanitizeEhr(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new DemoError(400, 'Please complete the fictional patient record.');
  const result = {};
  for (const [field, max] of Object.entries({ patientName: 60, medication: 100, lastVisit: 80, nextAppointment: 80, notes: 500 })) {
    if (typeof input[field] !== 'string' || input[field].length > max) throw new DemoError(400, 'Please keep the fictional record within the field limits.');
    result[field] = cleanText(input[field]);
  }
  // Optional: older pages omit these. A prospect may type their own clinic name.
  if (input.clinicName !== undefined && (typeof input.clinicName !== 'string' || input.clinicName.length > 60)) throw new DemoError(400, 'Please keep the clinic name under 60 characters.');
  const clinicName = cleanText(input.clinicName || '').replace(/[{}<>]/g, '');
  if (clinicName) result.clinicName = clinicName;
  if (input.language !== undefined && !ehrLanguages.includes(input.language)) throw new DemoError(400, 'Please choose English or Spanish.');
  if (input.language) result.language = input.language;
  if (!result.patientName || !Object.hasOwn(ehrReasons, input.reason)) throw new DemoError(400, 'Please enter a fictional name and choose a reason for outreach.');
  result.reason = input.reason;
  return result;
}

export function ehrDynamicVariables(ehr) {
  const { clinicName = defaultEhr.clinicName, language = 'en', ...record } = ehr;
  return { scenario_id: 'open', mock_ehr: JSON.stringify({ ...record, reason: ehrReasons[record.reason] }),
    clinic_name: clinicName, preferred_language: language, opening_line: openingLine(clinicName, language) };
}
