// ============================================================
// SessionContent - Session summary and bullet points
// ============================================================

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, typography, spacing, borderRadius } from '@/theme';
import { Session } from '@/types';
import { formatDate } from '@/utils/time';

interface SessionContentProps {
  session: Session;
}

export function SessionContent({ session }: SessionContentProps) {
  const bullets = session.summary
    ? [
        'Visual silence is an intentional hierarchy that allows the brain to rest.',
        'Complexity often hides in the edges; softening borders removes container fatigue.',
        'Photo stacks create a bridge between digital memory and sensory recall.',
      ]
    : ['No captures yet. Start capturing to build your session.'];

  return (
    <View style={styles.container}>
      {/* Core thought / summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summary}>{session.summary || 'Start capturing...'}</Text>
      </View>

      {/* Key points */}
      <View style={styles.bulletContainer}>
        <View style={styles.bulletHeader}>
          <Text style={styles.bulletLabel}>Key Points</Text>
        </View>
        {bullets.map((bullet, index) => (
          <View key={index} style={styles.bulletItem}>
            <Text style={styles.bulletDot}>•</Text>
            <Text style={styles.bulletText}>{bullet}</Text>
          </View>
        ))}
      </View>

      {/* Tags */}
      {session.tags && session.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {session.tags.map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Date footer */}
      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <Text style={styles.footerIcon}>📅</Text>
          <Text style={styles.footerText}>{formatDate(session.startedAt)}</Text>
        </View>
        <View style={styles.footerItem}>
          <Text style={styles.footerIcon}>📚</Text>
          <Text style={styles.footerText}>{session.captureCount} captures</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing[6],
    gap: spacing[6],
  },
  summaryContainer: {
    maxWidth: 340,
    alignSelf: 'center',
  },
  summary: {
    ...typography.titleLarge,
    color: colors.primary,
    textAlign: 'center',
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  bulletContainer: {
    backgroundColor: 'rgba(27, 27, 27, 0.6)',
    padding: spacing[6],
    borderRadius: borderRadius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    gap: spacing[4],
  },
  bulletHeader: {
    position: 'absolute',
    top: spacing[4],
    right: spacing[6],
    opacity: 0.2,
  },
  bulletLabel: {
    ...typography.labelSmall,
    color: colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.2,
  },
  bulletItem: {
    flexDirection: 'row',
    gap: spacing[4],
  },
  bulletDot: {
    color: colors.tertiary,
    fontSize: 16,
    marginTop: 2,
    flexShrink: 0,
  },
  bulletText: {
    ...typography.bodyMedium,
    color: colors.onSurfaceVariant,
    lineHeight: 22,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
    paddingTop: spacing[2],
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  tag: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    backgroundColor: colors.surfaceContainerHighest,
    borderRadius: borderRadius.full,
  },
  tagText: {
    ...typography.labelSmall,
    color: colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing[4],
    opacity: 0.4,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  footerIcon: {
    fontSize: 12,
  },
  footerText: {
    ...typography.labelSmall,
    color: colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
