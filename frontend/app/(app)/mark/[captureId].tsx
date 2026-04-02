// ============================================================
// Mark Screen - Image annotation page
// ============================================================

import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';
import { useCaptureStore } from '@/store';
import { MOCK_CAPTURES, getMockAsset, MOCK_ASSETS } from '@/constants/mockData';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function MarkScreen() {
  const { captureId } = useLocalSearchParams<{ captureId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { currentCapture, strokes, startStroke, addPointToStroke, endStroke, undoLastStroke, reset } =
    useCaptureStore();

  const [capture, setCapture] = useState(MOCK_CAPTURES[0]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPath, setCurrentPath] = useState<Array<{ x: number; y: number }>>([]);

  useEffect(() => {
    if (currentCapture && currentCapture.id === captureId) {
      // Prioritize the real capture passed from the store (with real file URI)
      setCapture(currentCapture);
    } else if (captureId) {
      const found = MOCK_CAPTURES.find(c => c.id === captureId);
      if (found) setCapture(found);
      else setCapture(MOCK_CAPTURES[0]); // fallback to first mock
    } else {
      setCapture(MOCK_CAPTURES[0]);
    }
    return () => reset();
  }, [captureId, currentCapture, reset]);

  const handleTouchStart = (event: any) => {
    const { locationX, locationY } = event.nativeEvent;
    setIsDrawing(true);
    setCurrentPath([{ x: locationX, y: locationY }]);
  };

  const handleTouchMove = (event: any) => {
    if (!isDrawing) return;
    const { locationX, locationY } = event.nativeEvent;
    setCurrentPath(prev => [...prev, { x: locationX, y: locationY }]);
  };

  const handleTouchEnd = () => {
    if (currentPath.length > 1) {
      const newStroke = {
        id: `stroke-${Date.now()}`,
        captureId: capture.id,
        color: colors.tertiary,
        width: 4,
        points: currentPath,
        createdAt: new Date().toISOString(),
      };
      useCaptureStore.setState(state => ({
        strokes: [...state.strokes, newStroke],
      }));
    }
    setIsDrawing(false);
    setCurrentPath([]);
  };

  const handleComplete = () => {
    // Save marks and navigate to timeline
    router.replace('/(app)/timeline');
  };

  const handleClose = () => {
    reset();
    router.back();
  };

  // Helper to determine image source
  const getImageSource = () => {
    // If it's a real file URI (from camera or album)
    if (typeof capture.originalLocalPath === 'string' && capture.originalLocalPath.startsWith('file://')) {
      return { uri: capture.originalLocalPath };
    }
    // Otherwise fallback to mock assets
    return getMockAsset(capture.originalLocalPath as any) || MOCK_ASSETS[1];
  };

  return (
    <View style={styles.container}>
      {/* Image */}
      <TouchableOpacity
        style={styles.imageContainer}
        activeOpacity={1}
        onPressIn={handleTouchStart}
        onPress={handleTouchMove}
        onPressOut={handleTouchEnd}
      >
        <Image
          source={getImageSource()}
          style={styles.image}
          resizeMode="contain"
        />

        {/* Drawing overlay */}
        <View style={styles.drawingOverlay} pointerEvents="none">
          {/* Past strokes */}
          {strokes.map(stroke => (
            <View key={stroke.id} style={styles.strokeContainer}>
              {/* Simplified stroke rendering - in production would use SVG */}
            </View>
          ))}
        </View>
      </TouchableOpacity>

      {/* Top gradient */}
      <View style={[styles.topGradient, { paddingTop: insets.top }]}>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom toolbar */}
      <View style={[styles.toolbar, { paddingBottom: insets.bottom + spacing[4] }]}>
        <View style={styles.toolbarInner}>
          {/* Pen tool (active) */}
          <TouchableOpacity style={[styles.toolButton, styles.activeTool]} activeOpacity={0.8}>
            <Text style={styles.toolIcon}>✏️</Text>
          </TouchableOpacity>

          {/* Undo */}
          <TouchableOpacity
            style={[styles.toolButton, strokes.length === 0 && styles.disabledButton]}
            onPress={undoLastStroke}
            disabled={strokes.length === 0}
            activeOpacity={0.8}
          >
            <Text style={styles.toolIcon}>↩️</Text>
          </TouchableOpacity>

          {/* Complete */}
          <TouchableOpacity style={styles.completeButton} onPress={handleComplete} activeOpacity={0.8}>
            <Text style={styles.checkIcon}>✓</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Subtle corner accent */}
      <View style={styles.topAccent}>
        <View style={styles.accentDot} />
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
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  drawingOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
  },
  strokeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[4],
  },
  closeButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 18,
    color: colors.primary,
  },
  toolbar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing[6],
    paddingTop: spacing[4],
  },
  toolbarInner: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing[6],
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[6],
    backgroundColor: 'rgba(38, 38, 38, 0.6)',
    borderRadius: 999,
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
    opacity: 0.3,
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
  topAccent: {
    position: 'absolute',
    top: 60,
    right: 24,
    opacity: 0.4,
  },
  accentDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.tertiary,
  },
});
