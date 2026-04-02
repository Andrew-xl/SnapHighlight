// ============================================================
// TopBar - Minimal top navigation bar
// ============================================================

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing } from '@/theme';

interface TopBarProps {
  title?: string;
  leftButton?: {
    icon: string;
    onPress: () => void;
  };
  rightButton?: {
    icon: string;
    onPress: () => void;
  };
  showTitle?: boolean;
}

export function TopBar({ title, leftButton, rightButton, showTitle = true }: TopBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + spacing[2],
        },
      ]}
    >
      {/* Left */}
      <View style={styles.leftContainer}>
        {leftButton && (
          <TouchableOpacity
            onPress={leftButton.onPress}
            style={styles.iconButton}
            activeOpacity={0.7}
          >
            <Text style={styles.icon}>{leftButton.icon}</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        {showTitle && title && (
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        )}
      </View>

      {/* Right */}
      <View style={styles.rightContainer}>
        {rightButton && (
          <TouchableOpacity
            onPress={rightButton.onPress}
            style={styles.iconButton}
            activeOpacity={0.7}
          >
            <Text style={styles.icon}>{rightButton.icon}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[2],
    backgroundColor: 'transparent',
  },
  leftContainer: {
    width: 48,
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  rightContainer: {
    width: 48,
    alignItems: 'flex-end',
  },
  title: {
    ...typography.titleSmall,
    color: colors.primary,
    letterSpacing: 0.1,
    textTransform: 'uppercase',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  icon: {
    fontSize: 20,
    color: colors.primary,
  },
});
