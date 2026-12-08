import type { ImageSourcePropType } from 'react-native';

export type Rep = {
  id: string;
  name: string;
  initials: string;
  photo?: ImageSourcePropType; // TODO(backend): a photo URL from the team member's profile
  title: string;
  phone: string; // E.164, e.g. +15555550123
  email: string;
  online: boolean;
  replyTime: string;
};

export type Message = {
  id: string;
  fromMe: boolean;
  text: string;
  sentAt: string; // ISO date
};

export type Update = {
  id: string;
  title: string;
  body: string;
  important: boolean;
  sentAt: string; // ISO date
  link?: { label: string; url: string };
};

export type DocumentType = 'Write-up' | 'License' | 'Pay stub' | 'Other';

export type SentDocument = {
  id: string;
  type: DocumentType;
  note?: string;
  sentAt: string;
  status: 'Received' | 'Reviewed';
};

export type MeetingSlot = {
  start: string; // ISO date
  label: string; // "10:30 AM"
};

export type Meeting = {
  id: string;
  start: string;
  meetLink: string;
};

export type SosRequest = {
  id: string;
  createdAt: string;
  callBy: string; // ISO date, 5 minutes after createdAt
};
