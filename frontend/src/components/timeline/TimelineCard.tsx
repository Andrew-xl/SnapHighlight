// ============================================================
// TimelineCard - Card component for timeline feed
// ============================================================

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '@/theme';
import { TimelineCard as TimelineCardType } from '@/types';
import { getMockAssetByPath } from '@/constants/mockData';

interface TimelineCardProps {
  card: TimelineCardType;
  onPress: () => void;
}

export function TimelineCard({ card, onPress }: TimelineCardProps) {
  // Resolve mock asset source
  const assetSource = getMockAssetByPath(card.coverImagePath);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Cover Image */}
      <View style={styles.imageContainer}>
        {assetSource ? (
          <Image
            source={assetSource}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>📷</Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.summary} numberOfLines={2}>
          {card.summary}
        </Text>

        <View style={styles.footer}>
          {/* Tags */}
          <View style={styles.tags}>
            {card.tags.slice(0, 2).map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Time */}
          <Text style={styles.time}>{card.timeAgo}</Text>
        </View>

        {/* Get Insight button if not analyzed */}
        {!card.hasInsight && (
          <TouchableOpacity style={styles.insightButton} activeOpacity={0.7}>
            <Text style={styles.insightIcon}>✨</Text>
            <Text style={styles.insightText}>Get insight</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing[10],
  },
  imageContainer: {
    aspectRatio: 4 / 3,
    width: '100%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerLow,
    ...shadows.md,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 40,
    opacity: 0.3,
  },
  content: {
    marginTop: spacing[3],
    gap: spacing[2],
  },
  summary: {
    ...typography.bodyLarge,
    color: colors.onSurface,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing[1],
  },
  tags: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  tag: {
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: borderRadius.sm,
  },
  tagText: {
    ...typography.labelSmall,
    color: colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  time: {
    ...typography.labelSmall,
    color: colors.outline,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  insightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    marginTop: spacing[3],
    paddingVertical: spacing[2],
  },
  insightIcon: {
    fontSize: 14,
  },
  insightText: {
    ...typography.labelMedium,
    color: colors.tertiary,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
