// ============================================================
// Media Service - Handles image picking, saving, thumbnails
// ============================================================

import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { v4 as uuidv4 } from 'uuid';

const MEDIA_DIR = `${FileSystem.documentDirectory}media/`;
const CAPTURES_DIR = `${MEDIA_DIR}captures/`;

// Ensure directories exist
async function ensureDirectories(): Promise<void> {
  try {
    await FileSystem.makeDirectoryAsync(CAPTURES_DIR, { intermediates: true });
  } catch {
    // Directory may already exist
  }
}

// Copy image from picker to app storage
async function saveImageToAppStorage(sourceUri: string, filename?: string): Promise<string> {
  await ensureDirectories();
  const destFilename = filename || `${uuidv4()}.jpg`;
  const destUri = `${CAPTURES_DIR}${destFilename}`;

  await FileSystem.copyAsync({
    from: sourceUri,
    to: destUri,
  });

  return destUri;
}

// Pick single image from album
export async function pickImageFromAlbum(): Promise<ImagePicker.ImagePickerAsset | null> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    console.warn('Media library permission not granted');
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: false,
    quality: 0.8,
    exif: false,
  });

  if (result.canceled || !result.assets?.[0]) {
    return null;
  }

  return result.assets[0];
}

// Take photo with camera
export async function takePhotoWithCamera(): Promise<ImagePicker.ImagePickerAsset | null> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    console.warn('Camera permission not granted');
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: false,
    quality: 0.8,
    exif: false,
  });

  if (result.canceled || !result.assets?.[0]) {
    return null;
  }

  return result.assets[0];
}

// Save image to app storage
export async function saveCaptureImage(
  asset: ImagePicker.ImagePickerAsset
): Promise<{ localPath: string; width: number; height: number }> {
  const { uri, width, height } = asset;

  // Generate unique filename
  const filename = `${uuidv4()}.jpg`;
  const localPath = await saveImageToAppStorage(uri, filename);

  return {
    localPath,
    width: width || 1080,
    height: height || 1440,
  };
}

// Get local path (handles both file:// and relative paths)
export function resolveLocalPath(path: string): string {
  if (path.startsWith('file://')) {
    return path;
  }
  if (path.startsWith('/')) {
    return `file://${path}`;
  }
  return path;
}

// Delete a capture's files
export async function deleteCaptureFiles(
  originalPath: string,
  markedPath?: string
): Promise<void> {
  try {
    await FileSystem.deleteAsync(originalPath, { idempotent: true });
    if (markedPath) {
      await FileSystem.deleteAsync(markedPath, { idempotent: true });
    }
  } catch (error) {
    console.error('Failed to delete capture files:', error);
  }
}

// Get storage info
export async function getStorageInfo(): Promise<{ used: number; available: number }> {
  try {
    const info = await FileSystem.getFreeDiskStorageAsync();
    return { used: 0, available: info };
  } catch {
    return { used: 0, available: 0 };
  }
}
