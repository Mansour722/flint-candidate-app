import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { type ReactNode } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FlintLogo } from '@/components/FlintLogo';
import { colors, fonts, radius, space } from '@/theme/flint';

/** Top bar on every tab: Flint logo on the left, the SOS button on the right. */
export function AppHeader() {
  return (
    <View style={styles.header}>
      <Pressable accessibilityRole="button" accessibilityLabel="Go home" onPress={() => router.navigate('/')}>
        <FlintLogo height={26} />
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="SOS, request an urgent call"
        onPress={() => router.push('/sos')}
        style={({ pressed }) => [styles.sos, pressed && { opacity: 0.85 }]}>
        <Feather name="phone-call" size={15} color={colors.white} />
        <Text style={styles.sosText}>SOS</Text>
      </Pressable>
    </View>
  );
}

/** Standard scrolling page with the Flint header. */
export function Screen({
  children,
  header = true,
  refreshing,
  onRefresh,
}: {
  children: ReactNode;
  header?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}) {
  return (
    <SafeAreaView edges={header ? ['top'] : []} style={styles.safe}>
      {header && <AppHeader />}
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={colors.brand} />
          ) : undefined
        }>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.xl,
    paddingTop: space.sm,
    paddingBottom: space.md,
  },
  sos: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 44,
    paddingHorizontal: 18,
    borderRadius: radius.pill,
    backgroundColor: colors.rose,
  },
  sosText: { fontFamily: fonts.sansSemiBold, fontSize: 14, color: colors.white, letterSpacing: 0.5 },
  content: { paddingHorizontal: space.lg, paddingBottom: space.xxxl, gap: space.sm },
});
