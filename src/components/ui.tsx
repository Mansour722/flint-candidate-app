/**
 * Small building blocks that follow the Flint design system.
 * Screens are built only from these, so the look stays consistent.
 */
import { type ReactNode } from 'react';
import {
  ActivityIndicator,
  Image,
  type ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { colors, fonts, radius, space } from '@/theme/flint';

type TextProps = { children: ReactNode; style?: StyleProp<TextStyle>; numberOfLines?: number };

/** Serif headline (STIX Two Text, never bold). */
export function Heading({ children, style, size = 28 }: TextProps & { size?: number }) {
  return (
    <Text
      accessibilityRole="header"
      style={[
        { fontFamily: fonts.serif, fontSize: size, lineHeight: size * 1.28, letterSpacing: -size * 0.02, color: colors.ink },
        style,
      ]}>
      {children}
    </Text>
  );
}

/** Purple-80% line under a heading. */
export function Subtitle({ children, style }: TextProps) {
  return <Text style={[styles.subtitle, style]}>{children}</Text>;
}

/** Grey body copy. */
export function Body({ children, style, numberOfLines }: TextProps) {
  return (
    <Text numberOfLines={numberOfLines} style={[styles.body, style]}>
      {children}
    </Text>
  );
}

/** Ink label / card title. */
export function Label({ children, style }: TextProps) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

/** Small grey meta text (dates). */
export function Meta({ children, style }: TextProps) {
  return <Text style={[styles.meta, style]}>{children}</Text>;
}

/** Rounded tinted panel. */
export function Panel({
  children,
  tone = 'lavender',
  style,
}: {
  children: ReactNode;
  tone?: 'blush' | 'cream' | 'lavender' | 'white';
  style?: StyleProp<ViewStyle>;
}) {
  const bg = { blush: colors.blush, cream: colors.cream, lavender: colors.brandLight, white: colors.white }[tone];
  return <View style={[styles.panel, { backgroundColor: bg }, style]}>{children}</View>;
}

/** White card that sits on a panel. */
export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  icon,
  style,
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  loading?: boolean;
  disabled?: boolean;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const primary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.buttonPrimary : styles.buttonSecondary,
        (disabled || loading) && { opacity: 0.6 },
        pressed && { transform: [{ scale: 0.98 }], opacity: 0.9 },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={primary ? colors.white : colors.brand} />
      ) : (
        <>
          {icon}
          <Text style={[styles.buttonText, { color: primary ? colors.white : colors.ink }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

/** Selectable pill (days, times, document types). */
export function Chip({
  label,
  selected,
  onPress,
  style,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, { backgroundColor: selected ? colors.brand : colors.white }, style]}>
      <Text style={[styles.chipText, { color: selected ? colors.white : colors.ink }]}>{label}</Text>
    </Pressable>
  );
}

/** Small status pill. */
export function Pill({ label, tone }: { label: string; tone: 'success' | 'warning' | 'brand' | 'danger' }) {
  const map = {
    success: [colors.successBg, colors.success],
    warning: [colors.warningBg, colors.warning],
    brand: [colors.brandLight, colors.brand],
    danger: [colors.rose, colors.white],
  } as const;
  const [bg, fg] = map[tone];
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      <Text style={[styles.pillText, { color: fg }]}>{label}</Text>
    </View>
  );
}

export function Avatar({ initials, photo, size = 48 }: { initials: string; photo?: ImageSourcePropType; size?: number }) {
  if (photo) {
    return (
      <Image
        source={photo}
        accessibilityIgnoresInvertColors
        style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.peach100 }}
      />
    );
  }
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.peach100,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{ fontFamily: fonts.sansMedium, fontSize: size * 0.33, color: colors.brand }}>{initials}</Text>
    </View>
  );
}

export function timeAgo(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days === 1) return 'Yesterday';
  return new Date(iso).toLocaleDateString([], { month: 'short', day: 'numeric' });
}

const styles = StyleSheet.create({
  subtitle: { fontFamily: fonts.sans, fontSize: 16, lineHeight: 24, color: colors.brand80 },
  body: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: colors.subtle },
  label: { fontFamily: fonts.sansMedium, fontSize: 16, lineHeight: 22, color: colors.ink },
  meta: { fontFamily: fonts.sans, fontSize: 12, lineHeight: 16, color: colors.stone500 },
  panel: { borderRadius: radius.panel, padding: space.xl, gap: space.sm },
  card: { backgroundColor: colors.white, borderRadius: radius.card, padding: space.xl, gap: space.md },
  button: {
    minHeight: 48,
    paddingHorizontal: space.xl,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: space.sm,
  },
  buttonPrimary: { backgroundColor: colors.brand, borderWidth: 1, borderColor: colors.brand },
  buttonSecondary: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.stone50 },
  buttonText: { fontFamily: fonts.sansMedium, fontSize: 15 },
  chip: { minHeight: 44, paddingHorizontal: space.lg, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  chipText: { fontFamily: fonts.sansMedium, fontSize: 14 },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill, alignSelf: 'flex-start' },
  pillText: { fontFamily: fonts.sansMedium, fontSize: 12 },
});
