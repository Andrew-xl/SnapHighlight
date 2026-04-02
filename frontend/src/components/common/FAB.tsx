// ============================================================
// FAB - Floating Action Button
// ============================================================

import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { colors, shadows, borderRadius } from '@/theme';

interface FABProps {
  icon: string;
  onPress: () => void;
  size?: 'md' | 'lg';
  position?: 'bottomRight' | 'bottomCenter';
}

export function FAB({ icon, onPress, size = 'md', position = 'bottomRight' }: FABProps) {
  const buttonSize = size === 'lg' ? 72 : 56;

  const positionStyles = {
    bottomRight: {
      position: 'absolute' as const,
      right: 32,
      bottom: 100,
    },
    bottomCenter: {
      position: 'absolute' as const,
      alignSelf: 'center' as const,
      bottom: 100,
    },
  };

  const posStyle = positionStyles[position];
  const containerStyle = {
    ...styles.container,
    width: buttonSize,
    height: buttonSize,
    borderRadius: buttonSize / 2,
    ...posStyle,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={containerStyle}
      accessibilityLabel="Open camera"
      accessibilityRole="button"
    >
      <View style={styles.iconContainer}>
        <View style={styles.icon} />
      </View>
      {/* Polish magnesium effect - radial gradient overlay */}
      <View style={styles.shineOverlay} pointerEvents="none" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.lg,
  },
  iconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.onPrimary,
  },
  shineOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 9999,
    backgroundColor: 'transparent',
  },
});
