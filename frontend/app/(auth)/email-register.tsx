// ============================================================
// Email Register Screen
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
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, typography, spacing } from '@/theme';
import { useAuth } from '@/hooks';

export default function EmailRegisterScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { register } = useAuth();
  const { t } = useTranslation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', t('auth.register.errors.fillAllFields', 'Please fill in all fields'));
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', t('auth.register.errors.shortPassword'));
      return;
    }

    try {
      setIsLoading(true);
      await register(email, password, name);
      router.replace('/(app)/capture');
    } catch (error) {
      Alert.alert('Error', 'Failed to create account. Please try again.');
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
        <Text style={styles.title}>{t('auth.register.button')}</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.heading}>{t('auth.register.title')}</Text>
        <Text style={styles.subheading}>
          {t('auth.register.subtitle')}
        </Text>

        {/* Name Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('auth.register.namePlaceholder')}</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={colors.outline}
            autoCapitalize="words"
          />
        </View>

        {/* Email Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>{t('auth.register.emailPlaceholder')}</Text>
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
          <Text style={styles.label}>{t('auth.register.passwordPlaceholder')}</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Min 6 characters"
            placeholderTextColor={colors.outline}
            secureTextEntry
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
          onPress={handleRegister}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>
            {isLoading ? t('common.loading') : t('auth.register.button')}
          </Text>
        </TouchableOpacity>

        {/* Terms */}
        <Text style={styles.terms}>
          By signing up, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>

      {/* Login Link */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing[4] }]}>
        <Text style={styles.footerText}>
          {t('auth.register.hasAccount')}{' '}
          <Text
            style={styles.link}
            onPress={() => router.replace('/(auth)/email-login')}
          >
            {t('auth.register.signIn')}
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
  terms: {
    ...typography.bodySmall,
    color: colors.outline,
    textAlign: 'center',
    marginTop: spacing[4],
    paddingHorizontal: spacing[4],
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
