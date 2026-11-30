// Curated, wholly fictional records for the public-facing demo. These describe
// support needs without prescribing treatment or implying clinical decisions.
const scenarios = Object.freeze([
  {
    id: 'transportation',
    ehr: {
      patientName: 'Maya Bennett',
      reason: 'missed_visit',
      medication: 'Buprenorphine',
      lastVisit: 'Missed Monday’s follow-up visit',
      nextAppointment: 'Thursday at 2:00 PM',
      notes: 'Her usual ride was unavailable. She wants to continue treatment and would like help discussing transportation options with the clinic. Afternoon visits are easier.',
    },
  },
  {
    id: 'work-schedule',
    ehr: {
      patientName: 'Julian Brooks',
      reason: 'missed_visit',
      medication: 'Methadone',
      lastVisit: 'Missed yesterday’s clinic visit',
      nextAppointment: 'Clinic callback today at 3:00 PM',
      notes: 'A new early work shift overlaps with clinic hours. He wants to speak with staff about attendance options. Any questions about missed medication should go to the clinical team.',
    },
  },
  {
    id: 'childcare',
    ehr: {
      patientName: 'Elena Torres',
      reason: 'appointment_followup',
      medication: 'Naltrexone',
      lastVisit: 'Attended follow-up two weeks ago',
      nextAppointment: 'Wednesday at 9:30 AM',
      notes: 'Childcare for the upcoming appointment fell through. She would like to discuss a later appointment time and confirm available options before making plans.',
    },
  },
  {
    id: 'prescription-renewal',
    ehr: {
      patientName: 'Owen Patel',
      reason: 'medication_access',
      medication: 'Buprenorphine',
      lastVisit: 'Attended medication follow-up last Friday',
      nextAppointment: 'Care-team callback Tuesday at 11:00 AM',
      notes: 'The pharmacy says a prescription renewal is still pending. He has not received an update and would like the clinic to check its status. No renewal has been confirmed.',
    },
  },
  {
    id: 'coverage-cost',
    ehr: {
      patientName: 'Nadia Wells',
      reason: 'medication_access',
      medication: 'Acamprosate',
      lastVisit: 'Attended alcohol-treatment follow-up last week',
      nextAppointment: 'Friday at 1:00 PM',
      notes: 'A change in insurance led to an unexpected pharmacy copay. She would like help understanding coverage and available financial-support options. No coverage determination has been made.',
    },
  },
  {
    id: 'housing-change',
    ehr: {
      patientName: 'Theo Mercer',
      reason: 'returning_to_care',
      medication: 'Buprenorphine (previous treatment)',
      lastVisit: 'Last attended three weeks ago',
      nextAppointment: 'Intake team callback Monday at 4:00 PM',
      notes: 'A temporary move disrupted his routine and clinic contact. He wants to reconnect with care and discuss the next steps with staff. He prefers calls in the late afternoon.',
    },
  },
  {
    id: 'privacy-preference',
    ehr: {
      patientName: 'Leah Carter',
      reason: 'appointment_followup',
      medication: 'Naltrexone',
      lastVisit: 'Attended follow-up three weeks ago',
      nextAppointment: 'Tuesday at 2:30 PM',
      notes: 'She shares a phone with family and wants to discuss a private way to receive reminders. Ask whether it is a good time to talk before discussing treatment. Do not leave detailed voicemail messages.',
    },
  },
  {
    id: 'reassurance-return',
    ehr: {
      patientName: 'Marcus Reed',
      reason: 'returning_to_care',
      medication: 'Methadone (previous treatment)',
      lastVisit: 'Last attended two weeks ago',
      nextAppointment: 'Counselor callback Wednesday at 12:00 PM',
      notes: 'He feels embarrassed about missing visits and is unsure how to return. He would appreciate a nonjudgmental conversation and an explanation of whom to contact. Clinical staff must advise on treatment next steps.',
    },
  },
  {
    id: 'pharmacy-availability',
    ehr: {
      patientName: 'Sofia Lane',
      reason: 'medication_access',
      medication: 'Buprenorphine',
      lastVisit: 'Attended follow-up yesterday',
      nextAppointment: 'Care-team callback Thursday at 10:30 AM',
      notes: 'Her usual pharmacy reported that the prescription is not ready because of a stock delay. She would like clinic staff to help clarify availability. No alternate pharmacy or pickup time is confirmed.',
    },
  },
  {
    id: 'appointment-clarity',
    ehr: {
      patientName: 'Daniel Hart',
      reason: 'appointment_followup',
      medication: 'Naltrexone',
      lastVisit: 'Completed an intake visit last week',
      nextAppointment: 'Monday at 11:30 AM',
      notes: 'He is unsure whether the upcoming counseling appointment is in person or by video. He would like staff to confirm the location, expected duration, and any preparation before arranging time off work.',
    },
  },
].map(scenario => Object.freeze({ ...scenario, ehr: Object.freeze(scenario.ehr) })));

export function generatePatientScenario(previousId = null, random = Math.random) {
  const candidates = scenarios.filter(scenario => scenario.id !== previousId);
  const draw = random();
  if (!Number.isFinite(draw) || draw < 0 || draw >= 1) {
    throw new RangeError('The random source must return a number from 0 up to, but not including, 1.');
  }
  const selected = candidates[Math.floor(draw * candidates.length)];
  return { id: selected.id, ehr: { ...selected.ehr } };
}
