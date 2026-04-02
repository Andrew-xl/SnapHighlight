// ============================================================
// Timeline Screen - Main browsing feed
// ============================================================

import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, typography, spacing } from '@/theme';
import { useTimeline } from '@/hooks';
import { TimelineCard } from '@/components/timeline/TimelineCard';
import { FAB } from '@/components/common/FAB';

export default function TimelineScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { cards, isLoading, refresh } = useTimeline();
  const { t } = useTranslation();

  const handleCardPress = (sessionId: string) => {
    router.push(`/session/${sessionId}`);
  };

  const handleCapturePress = () => {
    router.push('/capture');
  };

  const renderItem = ({ item }: { item: typeof cards[0] }) => (
    <TimelineCard card={item} onPress={() => handleCardPress(item.sessionId)} />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>{t('timeline.title')}</Text>
      <TouchableOpacity style={styles.searchButton} activeOpacity={0.7}>
        <Text style={styles.searchIcon}>🔍</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>{t('timeline.emptyTitle')}</Text>
      <Text style={styles.emptyText}>
        {t('timeline.emptySubtitle')}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      {renderHeader()}

      {/* Content */}
      {isLoading && cards.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.tertiary} />
        </View>
      ) : (
        <FlatList
          data={cards}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + 120 },
          ]}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmpty}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={refresh}
              tintColor={colors.tertiary}
            />
          }
        />
      )}

      {/* FAB */}
      <FAB
        icon="📷"
        onPress={handleCapturePress}
        size="lg"
        position="bottomRight"
      />

      {/* Bottom gradient */}
      <View
        style={[
          styles.bottomGradient,
          { height: insets.bottom + 40 },
        ]}
        pointerEvents="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[4],
  },
  title: {
    ...typography.titleMedium,
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.1,
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIcon: {
    fontSize: 18,
  },
  list: {
    paddingHorizontal: spacing[6],
    paddingTop: spacing[4],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyTitle: {
    ...typography.titleMedium,
    color: colors.primary,
    marginBottom: spacing[2],
  },
  emptyText: {
    ...typography.bodyMedium,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    pointerEvents: 'none',
  },
});
