// ============================================================
// Email Login Screen
// ============================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, typography, spacing } from '@/theme';
import { useAuth } from '@/hooks';

export default function EmailLoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { login } = useAuth();
  const { t } = useTranslation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email) {
      Alert.alert('Error', t('auth.login.errors.invalidEmail'));
      return;
    }
    if (!password) {
      Alert.alert('Error', t('auth.login.errors.emptyPassword'));
      return;
    }

    try {
      setIsLoading(true);
      await login(email, password);
      router.replace('/(app)/capture');
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t('auth.login.button')}</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.heading}>{t('auth.login.title')}</Text>
        <Text style={styles.subheading}>
          {t('auth.login.subtitle')}
        </Text>

        {/* Email Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('auth.login.emailPlaceholder')}</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={colors.outline}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('auth.login.passwordPlaceholder')}</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor={colors.outline}
            secureTextEntry
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
          onPress={handleLogin}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>
            {isLoading ? t('common.loading') : t('auth.login.button')}
          </Text>
        </TouchableOpacity>

        {/* Forgot Password */}
        <TouchableOpacity style={styles.forgotButton}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      {/* Register Link */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing[4] }]}>
        <Text style={styles.footerText}>
          {t('auth.login.noAccount')}{' '}
          <Text
            style={styles.link}
            onPress={() => router.replace('/(auth)/email-register')}
          >
            {t('auth.login.signUp')}
          </Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing[6],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing[4],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: colors.primary,
  },
  title: {
    ...typography.titleMedium,
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.1,
  },
  placeholder: {
    width: 40,
  },
  form: {
    flex: 1,
    paddingTop: spacing[10],
  },
  heading: {
    ...typography.headlineMedium,
    color: colors.primary,
    marginBottom: spacing[2],
  },
  subheading: {
    ...typography.bodyMedium,
    color: colors.onSurfaceVariant,
    marginBottom: spacing[8],
  },
  inputGroup: {
    marginBottom: spacing[5],
  },
  label: {
    ...typography.labelMedium,
    color: colors.onSurfaceVariant,
    marginBottom: spacing[2],
  },
  input: {
    ...typography.bodyLarge,
    color: colors.primary,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.outlineVariant,
    paddingVertical: spacing[3],
  },
  submitButton: {
    height: 56,
    backgroundColor: colors.primary,
    borderRadius: spacing[3],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing[6],
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    ...typography.labelLarge,
    color: colors.onPrimary,
    fontWeight: '600',
  },
  forgotButton: {
    alignSelf: 'center',
    marginTop: spacing[4],
    paddingVertical: spacing[2],
  },
  forgotText: {
    ...typography.bodyMedium,
    color: colors.tertiary,
  },
  footer: {
    alignItems: 'center',
    paddingTop: spacing[6],
  },
  footerText: {
    ...typography.bodyMedium,
    color: colors.onSurfaceVariant,
  },
  link: {
    color: colors.tertiary,
  },
});
