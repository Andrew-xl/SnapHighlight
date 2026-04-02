// ============================================================
// GalleryViewer - Full screen image viewer with thumbnails
// ============================================================

import React, { useRef, useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Text,
} from 'react-native';
import { colors, spacing, borderRadius } from '@/theme';
import { Capture } from '@/types';
import { getMockAssetByPath } from '@/constants/mockData';

interface GalleryViewerProps {
  captures: Capture[];
  initialIndex?: number;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export function GalleryViewer({ captures, initialIndex = 0 }: GalleryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<{ index: number | null }> }) => {
      if (viewableItems[0]?.index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    }
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const renderItem = ({ item }: { item: Capture }) => {
    const assetSource = getMockAssetByPath(item.originalLocalPath);

    return (
      <View style={styles.imageContainer}>
        {assetSource ? (
          <Image
            source={assetSource}
            style={styles.image}
            resizeMode="contain"
          />
        ) : (
          <View style={[styles.image, styles.imagePlaceholder]} />
        )}
      </View>
    );
  };

  const renderThumbnail = ({ item, index }: { item: Capture; index: number }) => {
    const isActive = index === currentIndex;
    const assetSource = getMockAssetByPath(item.originalLocalPath);

    return (
      <TouchableOpacity
        key={item.id}
        style={[styles.thumbnail, isActive && styles.activeThumbnail]}
        onPress={() => {
          setCurrentIndex(index);
          flatListRef.current?.scrollToIndex({ index, animated: true });
        }}
        activeOpacity={0.8}
      >
        {assetSource ? (
          <Image
            source={assetSource}
            style={[styles.thumbnailImage, !isActive && styles.thumbnailFaded]}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.thumbnailImage, styles.thumbnailFaded]} />
        )}
        {isActive && <View style={styles.activeIndicator} />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={captures}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        initialScrollIndex={initialIndex}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
      />

      {/* Thumbnail strip */}
      <View style={styles.thumbnailStrip}>
        <FlatList
          data={captures}
          renderItem={renderThumbnail}
          keyExtractor={(item) => `thumb-${item.id}`}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.thumbnailContent}
        />
      </View>

      {/* Counter */}
      <View style={styles.counter}>
        <Text style={styles.counterText}>
          {currentIndex + 1} / {captures.length}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.8,
  },
  imagePlaceholder: {
    backgroundColor: colors.surfaceContainerHigh,
  },
  thumbnailStrip: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    paddingVertical: spacing[4],
  },
  thumbnailContent: {
    paddingHorizontal: spacing[6],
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
  counter: {
    position: 'absolute',
    top: 60,
    alignSelf: 'center',
    backgroundColor: 'transparent',
  },
  counterText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.1,
    textTransform: 'uppercase',
  },
});
