// ============================================================
// CaptureCamera - Camera view for taking photos
// ============================================================

import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors } from '@/theme';
import { ShutterButton } from '@/components/common/ShutterButton';
import { pickImageFromAlbum } from '@/services/media';
import { createCaptureFromAsset } from '@/services/session';

interface CaptureCameraProps {
  onCapture?: (uri: string) => void;
}

export function CaptureCamera({ onCapture }: CaptureCameraProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [isTaking, setIsTaking] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const router = useRouter();
  const { t } = useTranslation();

  const takePicture = async () => {
    if (!cameraRef.current || isTaking) return;

    try {
      setIsTaking(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        skipProcessing: true,
      });

      if (photo?.uri) {
        // Show saved feedback
        setShowSaved(true);
        setTimeout(() => setShowSaved(false), 1500);

        // Create capture and navigate to mark
        const { capture } = await createCaptureFromAsset(
          { uri: photo.uri, width: photo.width, height: photo.height },
          'camera'
        );
        
        // Pass the real URI via Zustand store
        const realCapture = { ...capture, originalLocalPath: photo.uri };
        setCurrentCapture(realCapture);

        onCapture?.(photo.uri);

        // Navigate to mark page
        router.push(`/mark/${capture.id}`);
      }
    } catch (error) {
      console.error('Failed to take picture:', error);
    } finally {
      setIsTaking(false);
    }
  };

  const openAlbum = async () => {
    try {
      const asset = await pickImageFromAlbum();
      if (asset?.uri) {
        const { capture } = await createCaptureFromAsset(
          { uri: asset.uri, width: asset.width || 1080, height: asset.height || 1440 },
          'album'
        );
        
        // Pass the real URI via Zustand store
        const realCapture = { ...capture, originalLocalPath: asset.uri };
        setCurrentCapture(realCapture);
        
        router.push(`/mark/${capture.id}`);
      }
    } catch (error) {
      console.error('Failed to pick image:', error);
    }
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          {t('capture.permissionDenied')}
        </Text>
        <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
          <Text style={styles.permissionButtonText}>{t('capture.requestPermission')}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
      />

      {/* Gradient scrims for UI contrast */}
      <View style={styles.topScrim} />
      <View style={styles.bottomScrim} />

      {/* Saved feedback */}
      {showSaved && (
        <View style={styles.savedContainer}>
          <View style={styles.savedBadge}>
            <Text style={styles.savedText}>Saved ✓</Text>
          </View>
        </View>
      )}

      {/* Bottom controls */}
      <View style={styles.controlsContainer}>
        <View style={styles.controls}>
          {/* Gallery / Album button */}
          <TouchableOpacity onPress={openAlbum} style={styles.albumButton} activeOpacity={0.7}>
            <Text style={styles.albumIcon}>🖼</Text>
          </TouchableOpacity>

          {/* Shutter */}
          <ShutterButton onPress={takePicture} size="lg" />

          {/* Placeholder for balance */}
          <View style={styles.placeholder} />
        </View>
      </View>

      {/* Safe area indicator */}
      <View style={styles.safeAreaIndicator} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  camera: {
    ...StyleSheet.absoluteFillObject,
  },
  topScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  bottomScrim: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  savedContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  savedBadge: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: 'rgba(27, 27, 27, 0.6)',
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(71, 71, 71, 0.1)',
  },
  savedText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.1,
    textTransform: 'uppercase',
  },
  controlsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 100,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  albumButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  albumIcon: {
    fontSize: 24,
  },
  placeholder: {
    width: 48,
    height: 48,
  },
  safeAreaIndicator: {
    position: 'absolute',
    bottom: 20,
    left: '50%',
    marginLeft: -24,
    width: 48,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  permissionText: {
    color: colors.onSurfaceVariant,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  permissionButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  permissionButtonText: {
    color: colors.onPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
});
