import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Body, Button, Card, Chip, Heading, Label, Meta, Panel, Pill, Subtitle, timeAgo } from '@/components/ui';
import { getSentDocuments, uploadDocument } from '@/services/api';
import type { DocumentType, SentDocument } from '@/services/types';
import { colors, fonts, radius, space } from '@/theme/flint';

const TYPES: DocumentType[] = ['Write-up', 'License', 'Pay stub', 'Other'];

export default function DocumentsScreen() {
  const [type, setType] = useState<DocumentType>('Write-up');
  const [photo, setPhoto] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [justSent, setJustSent] = useState(false);
  const [history, setHistory] = useState<SentDocument[]>([]);

  useEffect(() => {
    getSentDocuments().then(setHistory);
  }, []);

  async function takePhoto() {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Camera is off', 'Turn on camera access for Flint in Settings, or choose a photo instead.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  }

  async function choosePhoto() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  }

  async function send() {
    if (!photo) return;
    setSending(true);
    try {
      const doc = await uploadDocument({ photoUri: photo, type, note: note.trim() || undefined });
      setHistory((h) => [doc, ...h]);
      setPhoto(null);
      setNote('');
      setJustSent(true);
    } catch {
      Alert.alert('Could not send', 'Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <Screen>
      <Panel tone="blush" style={{ paddingVertical: space.xxl }}>
        <Heading>Send us a document</Heading>
        <Subtitle>Snap a photo. We'll get it in seconds, safely.</Subtitle>
      </Panel>

      <Panel tone="lavender" style={{ padding: space.lg, gap: space.md }}>
        {justSent ? (
          <Card style={{ alignItems: 'center' }}>
            <Feather name="check-circle" size={32} color={colors.success} />
            <Label>Sent. Your rep has it.</Label>
            <Body style={{ textAlign: 'center' }}>They'll reach out if they need anything else.</Body>
            <Button title="Send another" variant="secondary" onPress={() => setJustSent(false)} />
          </Card>
        ) : (
          <>
            <Label style={{ fontSize: 14 }}>What is it?</Label>
            <View style={styles.chips}>
              {TYPES.map((t) => (
                <Chip key={t} label={t} selected={t === type} onPress={() => setType(t)} />
              ))}
            </View>

            {photo ? (
              <View style={{ gap: space.md }}>
                <Image source={{ uri: photo }} style={styles.preview} accessibilityLabel={`Photo of ${type}`} />
                <Pressable onPress={() => setPhoto(null)} accessibilityRole="button" style={styles.retake}>
                  <Text style={styles.retakeText}>Retake photo</Text>
                </Pressable>
                <Text style={styles.noteLabel}>Add a note (optional)</Text>
                <TextInput
                  value={note}
                  onChangeText={setNote}
                  placeholder="e.g. Write-up from my manager today"
                  placeholderTextColor={colors.stone400}
                  accessibilityLabel="Add a note"
                  style={styles.input}
                />
                <Button title="Send to Flint" onPress={send} loading={sending} />
              </View>
            ) : (
              <>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Take a photo"
                  onPress={takePhoto}
                  style={({ pressed }) => [styles.camera, pressed && { backgroundColor: colors.blush }]}>
                  <Feather name="camera" size={36} color={colors.brand} />
                  <Text style={styles.cameraText}>Tap to take a photo</Text>
                </Pressable>
                <Button title="Choose from photos" variant="secondary" onPress={choosePhoto} />
              </>
            )}
          </>
        )}
      </Panel>

      {history.length > 0 && (
        <Card style={{ gap: 0, paddingVertical: space.sm }}>
          <Label style={{ fontSize: 14, paddingVertical: space.sm }}>Recently sent</Label>
          {history.map((d) => (
            <View key={d.id} style={styles.historyRow}>
              <View>
                <Text style={styles.historyTitle}>{d.type}</Text>
                <Meta>{timeAgo(d.sentAt)}</Meta>
              </View>
              <Pill label={d.status} tone={d.status === 'Reviewed' ? 'success' : 'brand'} />
            </View>
          ))}
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  camera: {
    height: 168,
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.brandFocus,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  cameraText: { fontFamily: fonts.sansMedium, fontSize: 15, color: colors.brand },
  preview: { width: '100%', height: 240, borderRadius: radius.card, backgroundColor: colors.white },
  retake: { alignSelf: 'flex-start', minHeight: 32, justifyContent: 'center' },
  retakeText: { fontFamily: fonts.sansMedium, fontSize: 14, color: colors.brand },
  noteLabel: { fontFamily: fonts.sans, fontSize: 12, color: colors.subtle },
  input: {
    height: 48,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.stone100,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    fontFamily: fonts.sans,
    fontSize: 15,
    color: colors.ink,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: space.md,
    borderTopWidth: 1,
    borderTopColor: colors.stone50,
  },
  historyTitle: { fontFamily: fonts.sans, fontSize: 15, color: colors.ink },
});
