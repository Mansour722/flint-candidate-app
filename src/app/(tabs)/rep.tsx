import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Linking, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Avatar, Button, Chip, Heading, Meta, Panel, Subtitle } from '@/components/ui';
import { getMessages, getMyTeam, sendMessage } from '@/services/api';
import type { Message, Rep } from '@/services/types';
import { colors, fonts, radius, space } from '@/theme/flint';

export default function TeamScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const [team, setTeam] = useState<Rep[]>([]);
  const [selectedId, setSelectedId] = useState<string | undefined>(params.id);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    getMyTeam().then(setTeam);
  }, []);

  // When opened from the home screen with ?id=…, switch to that person.
  useEffect(() => {
    if (params.id) setSelectedId(params.id);
  }, [params.id]);

  const rep = team.find((r) => r.id === selectedId) ?? team[0];

  useEffect(() => {
    if (rep) getMessages(rep.id).then(setMessages);
  }, [rep]);

  async function onSend() {
    const text = draft.trim();
    if (!text || !rep) return;
    setSending(true);
    const msg = await sendMessage(rep.id, text);
    setMessages((m) => [...m, msg]);
    setDraft('');
    setSending(false);
  }

  if (!rep) return <Screen>{null}</Screen>;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen>
        <View style={styles.switcher}>
          {team.map((r) => (
            <Chip
              key={r.id}
              label={`${r.name} · ${r.title.split(' ')[0]}`}
              selected={r.id === rep.id}
              onPress={() => setSelectedId(r.id)}
              style={styles.switchChip}
            />
          ))}
        </View>

        <Panel tone="blush" style={styles.profile}>
          <Avatar initials={rep.initials} photo={rep.photo} size={72} />
          <Heading size={28}>{rep.name}</Heading>
          <Subtitle style={{ textAlign: 'center', fontSize: 14 }}>
            {rep.title} · {rep.replyTime}
          </Subtitle>
          <View style={styles.buttons}>
            <Button
              title={`Call ${rep.name}`}
              icon={<Feather name="phone" size={16} color={colors.white} />}
              onPress={() => Linking.openURL(`tel:${rep.phone}`)}
            />
            <Button
              title="Book a meeting"
              variant="secondary"
              onPress={() => router.push({ pathname: '/schedule', params: { id: rep.id } })}
            />
          </View>
          <View style={styles.links}>
            <Pressable accessibilityRole="link" onPress={() => Linking.openURL(`sms:${rep.phone}`)} style={styles.link}>
              <Feather name="message-square" size={15} color={colors.brand} />
              <Text style={styles.linkText}>Text</Text>
            </Pressable>
            <Pressable accessibilityRole="link" onPress={() => Linking.openURL(`mailto:${rep.email}`)} style={styles.link}>
              <Feather name="mail" size={15} color={colors.brand} />
              <Text style={styles.linkText}>Email</Text>
            </Pressable>
          </View>
        </Panel>

        <Panel tone="lavender" style={{ padding: space.lg }}>
          <Meta style={{ textAlign: 'center' }}>Messages with {rep.name}</Meta>
          {messages.map((m) => (
            <View key={m.id} style={[styles.bubble, m.fromMe ? styles.mine : styles.theirs]}>
              <Text style={[styles.bubbleText, { color: m.fromMe ? colors.white : colors.ink }]}>{m.text}</Text>
            </View>
          ))}
          <View style={styles.composer}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={`Message ${rep.name}…`}
              placeholderTextColor={colors.stone400}
              accessibilityLabel={`Message ${rep.name}`}
              style={styles.input}
              onSubmitEditing={onSend}
              returnKeyType="send"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Send message"
              onPress={onSend}
              disabled={sending}
              style={[styles.send, sending && { opacity: 0.6 }]}>
              <Feather name="send" size={18} color={colors.white} />
            </Pressable>
          </View>
        </Panel>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  switcher: { flexDirection: 'row', gap: 6, backgroundColor: colors.brandLight, borderRadius: radius.pill, padding: 4 },
  switchChip: { flex: 1, paddingHorizontal: space.sm },
  profile: { alignItems: 'center', paddingVertical: space.xxl },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space.sm, marginTop: space.sm },
  links: { flexDirection: 'row', gap: space.xxl, marginTop: space.xs },
  link: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44 },
  linkText: { fontFamily: fonts.sansMedium, fontSize: 14, color: colors.brand },
  bubble: { maxWidth: '80%', paddingHorizontal: 14, paddingVertical: 10, borderRadius: radius.md },
  theirs: { alignSelf: 'flex-start', backgroundColor: colors.white, borderBottomLeftRadius: 4 },
  mine: { alignSelf: 'flex-end', backgroundColor: colors.brand, borderBottomRightRadius: 4 },
  bubbleText: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22 },
  composer: { flexDirection: 'row', gap: space.sm, marginTop: space.sm },
  input: {
    flex: 1,
    height: 44,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.stone100,
    backgroundColor: colors.white,
    paddingHorizontal: space.lg,
    fontFamily: fonts.sans,
    fontSize: 15,
    color: colors.ink,
  },
  send: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
