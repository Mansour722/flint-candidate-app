import { Feather } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Body, Chip, Heading, Label, Meta, Panel, Subtitle } from '@/components/ui';
import {
  IMMIGRATION_FACTS,
  LEARNING_ITEMS,
  RESOURCES_CHECKED_ON,
  type ImmigrationFact,
  type LearningItem,
} from '@/data/resources';
import { colors, fonts, radius, space } from '@/theme/flint';

type Section = 'facts' | 'videos';

export default function ResourcesScreen() {
  const [section, setSection] = useState<Section>('facts');

  return (
    <Screen>
      <Panel tone="blush" style={{ paddingVertical: space.xxl }}>
        <Heading>Resources</Heading>
        <Subtitle>Facts about your path, and skills videos for your work.</Subtitle>
      </Panel>

      <View style={styles.switcher}>
        <Chip
          label="Immigration facts"
          selected={section === 'facts'}
          onPress={() => setSection('facts')}
          style={styles.switchChip}
        />
        <Chip
          label="Video library"
          selected={section === 'videos'}
          onPress={() => setSection('videos')}
          style={styles.switchChip}
        />
      </View>

      {section === 'facts' ? <Facts /> : <Library />}

      <Meta style={{ textAlign: 'center', marginTop: space.sm }}>
        Checked on {RESOURCES_CHECKED_ON}. Tap a source to read it. This is general information, not legal advice. Ask
        your Flint team about your own case.
      </Meta>
    </Screen>
  );
}

function Facts() {
  if (IMMIGRATION_FACTS.length === 0) return <Empty text="Facts are on the way." />;
  return (
    <>
      {IMMIGRATION_FACTS.map((f) => (
        <FactCard key={f.headline} fact={f} />
      ))}
    </>
  );
}

function FactCard({ fact }: { fact: ImmigrationFact }) {
  return (
    <View style={styles.fact}>
      <Text style={styles.stat}>{fact.stat}</Text>
      <Text style={styles.factHeadline}>{fact.headline}</Text>
      <Text style={styles.factDetail}>{fact.detail}</Text>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Source: ${fact.sourceName}`}
        onPress={() => Linking.openURL(fact.sourceUrl)}
        style={styles.sourceRow}>
        <Feather name="external-link" size={13} color={colors.peach100} />
        <Text style={styles.source} numberOfLines={2}>
          {fact.sourceName} · {fact.asOf}
        </Text>
      </Pressable>
    </View>
  );
}

function Library() {
  const groups = useMemo(() => {
    const map = new Map<string, LearningItem[]>();
    for (const item of LEARNING_ITEMS) map.set(item.topic, [...(map.get(item.topic) ?? []), item]);
    return [...map.entries()];
  }, []);

  if (groups.length === 0) return <Empty text="Videos are on the way." />;
  return (
    <>
      {groups.map(([topic, items]) => (
        <Panel key={topic} tone="lavender" style={{ padding: space.md, gap: space.sm }}>
          <Label style={{ fontSize: 15, paddingHorizontal: space.xs, paddingTop: space.xs }}>{topic}</Label>
          {items.map((item) => (
            <LearningCard key={item.url} item={item} />
          ))}
        </Panel>
      ))}
    </>
  );
}

function LearningCard({ item }: { item: LearningItem }) {
  const isVideo = item.type === 'video' && !!item.youtubeId;
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${isVideo ? 'Watch' : 'Read'}: ${item.title}, from ${item.source}`}
      onPress={() => Linking.openURL(item.url)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}>
      {isVideo ? (
        <View style={styles.thumbWrap}>
          <Image
            source={{ uri: `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg` }}
            style={styles.thumb}
            accessibilityIgnoresInvertColors
          />
          <View style={styles.play}>
            <Feather name="play" size={18} color={colors.white} />
          </View>
          {!!item.durationText && <Text style={styles.duration}>{item.durationText}</Text>}
        </View>
      ) : (
        <View style={[styles.thumbWrap, styles.articleThumb]}>
          <Feather name="book-open" size={26} color={colors.brand} />
        </View>
      )}
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={styles.cardTitle} numberOfLines={3}>
          {item.title}
        </Text>
        <Meta>
          {item.source} · {isVideo ? 'Video' : 'Article'}
        </Meta>
        <Body style={{ fontSize: 13, lineHeight: 18 }} numberOfLines={3}>
          {item.why}
        </Body>
      </View>
    </Pressable>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <Panel tone="lavender" style={{ alignItems: 'center' }}>
      <Body>{text}</Body>
    </Panel>
  );
}

const styles = StyleSheet.create({
  switcher: { flexDirection: 'row', gap: 6, backgroundColor: colors.brandLight, borderRadius: radius.pill, padding: 4 },
  switchChip: { flex: 1, paddingHorizontal: space.sm },
  fact: {
    backgroundColor: colors.brand,
    borderRadius: radius.panel,
    padding: space.xxl,
    gap: space.sm,
  },
  stat: { fontFamily: fonts.serif, fontSize: 56, lineHeight: 62, letterSpacing: -1.2, color: colors.white },
  factHeadline: { fontFamily: fonts.serif, fontSize: 22, lineHeight: 28, color: colors.white },
  factDetail: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: 'rgba(255,255,255,0.82)' },
  sourceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 36, marginTop: space.xs },
  source: { flex: 1, fontFamily: fonts.sansMedium, fontSize: 12, color: colors.peach100 },
  card: {
    flexDirection: 'row',
    gap: space.md,
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: space.md,
  },
  thumbWrap: {
    width: 120,
    height: 80,
    borderRadius: radius.sm,
    overflow: 'hidden',
    backgroundColor: colors.stone50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  articleThumb: { backgroundColor: colors.blush },
  thumb: { position: 'absolute', width: 120, height: 90, top: -5 },
  play: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(15,14,23,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  duration: {
    position: 'absolute',
    right: 4,
    bottom: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    backgroundColor: 'rgba(15,14,23,0.75)',
    color: colors.white,
    fontFamily: fonts.sansMedium,
    fontSize: 11,
  },
  cardTitle: { fontFamily: fonts.sansMedium, fontSize: 15, lineHeight: 20, color: colors.ink },
});
