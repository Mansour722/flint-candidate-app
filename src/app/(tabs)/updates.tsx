import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Body, Heading, Label, Meta, Panel, Pill, Subtitle, timeAgo } from '@/components/ui';
import { getUpdates } from '@/services/api';
import type { Update } from '@/services/types';
import { space } from '@/theme/flint';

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
        </Panel>
      ))}
    </Screen>
  );
}
