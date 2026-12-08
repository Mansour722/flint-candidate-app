import { useCallback, useEffect, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { Linking, Pressable, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Body, Heading, Label, Meta, Panel, Pill, Subtitle, timeAgo } from '@/components/ui';
import { getUpdates } from '@/services/api';
import type { Update } from '@/services/types';
import { colors, fonts, space } from '@/theme/flint';

export default function UpdatesScreen() {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setRefreshing(true);
    setUpdates(await getUpdates());
    setRefreshing(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Screen refreshing={refreshing} onRefresh={load}>
      <Panel tone="blush" style={{ paddingVertical: space.xxl }}>
        <Heading>Updates from Flint</Heading>
        <Subtitle>News, reminders and anything you need to know.</Subtitle>
      </Panel>

      {updates.map((u) => (
        <Panel key={u.id} tone={u.important ? 'cream' : 'lavender'}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
            {u.important && <Pill label="Important" tone="warning" />}
            <Meta>{timeAgo(u.sentAt)}</Meta>
          </View>
          {u.important ? <Heading size={20}>{u.title}</Heading> : <Label style={{ fontSize: 17 }}>{u.title}</Label>}
          <Body>{u.body}</Body>
          {u.link && (
            <Pressable
              accessibilityRole="link"
              onPress={() => Linking.openURL(u.link!.url)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44 }}>
              <Text style={{ fontFamily: fonts.sansMedium, fontSize: 15, color: colors.brand }}>{u.link.label}</Text>
              <Feather name="arrow-up-right" size={16} color={colors.brand} />
            </Pressable>
          )}
        </Panel>
      ))}
    </Screen>
  );
}
