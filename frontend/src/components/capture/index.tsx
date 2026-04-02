// ============================================================
// AuthScreen Styles - Shared auth screen layout
// ============================================================

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing } from '@/theme';

interface AuthScreenProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

export function AuthScreen({ children, title, subtitle }: AuthScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>{children}</View>
      </KeyboardAvoidingView>
    </View>
  );
}

interface AuthTitleProps {
  children: React.ReactNode;
}

export function AuthTitle({ children }: AuthTitleProps) {
  return <View style={styles.titleContainer}>{children}</View>;
}

interface AuthInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  keyboardType?: 'default' | 'email-address' | 'numeric';
}

export function AuthInput({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  autoCapitalize = 'none',
  keyboardType = 'default',
}: AuthInputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.input}>
          {/* Placeholder - in real implementation would use TextInput */}
        </Text>
      </View>
    </View>
  );
}

interface AuthButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
}

export function AuthButton({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
}: AuthButtonProps) {
  const variantStyles = {
    primary: {
      container: styles.primaryButton,
      text: styles.primaryButtonText,
    },
    secondary: {
      container: styles.secondaryButton,
      text: styles.secondaryButtonText,
    },
    outline: {
      container: styles.outlineButton,
      text: styles.outlineButtonText,
    },
  };

  const v = variantStyles[variant];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[styles.button, v.container, disabled && styles.buttonDisabled]}
    >
      <Text style={[styles.buttonText, v.text]}>
        {loading ? 'Loading...' : title}
      </Text>
    </TouchableOpacity>
  );
}

interface AuthLinkProps {
  children: React.ReactNode;
  onPress: () => void;
}

export function AuthLink({ children, onPress }: AuthLinkProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.link}>{children}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing[6],
    justifyContent: 'center',
  },
  titleContainer: {
    marginBottom: spacing[10],
    alignItems: 'center',
  },
  inputGroup: {
    marginBottom: spacing[4],
  },
  inputLabel: {
    ...typography.labelMedium,
    color: colors.onSurfaceVariant,
    marginBottom: spacing[2],
  },
  inputContainer: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.outlineVariant,
    paddingVertical: spacing[3],
  },
  input: {
    ...typography.bodyLarge,
    color: colors.primary,
  },
  button: {
    height: 56,
    borderRadius: spacing[3],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[4],
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  primaryButtonText: {
    color: colors.onPrimary,
  },
  secondaryButton: {
    backgroundColor: colors.surfaceContainerHigh,
  },
  secondaryButtonText: {
    color: colors.primary,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  outlineButtonText: {
    color: colors.primary,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    ...typography.labelLarge,
    fontWeight: '600',
  },
  link: {
    ...typography.bodyMedium,
    color: colors.tertiary,
    textAlign: 'center',
  },
});
