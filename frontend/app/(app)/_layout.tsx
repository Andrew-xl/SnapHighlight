// ============================================================
// App Layout - Main app navigation
// ============================================================

import { Stack } from 'expo-router';
import { colors } from '@/theme';

export default function AppLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="capture" />
      <Stack.Screen name="mark/[captureId]" />
      <Stack.Screen name="timeline" />
      <Stack.Screen name="session/[sessionId]" />
      <Stack.Screen
        name="gallery/[sessionId]"
        options={{
          animation: 'slide_from_bottom',
          presentation: 'modal',
        }}
      />
    </Stack>
  );
}
