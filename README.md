# Flint candidate app (v1 framework)

An iPhone and Android app for Flint's working candidates. It helps them feel
connected to and supported by their Flint team.

Built with **Expo (SDK 58) + React Native + Expo Router + TypeScript**.
It runs in **Expo Go** as-is: there is no custom native code yet.

## What's built

| Feature | Screen | Status |
|---|---|---|
| Contact your rep / clinical specialist (call, text, email, in-app chat) | `src/app/(tabs)/rep.tsx` | UI done. Chat uses mock data |
| Schedule a Google Meet with your rep | `src/app/schedule.tsx` | UI done. Slots and booking are mocked |
| Photograph write-ups and documents and send them | `src/app/(tabs)/documents.tsx` | Camera and photo picker work. Upload is mocked |
| SOS: press and hold, callback within 5 minutes | `src/app/sos.tsx` | UI, countdown and haptics done. Alerting is mocked |
| Mass and important updates from Flint | `src/app/(tabs)/updates.tsx` | UI done. Feed is mocked, no push yet |
| Home dashboard | `src/app/(tabs)/index.tsx` | Done |
| Free CE course of the month (changes on the 1st, skips expired courses) | `src/data/ceCourses.ts` | Done. Review the list every few months |

## How it's organized

```
src/
  app/                 every file here is a screen (Expo Router)
    _layout.tsx        loads fonts, root stack (tabs + schedule + SOS modal)
    (tabs)/            bottom tabs: Home, My rep, Documents, Updates
    schedule.tsx       Google Meet booking
    sos.tsx            urgent-call request (modal)
  components/
    ui.tsx             Flint design-system building blocks (Heading, Panel, Card, Button, Chip, Pill…)
    Screen.tsx         page wrapper + header with the always-visible SOS button
    FlintLogo.tsx      the real Flint wordmark (SVG)
  services/
    api.ts             THE ONLY PLACE THAT TALKS TO A BACK END (all mocked today)
    types.ts           data shapes
  theme/flint.ts       Flint colours, fonts, radii, spacing
```

**To connect a real back end, change only `src/services/api.ts`.** Every
spot is marked `TODO(backend)`. The screens only call these functions.

## Still to build (suggested order)

1. **Sign-in.** Phone-number one-time code is easiest for candidates. Link each candidate to their rep.
2. **Back end.** Supabase or Firebase: candidates, reps, messages, documents, updates, sos_requests.
3. **Documents.** Upload to private, encrypted storage. Never use public URLs. These are sensitive HR records.
4. **Google Meet.** Use the Google Calendar API with a service account or each rep's OAuth: free/busy for open slots, then create an event with `conferenceData` to get the Meet link.
5. **SOS.** This must be dependable. On request, send an SMS (Twilio) and a push to the rep **and** the on-call phone, then escalate after 2 minutes with no answer. Log every request. Keep the "Call 911 first" message.
6. **Push notifications.** Add `expo-notifications`, store each device's push token, and build a send flow in a small team web console (see the design preview). Push needs a development build, not Expo Go.
7. **Team console.** A web page where staff send updates (to everyone, a facility, a state or one person), see the SOS queue, and review documents.
8. **App Store.** Apple Developer account in Flint's name. Use `eas build` and `eas submit`, test with TestFlight, and add a privacy policy URL.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the iPhone camera. That opens it in the **Expo Go** app
(free from the App Store). Your phone and computer must be on the same Wi-Fi,
or run `npx expo start --tunnel`.

Checks: `npx tsc --noEmit` (type-check) and `npx expo export --platform web` (build check).

## Design

Follows the Flint Design System: STIX Two Text serif headings, SN Pro for
everything else, Flint purple `#44386d`, warm blush, cream and lavender
panels, white borderless cards, pill buttons, and thin line icons (Feather).
All tokens are in `src/theme/flint.ts`.
