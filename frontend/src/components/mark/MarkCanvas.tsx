// ============================================================
// MarkCanvas - Drawing canvas for marking highlights
// ============================================================

import React, { useRef, useCallback } from 'react';
import { View, StyleSheet, PanResponder, Dimensions } from 'react-native';
import { colors } from '@/theme';
import { useCaptureStore } from '@/store';
import { Point } from '@/types';

interface MarkCanvasProps {
  imageUri: string;
  children?: React.ReactNode;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export function MarkCanvas({ imageUri, children }: MarkCanvasProps) {
  const { strokes, currentStroke, isDrawing, startStroke, addPointToStroke, endStroke } =
    useCaptureStore();

  const getTouchPoint = useCallback(
    (pageX: number, pageY: number): Point => {
      return {
        x: pageX,
        y: pageY,
        pressure: 1,
      };
    },
    []
  );

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: (event) => {
        const { pageX, pageY } = event.nativeEvent;
        startStroke(getTouchPoint(pageX, pageY));
      },

      onPanResponderMove: (event) => {
        const { pageX, pageY } = event.nativeEvent;
        addPointToStroke(getTouchPoint(pageX, pageY));
      },

      onPanResponderRelease: () => {
        endStroke();
      },

      onPanResponderTerminate: () => {
        endStroke();
      },
    }).panHandlers
  ).current;

  // Generate SVG-like path data from points
  const generatePath = (points: Point[]): string => {
    if (points.length < 2) return '';
    return points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
      .join(' ');
  };

  return (
    <View style={styles.container} {...panResponder}>
      {/* Background image */}
      <View style={styles.imageContainer}>
        {/* In a real implementation, we'd use an Image component here */}
        {/* For now, using a placeholder */}
      </View>

      {/* Drawing overlay - renders current and past strokes */}
      <View style={styles.drawingLayer} pointerEvents="none">
        {/* Past strokes would be rendered here as SVG paths */}
        {/* Using View-based rendering for React Native compatibility */}
      </View>

      {/* Children (like the image) render on top */}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  drawingLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
  },
});
