// ============================================================
// ShutterButton - Main capture button with obsidian style
// ============================================================

import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { colors, shadows } from '@/theme';

interface ShutterButtonProps {
  onPress: () => void;
  isActive?: boolean;
  size?: 'md' | 'lg';
}

export function ShutterButton({ onPress, isActive = false, size = 'lg' }: ShutterButtonProps) {
  const buttonSize = size === 'lg' ? 80 : 64;
  const innerSize = size === 'lg' ? 62 : 50;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.container,
        {
          width: buttonSize,
          height: buttonSize,
        },
      ]}
      accessibilityLabel="Capture photo"
      accessibilityRole="button"
    >
      {/* Outer ring */}
      <View
        style={[
          styles.outerRing,
          {
            width: buttonSize,
            height: buttonSize,
            borderRadius: buttonSize / 2,
          },
        ]}
      />
      {/* Inner circle */}
      <View
        style={[
          styles.innerCircle,
          {
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
            transform: [{ scale: isActive ? 0.85 : 1 }],
          },
        ]}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerRing: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: colors.primary,
    opacity: 0.3,
  },
  innerCircle: {
    backgroundColor: colors.primary,
    ...shadows.lg,
  },
});
