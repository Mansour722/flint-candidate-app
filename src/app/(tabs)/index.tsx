import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Avatar, Body, Card, Heading, Label, Meta, Panel, Pill, Subtitle, timeAgo } from '@/components/ui';
import { getCandidateFirstName, getMyTeam, getUpdates } from '@/services/api';
import type { Rep, Update } from '@/services/types';
import { colors, fonts, radius, space } from '@/theme/flint';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [team, setTeam] = useState<Rep[]>([]);
  const [latest, setLatest] = useState<Update | null>(null);

  useEffect(() => {
    getCandidateFirstName().then(setName);
    getMyTeam().then(setTeam);
    getUpdates().then((u) => setLatest(u.find((x) => x.important) ?? u[0] ?? null));
  }, []);

  const today = new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <Screen>
      <Panel tone="blush" style={{ paddingVertical: space.xxl }}>
        <Meta style={{ fontSize: 14 }}>{today}</Meta>
        <Heading size={32}>
          {greeting()}
          {name ? `, ${name}.` : '.'}
        </Heading>
        <Subtitle>You're never alone. Your Flint team is one tap away.</Subtitle>
      </Panel>

      {team.length > 0 && (
        <Panel tone="lavender" style={{ padding: space.sm }}>
          <Label style={{ fontSize: 14, paddingHorizontal: space.md, paddingTop: space.sm }}>Your Flint team</Label>
          {team.map((rep) => (
            <Card key={rep.id}>
              <View style={styles.row}>
                <Avatar initials={rep.initials} />
                <View style={{ flex: 1 }}>
                  <Meta>{rep.title}</Meta>
                  <Label style={{ fontSize: 18 }}>{rep.name}</Label>
                </View>
                {rep.online && <Pill label="Online" tone="success" />}
              </View>
              <View style={styles.actions}>
                <ActionButton icon="phone" label="Call" onPress={() => Linking.openURL(`tel:${rep.phone}`)} />
                <ActionButton
                  icon="message-circle"
                  label="Message"
                  onPress={() => router.navigate({ pathname: '/rep', params: { id: rep.id } })}
                />
                <ActionButton
                  icon="video"
                  label="Meet"
                  onPress={() => router.push({ pathname: '/schedule', params: { id: rep.id } })}
                />
              </View>
            </Card>
          ))}
        </Panel>
      )}

      {latest && (
        <Pressable accessibilityRole="button" onPress={() => router.navigate('/updates')}>
          <Panel tone="cream">
            <View style={styles.row}>
              {latest.important && <Pill label="Important" tone="warning" />}
              <Meta>From Flint · {timeAgo(latest.sentAt)}</Meta>
            </View>
            <Heading size={20}>{latest.title}</Heading>
            <Body numberOfLines={2}>{latest.body}</Body>
          </Panel>
        </Pressable>
      )}

      <View style={styles.grid}>
        <Tile icon="camera" label="Send a document" onPress={() => router.navigate('/documents')} />
        <Tile icon="calendar" label="Book a video call" onPress={() => router.push('/schedule')} />
      </View>
    </Screen>
  );
}

function ActionButton({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.action, pressed && { backgroundColor: colors.brandLight }]}>
      <Feather name={icon} size={20} color={colors.brand} />
      <Label style={{ fontSize: 13 }}>{label}</Label>
    </Pressable>
  );
}

function Tile({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, pressed && { opacity: 0.85 }]}>
      <Feather name={icon} size={24} color={colors.brand} />
      <Label style={{ fontFamily: fonts.sansMedium, fontSize: 15 }}>{label}</Label>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  actions: { flexDirection: 'row', gap: space.sm },
  action: {
    flex: 1,
    height: 64,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.stone50,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
  },
  grid: { flexDirection: 'row', gap: space.sm },
  tile: {
    flex: 1,
    minHeight: 112,
    borderRadius: radius.card,
    backgroundColor: colors.brandLight,
    padding: space.lg,
    justifyContent: 'space-between',
  },
});
