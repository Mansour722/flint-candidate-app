/**
 * The ONE place the app talks to Flint's back end.
 *
 * Right now every function returns pretend ("mock") data so the app can be
 * tried on a phone. A developer replaces the inside of each function with a
 * real call (Firebase, Supabase, or Flint's own API). The screens do not need
 * to change, because they only ever call these functions.
 *
 * Search for "TODO(backend)" to find each spot.
 */
import type {
  DocumentType,
  Meeting,
  MeetingSlot,
  Message,
  Rep,
  SentDocument,
  SosRequest,
  Update,
} from './types';

const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));
const id = () => Math.random().toString(36).slice(2, 10);
const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();

// ---------- Pretend data (delete once the real back end is connected) ----------

const mockRep: Rep = {
  id: 'rep_1',
  name: 'Maria Lopez',
  initials: 'ML',
  title: 'Clinical specialist',
  phone: '+15555550123',
  email: 'maria@example.com',
  online: true,
  replyTime: 'Replies in about 15 min',
};

let mockMessages: Message[] = [
  { id: 'm1', fromMe: false, text: 'Hi Grace, how was your first week on the floor? Anything I can help with?', sentAt: minutesAgo(180) },
  { id: 'm2', fromMe: true, text: 'It went well. I have a question about my night shift schedule.', sentAt: minutesAgo(170) },
  { id: 'm3', fromMe: false, text: 'Of course. Want to hop on a quick video call tomorrow?', sentAt: minutesAgo(165) },
];

const mockUpdates: Update[] = [
  { id: 'u1', title: 'Holiday pay schedule is here', body: 'Paychecks for Dec 25 will arrive one day early, on Dec 24. No action needed.', important: true, sentAt: minutesAgo(120) },
  { id: 'u2', title: 'Free CE course this month', body: 'A 2-hour wound care course, covered by Flint. Ask your rep to sign up.', important: false, sentAt: minutesAgo(60 * 24) },
  { id: 'u3', title: 'Winter driving tips', body: 'Snow is in the forecast for many of our states. Leave early and stay safe.', important: false, sentAt: minutesAgo(60 * 24 * 5) },
];

let mockDocs: SentDocument[] = [
  { id: 'd1', type: 'License', sentAt: minutesAgo(60 * 24 * 9), status: 'Reviewed' },
  { id: 'd2', type: 'Pay stub', sentAt: minutesAgo(60 * 24 * 16), status: 'Received' },
];

// ---------- Candidate profile ----------

export async function getCandidateFirstName(): Promise<string> {
  // TODO(backend): read from the signed-in candidate's profile.
  return 'Grace';
}

// ---------- 1. Contact your rep ----------

export async function getMyRep(): Promise<Rep> {
  // TODO(backend): fetch the rep assigned to the signed-in candidate.
  await wait(150);
  return mockRep;
}

export async function getMessages(): Promise<Message[]> {
  // TODO(backend): fetch the chat thread (or use a realtime listener).
  await wait(150);
  return mockMessages;
}

export async function sendMessage(text: string): Promise<Message> {
  // TODO(backend): save the message and notify the rep.
  await wait(200);
  const msg: Message = { id: id(), fromMe: true, text, sentAt: new Date().toISOString() };
  mockMessages = [...mockMessages, msg];
  return msg;
}

// ---------- 2. Schedule a Google Meet ----------

export async function getAvailableSlots(day: Date): Promise<MeetingSlot[]> {
  // TODO(backend): ask Google Calendar (free/busy API) which times the rep is free.
  await wait(200);
  const times: [number, number][] = [[9, 0], [10, 30], [12, 0], [13, 30], [15, 0], [16, 30]];
  return times.map(([h, m]) => {
    const start = new Date(day);
    start.setHours(h, m, 0, 0);
    return {
      start: start.toISOString(),
      label: start.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
    };
  });
}

export async function bookMeeting(slot: MeetingSlot): Promise<Meeting> {
  // TODO(backend): create a Google Calendar event with a Meet link
  // (conferenceData) on the rep's calendar and invite the candidate.
  await wait(500);
  return { id: id(), start: slot.start, meetLink: 'https://meet.google.com/abc-defg-hij' };
}

// ---------- 3. Send documents ----------

export async function getSentDocuments(): Promise<SentDocument[]> {
  // TODO(backend): list this candidate's uploads.
  await wait(150);
  return mockDocs;
}

export async function uploadDocument(input: {
  photoUri: string;
  type: DocumentType;
  note?: string;
}): Promise<SentDocument> {
  // TODO(backend): upload the photo to PRIVATE, encrypted storage, save a
  // record, and alert the rep. Never make these files public.
  await wait(800);
  const doc: SentDocument = {
    id: id(),
    type: input.type,
    note: input.note,
    sentAt: new Date().toISOString(),
    status: 'Received',
  };
  mockDocs = [doc, ...mockDocs];
  return doc;
}

// ---------- 4. SOS: urgent call within 5 minutes ----------

export async function requestUrgentCall(): Promise<SosRequest> {
  // TODO(backend): create the SOS request, page the rep AND the on-call
  // phone (SMS + push), start the 5-minute clock, escalate after 2 minutes.
  await wait(600);
  const now = new Date();
  return {
    id: id(),
    createdAt: now.toISOString(),
    callBy: new Date(now.getTime() + 5 * 60_000).toISOString(),
  };
}

export async function cancelUrgentCall(_requestId: string): Promise<void> {
  // TODO(backend): mark the request as cancelled so the team is told.
  await wait(200);
}

// ---------- 5. Updates from Flint ----------

export async function getUpdates(): Promise<Update[]> {
  // TODO(backend): fetch updates sent from the team console.
  // Push notifications: register the device token with expo-notifications
  // and store it on the candidate's profile so the console can reach them.
  await wait(200);
  return mockUpdates;
}
