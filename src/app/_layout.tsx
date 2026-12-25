import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { colors, fonts } from '../theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    [fonts.regular]: require('../../assets/fonts/rubik_regular.ttf'),
    [fonts.medium]: require('../../assets/fonts/rubik_medium.ttf'),
  });
  // If the fonts fail to load, carry on with the system font.
  const ready = loaded || error !== null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="index" />
        {/* The swipe-back gesture would compete with swiping between letters. */}
        <Stack.Screen name="letter/[id]" options={{ gestureEnabled: false }} />
      </Stack>
    </>
  );
}
