// ============================================================
// GlassPanel - Frosted glass effect container
// ============================================================

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius } from '@/theme';

interface GlassPanelProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: 'low' | 'medium' | 'high';
}

export function GlassPanel({ children, style, intensity = 'medium' }: GlassPanelProps) {
  const opacityMap = {
    low: 0.3,
    medium: 0.6,
    high: 0.8,
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: `rgba(27, 27, 27, ${opacityMap[intensity]})` },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    overflow: 'hidden',
  },
});
