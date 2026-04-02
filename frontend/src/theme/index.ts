// SnapHighlight Theme - Obsidian Lens Design System
// Based on the high-end editorial dark aesthetic

export const colors = {
  // Background layers
  background: '#131313',
  surface: '#131313',
  surfaceDim: '#131313',
  surfaceContainerLowest: '#0e0e0e',
  surfaceContainerLow: '#1b1b1b',
  surfaceContainer: '#1f1f1f',
  surfaceContainerHigh: '#2a2a2a',
  surfaceContainerHighest: '#353535',
  surfaceBright: '#393939',
  surfaceVariant: '#353535',

  // Primary - Pure White (sparingly)
  primary: '#ffffff',
  onPrimary: '#1a1c1c',
  primaryContainer: '#d4d4d4',
  onPrimaryContainer: '#000000',
  primaryFixed: '#5d5f5f',
  primaryFixedDim: '#454747',
  onPrimaryFixed: '#ffffff',
  onPrimaryFixedVariant: '#e2e2e2',

  // Secondary
  secondary: '#c6c6c6',
  onSecondary: '#1a1c1c',
  secondaryContainer: '#454747',
  onSecondaryContainer: '#e2e2e2',
  secondaryFixed: '#c6c6c6',
  secondaryFixedDim: '#ababab',
  onSecondaryFixed: '#1a1c1c',
  onSecondaryFixedVariant: '#3a3c3c',

  // Tertiary - Technical Gold accent
  tertiary: '#ffe171',
  onTertiary: '#221b00',
  tertiaryContainer: '#ab8e00',
  onTertiaryContainer: '#000000',
  tertiaryFixed: '#705d00',
  tertiaryFixedDim: '#554600',
  onTertiaryFixed: '#ffffff',
  onTertiaryFixedVariant: '#ffe171',

  // Text on surfaces
  onBackground: '#e2e2e2',
  onSurface: '#e2e2e2',
  onSurfaceVariant: '#c6c6c6',

  // Outlines
  outline: '#919191',
  outlineVariant: '#474747',

  // Inverse
  inverseSurface: '#e2e2e2',
  inverseOnSurface: '#303030',
  inversePrimary: '#5d5f5f',

  // Error
  error: '#ffb4ab',
  onError: '#690005',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',

  // Scrim
  scrim: '#000000',
} as const;

export const typography = {
  // Display
  displayLarge: {
    fontFamily: 'Inter',
    fontSize: 57,
    lineHeight: 64,
    fontWeight: '400' as const,
    letterSpacing: -0.25,
  },
  displayMedium: {
    fontFamily: 'Inter',
    fontSize: 45,
    lineHeight: 52,
    fontWeight: '400' as const,
  },
  displaySmall: {
    fontFamily: 'Inter',
    fontSize: 36,
    lineHeight: 44,
    fontWeight: '400' as const,
  },

  // Headlines
  headlineLarge: {
    fontFamily: 'Inter',
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '400' as const,
  },
  headlineMedium: {
    fontFamily: 'Inter',
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '400' as const,
  },
  headlineSmall: {
    fontFamily: 'Inter',
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '400' as const,
    letterSpacing: 0.1,
  },

  // Title
  titleLarge: {
    fontFamily: 'Inter',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '500' as const,
  },
  titleMedium: {
    fontFamily: 'Inter',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500' as const,
    letterSpacing: 0.15,
  },
  titleSmall: {
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500' as const,
    letterSpacing: 0.1,
  },

  // Body
  bodyLarge: {
    fontFamily: 'Inter',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400' as const,
    letterSpacing: 0.5,
  },
  bodyMedium: {
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
    letterSpacing: 0.25,
  },
  bodySmall: {
    fontFamily: 'Inter',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as const,
    letterSpacing: 0.4,
  },

  // Label
  labelLarge: {
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500' as const,
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontFamily: 'Inter',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
  },
  labelSmall: {
    fontFamily: 'Inter',
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
  },
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
} as const;

export const borderRadius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

export const shadows = {
  none: {},
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  photo: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.7,
    shadowRadius: 30,
    elevation: 16,
  },
} as const;

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
} as const;

export type Theme = typeof theme;
export type Colors = typeof colors;
export type Typography = typeof typography;
