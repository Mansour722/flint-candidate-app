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
import { courseOfTheMonth } from '@/data/ceCourses';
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

const mockTeam: Rep[] = [
  {
    id: 'rep_dimple',
    name: 'Dimple',
    initials: 'D',
    photo: require('../../assets/team/dimple.jpg'),
    title: 'Service representative',
    phone: '+15555550124',
    email: 'dimple@example.com',
    online: true,
    replyTime: 'Replies in about 30 min',
  },
  {
    id: 'rep_chelsea',
    name: 'Chelsea',
    initials: 'C',
    photo: require('../../assets/team/chelsea.jpg'),
    title: 'Clinical specialist',
    phone: '+15555550123',
    email: 'chelsea@example.com',
    online: true,
    replyTime: 'Replies in about 15 min',
  },
];

const mockMessages: Record<string, Message[]> = {
  rep_chelsea: [
    { id: 'm1', fromMe: false, text: 'Hi Grace, how was your first week on the floor? Anything I can help with?', sentAt: minutesAgo(180) },
    { id: 'm2', fromMe: true, text: 'It went well. I have a question about my night shift schedule.', sentAt: minutesAgo(170) },
    { id: 'm3', fromMe: false, text: 'Of course. Want to hop on a quick video call tomorrow?', sentAt: minutesAgo(165) },
  ],
  rep_dimple: [
    { id: 'm4', fromMe: false, text: 'Hi Grace, I am your service representative. Reach out any time about pay, housing or paperwork.', sentAt: minutesAgo(60 * 24 * 2) },
  ],
};

const mockUpdates: Update[] = [
  { id: 'u1', title: 'Congratulations, your PWD was approved', body: 'Your prevailing wage is now set by the Department of Labor. This is the first official step in your green card process, and it lets your employer file your labor certification (PERM) next.', important: true, sentAt: minutesAgo(120) },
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

export async function getMyTeam(): Promise<Rep[]> {
  // TODO(backend): fetch the team assigned to the signed-in candidate.
  // Order matters: the FIRST person is the candidate's first contact
  // (the service representative), shown bigger on the home screen.
  await wait(150);
  return mockTeam;
}

/** One team member by id (defaults to the first contact: the service representative). */
export async function getTeamMember(repId?: string): Promise<Rep> {
  const team = await getMyTeam();
  return team.find((r) => r.id === repId) ?? team[0];
}

export async function getMessages(repId: string): Promise<Message[]> {
  // TODO(backend): fetch the chat thread with this team member (or use a realtime listener).
  await wait(150);
  return mockMessages[repId] ?? [];
}

export async function sendMessage(repId: string, text: string): Promise<Message> {
  // TODO(backend): save the message and notify this team member.
  await wait(200);
  const msg: Message = { id: id(), fromMe: true, text, sentAt: new Date().toISOString() };
  mockMessages[repId] = [...(mockMessages[repId] ?? []), msg];
  return msg;
}

// ---------- 2. Schedule a Google Meet ----------

export async function getAvailableSlots(repId: string, day: Date): Promise<MeetingSlot[]> {
  // TODO(backend): ask Google Calendar (free/busy API) which times this team member is free.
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

export async function bookMeeting(repId: string, slot: MeetingSlot): Promise<Meeting> {
  // TODO(backend): create a Google Calendar event with a Meet link
  // (conferenceData) on this team member's calendar and invite the candidate.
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
  return [...mockUpdates, ...ceUpdate()];
}

/** The free CE course of the month, posted on the 1st (see src/data/ceCourses.ts). */
function ceUpdate(): Update[] {
  const pick = courseOfTheMonth();
  if (!pick) return [];
  const { course, monthName, startsOn } = pick;
  return [
    {
      id: `ce-${startsOn.getFullYear()}-${startsOn.getMonth() + 1}`,
      title: `Free CE for ${monthName}: ${course.title}`,
      body: `${course.summary} Free from ${course.provider}${course.hours ? `, ${course.hours}` : ''}. Open to nurses in every state.`,
      important: false,
      sentAt: startsOn.toISOString(),
      link: { label: 'Start the course', url: course.url },
    },
  ];
}
