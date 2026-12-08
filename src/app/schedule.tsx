import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Body, Button, Chip, Heading, Label, Panel, Subtitle } from '@/components/ui';
import { bookMeeting, getAvailableSlots, getTeamMember } from '@/services/api';
import type { Rep } from '@/services/types';
import type { Meeting, MeetingSlot } from '@/services/types';
import { colors, fonts, radius, space } from '@/theme/flint';

/** The next 5 weekdays, starting tomorrow. */
function nextWeekdays(count = 5) {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d));
  }
  return days;
}

export default function ScheduleScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [rep, setRep] = useState<Rep | null>(null);
  const days = useMemo(() => nextWeekdays(), []);
  const [dayIndex, setDayIndex] = useState(0);
  const [slots, setSlots] = useState<MeetingSlot[]>([]);
  const [slot, setSlot] = useState<MeetingSlot | null>(null);
  const [booking, setBooking] = useState(false);
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const repName = rep?.name ?? 'your team';

  useEffect(() => {
    getTeamMember(id).then(setRep);
  }, [id]);

  useEffect(() => {
    setSlot(null);
    if (rep) getAvailableSlots(rep.id, days[dayIndex]).then(setSlots);
  }, [dayIndex, days, rep]);

  async function book() {
    if (!slot || !rep) return;
    setBooking(true);
    setMeeting(await bookMeeting(rep.id, slot));
    setBooking(false);
  }

  if (meeting) {
    const when = new Date(meeting.start).toLocaleString([], {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
    return (
      <Screen header={false}>
        <Panel tone="cream" style={styles.done}>
          <View style={styles.check}>
            <Feather name="check" size={26} color={colors.success} />
          </View>
          <Heading size={26}>You're booked.</Heading>
          <Body style={{ textAlign: 'center' }}>
            {when} with {repName}. We sent the invite to your email too.
          </Body>
          <Pressable accessibilityRole="link" onPress={() => Linking.openURL(meeting.meetLink)} style={styles.meetLink}>
            <Feather name="video" size={16} color={colors.brand} />
            <Text style={styles.meetText}>{meeting.meetLink.replace('https://', '')}</Text>
          </Pressable>
          <Button title="Change time" variant="secondary" onPress={() => setMeeting(null)} />
        </Panel>
      </Screen>
    );
  }

  return (
    <Screen header={false}>
      <Panel tone="blush" style={{ paddingVertical: space.xxl }}>
        <Heading>Book a call with {repName}</Heading>
        <Subtitle>30-minute Google Meet. We'll send the link to your phone and email.</Subtitle>
      </Panel>

      <Panel tone="lavender" style={{ padding: space.lg, gap: space.lg }}>
        <Label style={{ fontSize: 14 }}>Pick a day</Label>
        <View style={styles.days}>
          {days.map((d, i) => {
            const selected = i === dayIndex;
            return (
              <Pressable
                key={d.toISOString()}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={d.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                onPress={() => setDayIndex(i)}
                style={[styles.day, { backgroundColor: selected ? colors.brand : colors.white }]}>
                <Text style={[styles.dow, { color: selected ? colors.white : colors.subtle }]}>
                  {d.toLocaleDateString([], { weekday: 'short' })}
                </Text>
                <Text style={[styles.dayNum, { color: selected ? colors.white : colors.ink }]}>{d.getDate()}</Text>
              </Pressable>
            );
          })}
        </View>

        <Label style={{ fontSize: 14 }}>Pick a time</Label>
        <View style={styles.slots}>
          {slots.map((s) => (
            <Chip
              key={s.start}
              label={s.label}
              selected={slot?.start === s.start}
              onPress={() => setSlot(s)}
              style={styles.slot}
            />
          ))}
        </View>

        <Button title="Book Google Meet" onPress={book} loading={booking} disabled={!slot} />
      </Panel>
    </Screen>
  );
}

const styles = StyleSheet.create({
  days: { flexDirection: 'row', gap: 6 },
  day: { flex: 1, height: 64, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', gap: 2 },
  dow: { fontFamily: fonts.sans, fontSize: 12 },
  dayNum: { fontFamily: fonts.sansMedium, fontSize: 18 },
  slots: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  slot: { width: '31.5%', paddingHorizontal: 0 },
  done: { alignItems: 'center', paddingVertical: space.xxxl, gap: space.md, marginTop: space.lg },
  check: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.successBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meetLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: colors.white,
    borderRadius: radius.md,
    paddingHorizontal: space.lg,
    minHeight: 44,
  },
  meetText: { fontFamily: fonts.sansMedium, fontSize: 14, color: colors.brand },
});
