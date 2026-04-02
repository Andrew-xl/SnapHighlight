// ============================================================
// PhotoStack - Realistic stacked photos for Session page
// ============================================================

import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, borderRadius, shadows } from '@/theme';
import { Capture } from '@/types';
import { getMockAssetByPath } from '@/constants/mockData';

interface PhotoStackProps {
  captures: Capture[];
  onPress?: () => void;
}

export function PhotoStack({ captures, onPress }: PhotoStackProps) {
  const displayCaptures = captures.slice(0, 4);
  const baseWidth = 220;
  const baseHeight = 280;

  // Stack transforms
  const transforms = [
    { rotate: '1deg', translateX: 0, translateY: 0, zIndex: 4 },
    { rotate: '-5deg', translateX: -24, translateY: -8, zIndex: 3 },
    { rotate: '4deg', translateX: 16, translateY: 12, zIndex: 2 },
    { rotate: '-2deg', translateX: 8, translateY: -16, zIndex: 1 },
  ];

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.95}
    >
      <View style={styles.stackContainer}>
        {displayCaptures.map((capture, index) => {
          const transform = transforms[index] || transforms[0];
          const isTop = index === 0;
          const assetSource = getMockAssetByPath(capture.originalLocalPath);

          return (
            <View
              key={capture.id}
              style={[
                styles.photoWrapper,
                {
                  width: baseWidth,
                  height: baseHeight,
                  transform: [
                    { rotate: transform.rotate },
                    { translateX: transform.translateX },
                    { translateY: transform.translateY },
                  ],
                  zIndex: transform.zIndex,
                },
              ]}
            >
              {assetSource ? (
                <Image
                  source={assetSource}
                  style={[styles.photo, !isTop && styles.photoFaded]}
                  resizeMode="cover"
                />
              ) : (
                <View style={[styles.photo, !isTop && styles.photoFaded, styles.photoPlaceholder]} />
              )}
            </View>
          );
        })}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 320,
    marginVertical: 24,
  },
  stackContainer: {
    width: 240,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoWrapper: {
    position: 'absolute',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerHighest,
    ...shadows.photo,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoFaded: {
    opacity: 0.6,
  },
  photoPlaceholder: {
    backgroundColor: colors.surfaceContainerHigh,
  },
});
