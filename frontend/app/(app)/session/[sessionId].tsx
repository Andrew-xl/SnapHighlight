// ============================================================
// Session Screen - Session detail with photo stack
// ============================================================

import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, typography, spacing } from '@/theme';
import { useSession } from '@/hooks';
import { PhotoStack } from '@/components/session/PhotoStack';
import { SessionContent } from '@/components/session/SessionContent';

export default function SessionScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { session, captures, isLoading, error } = useSession(sessionId || '');
  const { t } = useTranslation();

  const handleBack = () => {
    router.back();
  };

  const handleStackPress = () => {
    router.push(`/gallery/${sessionId}`);
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={colors.tertiary} />
      </View>
    );
  }

  if (error || !session) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>{error || 'Session not found'}</Text>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.headerButton}>
          <Text style={styles.headerIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('session.title')}</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerIcon}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing[8] },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Photo Stack */}
        <View style={styles.photoStackSection}>
          {captures && captures.length > 0 ? (
            <PhotoStack captures={captures} onPress={handleStackPress} />
          ) : (
            <View style={styles.emptyStack}>
              <Text style={styles.emptyText}>{t('session.emptyTitle')}</Text>
            </View>
          )}
        </View>

        {/* Session Content */}
        <SessionContent session={session} />
      </ScrollView>

      {/* Bottom accent */}
      <View style={styles.bottomAccent}>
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
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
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
    ...typography.titleSmall,
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.1,
  },
  content: {
    paddingTop: spacing[4],
  },
  photoStackSection: {
    alignItems: 'center',
    marginBottom: spacing[6],
  },
  errorText: {
    ...typography.bodyMedium,
    color: colors.error,
    marginBottom: spacing[4],
  },
  backButton: {
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[3],
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: spacing[3],
  },
  backButtonText: {
    ...typography.labelMedium,
    color: colors.primary,
  },
  bottomAccent: {
    position: 'absolute',
    bottom: 100,
    left: '50%',
    marginLeft: -4,
    opacity: 0.5,
  },
  accentDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.tertiary,
  },
});
