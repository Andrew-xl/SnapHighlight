// ============================================================
// IconButton - Icon-only button with touch feedback
// ============================================================

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius } from '@/theme';

interface IconButtonProps {
  icon: string;
  onPress: () => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'ghost';
  style?: ViewStyle;
  disabled?: boolean;
  label?: string;
}

// Using Material Symbols approach - in real app would use a proper icon library
export function IconButton({
  icon,
  onPress,
  size = 'md',
  variant = 'default',
  style,
  disabled = false,
  label,
}: IconButtonProps) {
  const sizeMap = {
    sm: { container: 36, icon: 20 },
    md: { container: 48, icon: 24 },
    lg: { container: 64, icon: 32 },
  };

  const variantStyles = {
    default: {
      container: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
      },
      icon: colors.primary,
    },
    primary: {
      container: {
        backgroundColor: colors.primary,
      },
      icon: colors.onPrimary,
    },
    ghost: {
      container: {
        backgroundColor: 'transparent',
      },
      icon: colors.primary,
    },
  };

  const s = sizeMap[size];
  const v = variantStyles[variant];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.container,
        {
          width: s.container,
          height: s.container,
          ...v.container,
        },
        disabled && styles.disabled,
        style,
      ]}
      accessibilityLabel={label}
      accessibilityRole="button"
    >
      <Text
        style={[
          styles.icon,
          {
            fontSize: s.icon,
            color: v.icon,
          },
        ]}
      >
        {icon}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontWeight: '300',
  },
  disabled: {
    opacity: 0.4,
  },
});
