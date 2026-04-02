// ============================================================
// Image Utilities
// ============================================================

import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const getScreenDimensions = () => ({
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
});

// Get the path to mock images directory
export function getMockImagePath(filename: string): string {
  // This would be the path when running in the app
  // For development, we reference via require() or asset registry
  return filename;
}

// Calculate image dimensions to fit within bounds while maintaining aspect ratio
export function calculateImageFit(
  imageWidth: number,
  imageHeight: number,
  containerWidth: number,
  containerHeight: number
): { width: number; height: number; scale: number } {
  const aspectRatio = imageWidth / imageHeight;
  const containerAspect = containerWidth / containerHeight;

  let width: number;
  let height: number;

  if (aspectRatio > containerAspect) {
    // Image is wider than container
    width = containerWidth;
    height = containerWidth / aspectRatio;
  } else {
    // Image is taller than container
    height = containerHeight;
    width = containerHeight * aspectRatio;
  }

  return {
    width,
    height,
    scale: width / imageWidth,
  };
}

// Generate photo stack transforms for Session page
export function generatePhotoStackTransforms(
  index: number,
  totalPhotos: number,
  baseWidth: number,
  baseHeight: number
): { rotate: string; translateX: number; translateY: number; zIndex: number }[] {
  const transforms: { rotate: string; translateX: number; translateY: number; zIndex: number }[] = [];

  // Generate transforms for stacking effect
  // Bottom photos rotate and offset behind the top photo
  for (let i = totalPhotos - 1; i >= 0; i--) {
    const isTop = i === 0;
    const rotation = isTop
      ? '1deg'
      : i === totalPhotos - 1
      ? '-5deg'
      : i === totalPhotos - 2
      ? '4deg'
      : '-2deg';

    const translateX = isTop
      ? 0
      : i === totalPhotos - 1
      ? -24
      : i === totalPhotos - 2
      ? 16
      : 8;

    const translateY = isTop
      ? 0
      : i === totalPhotos - 1
      ? -8
      : i === totalPhotos - 2
      ? 12
      : -16;

    transforms.push({
      rotate: rotation,
      translateX,
      translateY,
      zIndex: i,
    });
  }

  return transforms;
}
