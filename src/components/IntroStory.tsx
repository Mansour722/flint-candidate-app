/**
 * "Lock in" intro: three full-screen slides that play when the app opens.
 * Auto-advances (like stories), tap the right side to go forward, the left
 * side to go back, or "Skip". Calls onDone when finished.
 */
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import { FlintLogo } from '@/components/FlintLogo';
import { colors, fonts, radius, space } from '@/theme/flint';

type Slide = { stat?: string; eyebrow: string; title: string; line: string };

// Copy from Flint. Re-check figures each year (sources noted per slide).
const SLIDES: Slide[] = [
  {
    eyebrow: 'Your job. Your future.',
    title: 'Stay committed.\nStay connected.\nProtect your progress.',
    line: '',
  },
  {
    // Source: DOJ EOIR "Asylum Decisions", FY 2026 (data generated Oct 22, 2026):
    // 9,479 grants / (9,479 grants + 134,149 denials) = 6.6%.
    stat: '6.6%',
    eyebrow: 'Asylum approval rate in immigration court, 2026',
    title: 'You have secured an additional pathway.',
    line: 'Make it count.',
  },
  {
    stat: '10,000',
    eyebrow: 'EB-3 other worker visas annually',
    title: 'Your sponsorship is a valuable opportunity.',
    line: 'Take pride in it.',
  },
];

const SLIDE_MS = 4000;

export function IntroStory({ onDone }: { onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(16)).current;
  const progress = useRef(new Animated.Value(0)).current;
  const out = useRef(new Animated.Value(1)).current;
  const { width } = useWindowDimensions();

  function finish() {
    Animated.timing(out, { toValue: 0, duration: 350, useNativeDriver: true }).start(() => onDone());
  }

  function go(next: number) {
    if (next >= SLIDES.length) return finish();
    setIndex(Math.max(0, next));
  }

  useEffect(() => {
    fade.setValue(0);
    rise.setValue(16);
    progress.setValue(0);
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 600, easing: Easing.bezier(0.16, 1, 0.3, 1), useNativeDriver: true }),
      Animated.timing(rise, { toValue: 0, duration: 600, easing: Easing.bezier(0.16, 1, 0.3, 1), useNativeDriver: true }),
    ]).start();
    const bar = Animated.timing(progress, { toValue: 1, duration: SLIDE_MS, easing: Easing.linear, useNativeDriver: false });
    bar.start(({ finished }) => {
      if (finished) go(index + 1);
    });
    return () => bar.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const slide = SLIDES[index];
  const ring = width * 1.1;

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.root, { opacity: out }]}>
      {/* Signature gradient ring, bleeding off the bottom-right corner */}
      <View pointerEvents="none" style={{ position: 'absolute', right: -ring * 0.45, bottom: -ring * 0.4 }}>
        <Svg width={ring} height={ring} viewBox="0 0 100 100">
          <Defs>
            <LinearGradient id="ring" x1="1" y1="1" x2="0" y2="0">
              <Stop offset="0" stopColor="#2d226a" />
              <Stop offset="0.3" stopColor="#7d59c5" />
              <Stop offset="0.6" stopColor="#a957ae" />
              <Stop offset="0.8" stopColor="#e1547a" />
              <Stop offset="1" stopColor="#f8505a" />
            </LinearGradient>
          </Defs>
          <Circle cx="50" cy="50" r="40" stroke="url(#ring)" strokeWidth="11" fill="none" opacity={0.85} />
        </Svg>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        {/* Progress bars */}
        <View style={styles.bars}>
          {SLIDES.map((_, i) => (
            <View key={i} style={styles.track}>
              <Animated.View
                style={[
                  styles.fill,
                  {
                    width:
                      i < index
                        ? '100%'
                        : i === index
                          ? progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] })
                          : '0%',
                  },
                ]}
              />
            </View>
          ))}
        </View>

        <View style={styles.top}>
          <FlintLogo height={30} color={colors.white} />
          <Pressable accessibilityRole="button" accessibilityLabel="Skip intro" onPress={finish} hitSlop={12}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        </View>

        {/* Tap zones: left = back, right = next */}
        <View style={styles.body}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Previous"
            style={styles.tapLeft}
            onPress={() => go(index - 1)}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Next"
            style={styles.tapRight}
            onPress={() => go(index + 1)}
          />
          <Animated.View
            pointerEvents="none"
            style={[styles.content, { opacity: fade, transform: [{ translateY: rise }] }]}>
            {slide.stat && <Text style={styles.stat}>{slide.stat}</Text>}
            <Text style={styles.eyebrow}>{slide.eyebrow}</Text>
            <Text style={styles.title}>{slide.title}</Text>
            {!!slide.line && <Text style={styles.line}>{slide.line}</Text>}
          </Animated.View>
        </View>

        {index === SLIDES.length - 1 && (
          <Animated.View style={[styles.footer, { opacity: fade }]}>
            <Pressable
              accessibilityRole="button"
              onPress={finish}
              style={({ pressed }) => [styles.cta, pressed && { transform: [{ scale: 0.98 }] }]}>
              <Text style={styles.ctaText}>I'm ready</Text>
            </Pressable>
          </Animated.View>
        )}
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { backgroundColor: colors.brand, zIndex: 100, overflow: 'hidden' },
  bars: { flexDirection: 'row', gap: 6, paddingHorizontal: space.xl, paddingTop: space.sm },
  track: { flex: 1, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.25)', overflow: 'hidden' },
  fill: { height: 3, backgroundColor: colors.white },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: space.xl,
    paddingTop: space.xl,
  },
  skip: { fontFamily: fonts.sansMedium, fontSize: 15, color: 'rgba(255,255,255,0.8)' },
  body: { flex: 1, justifyContent: 'center' },
  tapLeft: { position: 'absolute', left: 0, top: 0, bottom: 0, width: '35%', zIndex: 2 },
  tapRight: { position: 'absolute', right: 0, top: 0, bottom: 0, width: '65%', zIndex: 2 },
  content: { paddingHorizontal: space.xxl + 4, gap: space.lg, marginTop: -40 },
  stat: { fontFamily: fonts.serif, fontSize: 96, lineHeight: 100, letterSpacing: -2, color: colors.white },
  eyebrow: {
    fontFamily: fonts.sansMedium,
    fontSize: 14,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.peach100,
  },
  title: { fontFamily: fonts.serif, fontSize: 34, lineHeight: 42, letterSpacing: -0.7, color: colors.white },
  line: { fontFamily: fonts.sans, fontSize: 18, lineHeight: 28, color: 'rgba(255,255,255,0.8)' },
  footer: { paddingHorizontal: space.xl, paddingBottom: space.xl },
  cta: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: { fontFamily: fonts.sansMedium, fontSize: 16, color: colors.ink },
});
