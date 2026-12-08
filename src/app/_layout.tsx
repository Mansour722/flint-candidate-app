import { SNPro_400Regular, SNPro_500Medium, SNPro_600SemiBold } from '@expo-google-fonts/sn-pro';
import { STIXTwoText_400Regular } from '@expo-google-fonts/stix-two-text';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { IntroStory } from '@/components/IntroStory';
import { colors, fonts } from '@/theme/flint';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    STIXTwoText_400Regular,
    SNPro_400Regular,
    SNPro_500Medium,
    SNPro_600SemiBold,
  });
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <>
      <StatusBar style={showIntro ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerTintColor: colors.brand,
          headerTitleStyle: { fontFamily: fonts.sansMedium, color: colors.ink },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.white },
          contentStyle: { backgroundColor: colors.white },
          headerBackButtonDisplayMode: 'minimal',
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="schedule" options={{ title: 'Book a call' }} />
        <Stack.Screen name="sos" options={{ presentation: 'modal', title: 'Urgent help' }} />
      </Stack>
      {showIntro && <IntroStory onDone={() => setShowIntro(false)} />}
    </>
  );
}
