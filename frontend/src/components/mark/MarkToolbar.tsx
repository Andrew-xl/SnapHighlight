// ============================================================
// MarkToolbar - Bottom toolbar for mark page
// ============================================================

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, borderRadius } from '@/theme';
import { useCaptureStore } from '@/store';

interface MarkToolbarProps {
  onClose?: () => void;
  onComplete?: () => void;
}

export function MarkToolbar({ onClose, onComplete }: MarkToolbarProps) {
  const insets = useSafeAreaInsets();
  const { strokes, undoLastStroke } = useCaptureStore();
  const canUndo = strokes.length > 0;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + spacing[4] }]}>
      <View style={styles.toolbar}>
        {/* Pen tool - always active in MVP */}
        <TouchableOpacity
          style={[styles.toolButton, styles.activeTool]}
          activeOpacity={0.8}
        >
          <Text style={styles.toolIcon}>✏️</Text>
        </TouchableOpacity>

        {/* Undo */}
        <TouchableOpacity
          style={[styles.toolButton, !canUndo && styles.disabledButton]}
          onPress={undoLastStroke}
          disabled={!canUndo}
          activeOpacity={0.8}
        >
          <Text style={[styles.toolIcon, !canUndo && styles.disabledIcon]}>↩️</Text>
        </TouchableOpacity>

        {/* Complete / Done */}
        <TouchableOpacity
          style={styles.completeButton}
          onPress={onComplete}
          activeOpacity={0.8}
        >
          <Text style={styles.checkIcon}>✓</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing[6],
    paddingTop: spacing[4],
    backgroundColor: 'transparent',
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing[6],
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[6],
    backgroundColor: 'rgba(38, 38, 38, 0.6)',
    borderRadius: borderRadius.full,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  toolButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  activeTool: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    transform: [{ scale: 1.1 }],
  },
  disabledButton: {
    opacity: 0.4,
  },
  disabledIcon: {
    opacity: 0.4,
  },
  toolIcon: {
    fontSize: 24,
  },
  completeButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  checkIcon: {
    fontSize: 32,
    color: colors.primary,
  },
});
