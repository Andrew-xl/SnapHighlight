// ============================================================
// Capture Screen - Full screen camera
// ============================================================

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CaptureCamera } from '@/components/capture/CaptureCamera';
import { colors } from '@/theme';

export default function CaptureScreen() {
  return (
    <View style={styles.container}>
      <CaptureCamera />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
