// ============================================================
// Gallery Screen - Full screen image viewer with thumbnails
// ============================================================

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
  FlatList,
  Image,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, typography, spacing, borderRadius } from '@/theme';
import { useGallery } from '@/hooks';
import { MOCK_CAPTURES, getMockAssetByPath } from '@/constants/mockData';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function GalleryScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { captures, currentIndex, goToCapture } = useGallery(sessionId || '');
  const { t } = useTranslation();

  // Use real captures if available, otherwise mock data
  const galleryCaptures = captures.length > 0
    ? captures
    : MOCK_CAPTURES.filter(c => c.sessionId === (sessionId || 'session-001')).length > 0
      ? MOCK_CAPTURES.filter(c => c.sessionId === (sessionId || 'session-001'))
      : MOCK_CAPTURES.slice(0, 4);
  const displayIndex = currentIndex < galleryCaptures.length ? currentIndex : 0;

  const handleBack = () => {
    router.back();
  };

  const renderImage = ({ item }: { item: typeof galleryCaptures[0] }) => {
    const assetSource = getMockAssetByPath(item.originalLocalPath);
    return (
      <View style={styles.imageContainer}>
        {assetSource ? (
          <Image source={assetSource} style={styles.image} resizeMode="contain" />
        ) : (
          <View style={[styles.image, { backgroundColor: colors.surfaceContainerHigh }]} />
        )}
      </View>
    );
  };

  const renderThumbnail = ({ item, index }: { item: typeof galleryCaptures[0]; index: number }) => {
    const isActive = index === displayIndex;
    const assetSource = getMockAssetByPath(item.originalLocalPath);

    return (
      <TouchableOpacity
        key={item.id}
        style={[styles.thumbnail, isActive && styles.activeThumbnail]}
        onPress={() => goToCapture(index)}
        activeOpacity={0.8}
      >
        {assetSource ? (
          <Image
            source={assetSource}
            style={[styles.thumbnailImage, !isActive && styles.thumbnailFaded]}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.thumbnailImage, styles.thumbnailFaded, { backgroundColor: colors.surfaceContainerHigh }]} />
        )}
        {isActive && <View style={styles.activeIndicator} />}
      </TouchableOpacity>
    );
  };

  const onScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);
    if (index !== currentIndex && index >= 0 && index < galleryCaptures.length) {
      goToCapture(index);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing[2] }]}>
        <TouchableOpacity onPress={handleBack} style={styles.headerButton}>
          <Text style={styles.headerIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {displayIndex + 1} {t('gallery.of')} {galleryCaptures.length}
        </Text>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerIcon}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* Image viewer */}
      <FlatList
        data={galleryCaptures}
        renderItem={renderImage}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        initialScrollIndex={displayIndex}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
      />

      {/* Gradient overlays */}
      <View style={styles.topGradient} pointerEvents="none" />
      <View style={styles.bottomGradient} pointerEvents="none" />

      {/* Thumbnail strip */}
      <View style={[styles.thumbnailContainer, { paddingBottom: insets.bottom + spacing[4] }]}>
        <FlatList
          data={galleryCaptures}
          renderItem={renderThumbnail}
          keyExtractor={item => `thumb-${item.id}`}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.thumbnailContent}
        />
      </View>

      {/* Focus reticle accent */}
      <View style={styles.reticle} pointerEvents="none">
        <View style={styles.reticleCornerTL} />
        <View style={styles.reticleCornerTR} />
        <View style={styles.reticleCornerBL} />
        <View style={styles.reticleCornerBR} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[3],
    zIndex: 10,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    fontSize: 18,
    color: colors.primary,
  },
  headerTitle: {
    ...typography.labelMedium,
    color: colors.primary,
    letterSpacing: 0.1,
    textTransform: 'uppercase',
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.85,
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 150,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    pointerEvents: 'none',
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    pointerEvents: 'none',
  },
  thumbnailContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: spacing[4],
  },
  thumbnailContent: {
    paddingHorizontal: SCREEN_WIDTH / 2 - 28,
    gap: spacing[3],
    alignItems: 'center',
  },
  thumbnail: {
    width: 48,
    height: 64,
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
    backgroundColor: colors.surfaceContainerLow,
  },
  activeThumbnail: {
    width: 56,
    height: 72,
    transform: [{ translateY: -4 }],
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  thumbnailFaded: {
    opacity: 0.4,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 4,
    left: '50%',
    marginLeft: -3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.tertiary,
  },
  reticle: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -32,
    marginLeft: -32,
    width: 64,
    height: 64,
    pointerEvents: 'none',
  },
  reticleCornerTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 12,
    height: 12,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: colors.tertiary,
    borderTopLeftRadius: 2,
    opacity: 0.3,
  },
  reticleCornerTR: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 12,
    height: 12,
    borderTopWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: colors.tertiary,
    borderTopRightRadius: 2,
    opacity: 0.3,
  },
  reticleCornerBL: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 12,
    height: 12,
    borderBottomWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: colors.tertiary,
    borderBottomLeftRadius: 2,
    opacity: 0.3,
  },
  reticleCornerBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: colors.tertiary,
    borderBottomRightRadius: 2,
    opacity: 0.3,
  },
});
