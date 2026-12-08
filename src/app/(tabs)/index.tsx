import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Avatar, Body, Button, Card, Heading, Label, Meta, Panel, Pill, Subtitle, timeAgo } from '@/components/ui';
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
          <FirstContact rep={team[0]} />
          {team.slice(1).map((rep) => (
            <TeamRow key={rep.id} rep={rep} />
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

/** The service representative: the candidate's first stop, shown big. */
function FirstContact({ rep }: { rep: Rep }) {
  return (
    <Card style={{ gap: space.lg, paddingVertical: space.xxl }}>
      <Pill label="Contact first" tone="brand" />
      <View style={styles.row}>
        <Avatar initials={rep.initials} photo={rep.photo} size={64} />
        <View style={{ flex: 1, gap: 2 }}>
          <Heading size={26}>{rep.name}</Heading>
          <Meta style={{ fontSize: 14 }}>{rep.title}</Meta>
        </View>
        {rep.online && <Pill label="Online" tone="success" />}
      </View>
      <Body>Questions about pay, schedule, housing or paperwork? Start with {rep.name}.</Body>
      <View style={{ gap: space.sm }}>
        <Button
          title={`Message ${rep.name}`}
          icon={<Feather name="message-circle" size={18} color={colors.white} />}
          onPress={() => router.navigate({ pathname: '/rep', params: { id: rep.id } })}
        />
        <View style={styles.actions}>
          <Button
            title="Call"
            variant="secondary"
            icon={<Feather name="phone" size={16} color={colors.brand} />}
            onPress={() => Linking.openURL(`tel:${rep.phone}`)}
            style={{ flex: 1 }}
          />
          <Button
            title="Meet"
            variant="secondary"
            icon={<Feather name="video" size={16} color={colors.brand} />}
            onPress={() => router.push({ pathname: '/schedule', params: { id: rep.id } })}
            style={{ flex: 1 }}
          />
        </View>
      </View>
    </Card>
  );
}

/** Other team members (clinical specialist): smaller row. */
function TeamRow({ rep }: { rep: Rep }) {
  return (
    <Card style={{ paddingVertical: space.lg }}>
      <View style={styles.row}>
        <Avatar initials={rep.initials} photo={rep.photo} size={40} />
        <View style={{ flex: 1 }}>
          <Label style={{ fontSize: 15 }}>{rep.name}</Label>
          <Meta>{rep.title}</Meta>
        </View>
        <IconButton icon="phone" label={`Call ${rep.name}`} onPress={() => Linking.openURL(`tel:${rep.phone}`)} />
        <IconButton
          icon="message-circle"
          label={`Message ${rep.name}`}
          onPress={() => router.navigate({ pathname: '/rep', params: { id: rep.id } })}
        />
      </View>
    </Card>
  );
}

function IconButton({ icon, label, onPress }: { icon: keyof typeof Feather.glyphMap; label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.iconBtn, pressed && { backgroundColor: colors.brandLight }]}>
      <Feather name={icon} size={18} color={colors.brand} />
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
  grid: { flexDirection: 'row', gap: space.sm },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.stone50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tile: {
    flex: 1,
    minHeight: 112,
    borderRadius: radius.card,
    backgroundColor: colors.brandLight,
    padding: space.lg,
    justifyContent: 'space-between',
  },
});
