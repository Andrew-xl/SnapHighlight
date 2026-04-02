// ============================================================
// Welcome Screen
// ============================================================

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, typography, spacing } from '@/theme';
import { useAuth } from '@/hooks';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { appleLogin, isLoading } = useAuth();
  const { t } = useTranslation();

  const handleAppleLogin = async () => {
    try {
      await appleLogin();
      router.replace('/(app)/capture');
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in with Apple. Please try again.');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing[10] }]}>
      {/* Logo / Brand area */}
      <View style={styles.heroSection}>
        <Text style={styles.appName}>{t('auth.welcome.title')}</Text>
        <Text style={styles.tagline}>
          {t('auth.welcome.subtitle')}
        </Text>
      </View>

      {/* Action buttons */}
      <View style={[styles.buttonSection, { paddingBottom: insets.bottom + spacing[8] }]}>
        {/* Apple Sign In */}
        <TouchableOpacity
          style={styles.appleButton}
          onPress={handleAppleLogin}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <Text style={styles.appleIcon}>🍎</Text>
          <Text style={styles.appleButtonText}>{t('auth.welcome.appleLogin')}</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Email Sign In */}
        <TouchableOpacity
          style={styles.emailButton}
          onPress={() => router.push('/(auth)/email-login')}
          activeOpacity={0.8}
        >
          <Text style={styles.emailButtonText}>{t('auth.welcome.emailLogin')}</Text>
        </TouchableOpacity>

        {/* Register */}
        <TouchableOpacity
          style={styles.registerLink}
          onPress={() => router.push('/(auth)/email-register')}
          activeOpacity={0.7}
        >
          <Text style={styles.registerText}>
            Don't have an account?{' '}
            <Text style={styles.registerHighlight}>Sign up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing[6],
  },
  heroSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appName: {
    ...typography.headlineLarge,
    color: colors.primary,
    letterSpacing: 0.5,
    marginBottom: spacing[4],
  },
  tagline: {
    ...typography.titleMedium,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 28,
  },
  buttonSection: {
    gap: spacing[4],
  },
  appleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[3],
    height: 56,
    backgroundColor: colors.primary,
    borderRadius: spacing[3],
  },
  appleIcon: {
    fontSize: 20,
  },
  appleButtonText: {
    ...typography.labelLarge,
    color: colors.onPrimary,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
    marginVertical: spacing[2],
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.outlineVariant,
  },
  dividerText: {
    ...typography.labelMedium,
    color: colors.onSurfaceVariant,
  },
  emailButton: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: spacing[3],
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: 'transparent',
  },
  emailButtonText: {
    ...typography.labelLarge,
    color: colors.primary,
  },
  registerLink: {
    alignItems: 'center',
    paddingVertical: spacing[2],
  },
  registerText: {
    ...typography.bodyMedium,
    color: colors.onSurfaceVariant,
  },
  registerHighlight: {
    color: colors.tertiary,
  },
});
