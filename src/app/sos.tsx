import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Body, Button, Card, Heading, Label, Panel, Subtitle } from '@/components/ui';
import { cancelUrgentCall, getTeamMember, requestUrgentCall } from '@/services/api';
import type { SosRequest } from '@/services/types';
import { colors, fonts, space } from '@/theme/flint';

/**
 * SOS: the candidate presses and HOLDS the button (1.5 s) so it can't be
 * triggered by accident in a pocket. A Flint team member must call back
 * within 5 minutes.
 */
const WHEN_TO_USE: { icon: keyof typeof Feather.glyphMap; title: string; text: string }[] = [
  {
    icon: 'file-text',
    title: 'Urgent immigration help',
    text: 'You got a letter or notice from immigration, or a deadline is coming up fast.',
  },
  {
    icon: 'briefcase',
    title: 'Your job is at risk',
    text: 'You were told you may be let go, suspended, or taken off the schedule.',
  },
  {
    icon: 'alert-triangle',
    title: 'You feel unsafe or unfairly treated',
    text: 'Something at work or where you live makes you feel unsafe or pressured.',
  },
  {
    icon: 'clock',
    title: 'It cannot wait',
    text: 'You need an answer today and could not reach your team another way.',
  },
];

export default function SosScreen() {
  const [request, setRequest] = useState<SosRequest | null>(null);
  const [sending, setSending] = useState(false);
  const [holding, setHolding] = useState(false);
  const [repName, setRepName] = useState('Your clinical specialist');
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    getTeamMember().then((r) => setRepName(r.name));
  }, []);

  useEffect(() => {
    if (!request) return;
    const tick = () =>
      setSecondsLeft(Math.max(0, Math.round((new Date(request.callBy).getTime() - Date.now()) / 1000)));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [request]);

  async function send() {
    setHolding(false);
    setSending(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    try {
      setRequest(await requestUrgentCall());
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } finally {
      setSending(false);
    }
  }

  async function cancel() {
    if (request) await cancelUrgentCall(request.id);
    router.back();
  }

  if (request) {
    const callBy = new Date(request.callBy).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const mm = Math.floor(secondsLeft / 60);
    const ss = String(secondsLeft % 60).padStart(2, '0');
    return (
      <Screen header={false}>
        <Panel tone="cream" style={styles.center}>
          <View style={styles.phoneCircle}>
            <Feather name="phone-call" size={30} color={colors.white} />
          </View>
          <Heading>Help is on the way.</Heading>
          <Body style={{ textAlign: 'center' }}>
            {repName} and our on-call team have been alerted. Keep your phone close. You'll get a call by {callBy}.
          </Body>
          <Text style={styles.timer} accessibilityLabel={`${mm} minutes ${ss} seconds left`}>
            {mm}:{ss}
          </Text>
          <Card style={{ width: '100%', gap: space.md }}>
            <Step done label="Request sent" />
            <Step done label="Team notified" />
            <Step done={false} label="Waiting for your call…" />
          </Card>
          <Button title="I'm OK now, cancel" variant="secondary" onPress={cancel} />
        </Panel>
      </Screen>
    );
  }

  return (
    <Screen header={false}>
      <Panel tone="blush" style={styles.center}>
        <Heading>Need help right now?</Heading>
        <Subtitle style={{ textAlign: 'center' }}>A Flint team member will call you within 5 minutes.</Subtitle>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="SOS. Press and hold to request an urgent call"
          accessibilityHint="Hold for about two seconds"
          onPressIn={() => {
            setHolding(true);
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          }}
          onPressOut={() => setHolding(false)}
          onLongPress={send}
          delayLongPress={1500}
          disabled={sending}
          style={[styles.sos, holding && styles.sosHolding]}>
          {sending ? (
            <ActivityIndicator color={colors.white} size="large" />
          ) : (
            <>
              <Text style={styles.sosText}>SOS</Text>
              <Text style={styles.sosHint}>{holding ? 'Keep holding…' : 'Press and hold'}</Text>
            </>
          )}
        </Pressable>

<Card style={{ width: '100%', gap: space.md }}>
          <Label>Use SOS when you need help right away</Label>
          {WHEN_TO_USE.map((item) => (
            <View key={item.title} style={styles.reason}>
              <View style={styles.reasonIcon}>
                <Feather name={item.icon} size={18} color={colors.brand} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.reasonTitle}>{item.title}</Text>
                <Body style={{ fontSize: 14, lineHeight: 20 }}>{item.text}</Body>
              </View>
            </View>
          ))}
          <Body style={{ fontSize: 13, lineHeight: 18 }}>
            For anything that can wait a day, message your Flint team instead.
          </Body>
        </Card>
      </Panel>
    </Screen>
  );
}

function Step({ done, label }: { done: boolean; label: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      {done ? (
        <Feather name="check" size={16} color={colors.success} />
      ) : (
        <View style={{ width: 16, height: 16, borderRadius: 8, borderWidth: 1.5, borderColor: colors.brandFocus }} />
      )}
      <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: done ? colors.ink : colors.subtle }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', paddingVertical: space.xxxl, gap: space.md, marginTop: space.lg },
  sos: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 12,
    borderColor: colors.roseSoft,
    backgroundColor: colors.rose,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginVertical: space.lg,
  },
  sosHolding: { transform: [{ scale: 0.95 }], borderColor: '#efb9bd' },
  sosText: { fontFamily: fonts.sansSemiBold, fontSize: 38, letterSpacing: 2, color: colors.white },
  sosHint: { fontFamily: fonts.sans, fontSize: 14, color: colors.white },
  phoneCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reason: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  reasonIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.brandLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reasonTitle: { fontFamily: fonts.sansMedium, fontSize: 15, color: colors.ink },
  timer: { fontFamily: fonts.serif, fontSize: 48, color: colors.brand },
});
