// ============================================================
// Login Screen
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '@/theme';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.subtitle}>Welcome back</Text>

      <View style={styles.content}>
        <Text style={styles.placeholder}>
          Login options are available in email-login or email-register
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing[6],
    paddingTop: spacing[10],
  },
  title: {
    ...typography.headlineLarge,
    color: colors.primary,
    marginBottom: spacing[2],
  },
  subtitle: {
    ...typography.bodyLarge,
    color: colors.onSurfaceVariant,
    marginBottom: spacing[8],
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    ...typography.bodyMedium,
    color: colors.outline,
    textAlign: 'center',
  },
});
