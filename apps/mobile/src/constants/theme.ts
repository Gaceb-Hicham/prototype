/**
 * VELORA Design System - Theme Constants
 * Luxurious, Modern, Clean aesthetic for women's fashion
 */

export const Colors = {
    // Primary Palette - Luxurious Navy & Gold
    primary: {
        DEFAULT: '#1A1A2E',
        main: '#1A1A2E',
        light: '#2D2D44',
        dark: '#0F0F1A',
        contrast: '#FFFFFF',
    },
    secondary: {
        DEFAULT: '#D4AF37',
        light: '#E5C85C',
        dark: '#B8941F',
    },
    accent: {
        DEFAULT: '#E8D5B7',
        light: '#F5EDE0',
        dark: '#D4C19F',
    },

    // Background Colors
    background: {
        primary: '#FDFBF7',
        secondary: '#FFFFFF',
        tertiary: '#F8F6F2',
    },

    // Text Colors
    text: {
        primary: '#1A1A2E',
        secondary: '#6B6B7B',
        tertiary: '#9A9AAA',
        inverse: '#FFFFFF',
        gold: '#D4AF37',
    },

    // Status Colors
    success: {
        DEFAULT: '#2E7D32',
        light: '#4CAF50',
        background: '#E8F5E9',
    },
    warning: {
        DEFAULT: '#F57C00',
        light: '#FF9800',
        background: '#FFF3E0',
    },
    error: {
        DEFAULT: '#C62828',
        light: '#EF5350',
        background: '#FFEBEE',
    },
    info: {
        DEFAULT: '#1565C0',
        light: '#42A5F5',
        background: '#E3F2FD',
    },

    // Neutral Colors
    neutral: {
        50: '#FAFAFA',
        100: '#F5F5F5',
        200: '#EEEEEE',
        300: '#E0E0E0',
        400: '#BDBDBD',
        500: '#9E9E9E',
        600: '#757575',
        700: '#616161',
        800: '#424242',
        900: '#212121',
    },

    // Border Colors
    border: {
        light: '#E0E0E0',
        DEFAULT: '#BDBDBD',
        dark: '#9E9E9E',
    },

    // Utility
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
    overlay: 'rgba(26, 26, 46, 0.6)',
} as const;

export const Typography = {
    // Font Families - Using system fonts that work on iOS/Android
    // Custom fonts can be loaded later and will override these
    fontFamily: {
        serif: 'System', // Will use default serif when custom fonts loaded
        serifBold: 'System',
        sans: 'System',
        sansMedium: 'System',
        sansSemiBold: 'System',
        sansBold: 'System',
    },

    // Font Sizes
    fontSize: {
        xs: 10,
        sm: 12,
        base: 14,
        md: 16,
        lg: 18,
        xl: 20,
        xxl: 24,
        '2xl': 24,
        '3xl': 30,
        '4xl': 36,
        '5xl': 48,
    },

    // Alias for fontSize (for compatibility)
    sizes: {
        xs: 10,
        sm: 12,
        base: 14,
        md: 16,
        lg: 18,
        xl: 20,
        xxl: 24,
        '2xl': 24,
        '3xl': 30,
        '4xl': 36,
        '5xl': 48,
    },

    // Line Heights
    lineHeight: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.75,
    },

    // Letter Spacing
    letterSpacing: {
        tight: -0.5,
        normal: 0,
        wide: 0.5,
        wider: 1,
        widest: 2,
    },

    // Font Weights
    weights: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
    },
} as const;


export const Spacing = {
    // Numeric values
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    10: 40,
    12: 48,
    16: 64,
    20: 80,
    24: 96,
    // Named values for convenience
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
} as const;


export const BorderRadius = {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    '2xl': 24,
    full: 9999,
} as const;

export const Shadows = {
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    xl: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 8,
    },
    gold: {
        shadowColor: '#D4AF37',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
} as const;

export const Animation = {
    duration: {
        fast: 150,
        normal: 300,
        slow: 500,
    },
    easing: {
        easeIn: [0.4, 0, 1, 1],
        easeOut: [0, 0, 0.2, 1],
        easeInOut: [0.4, 0, 0.2, 1],
    },
} as const;

// Theme export for dark/light mode support
export const Theme = {
    light: {
        colors: Colors,
        typography: Typography,
        spacing: Spacing,
        borderRadius: BorderRadius,
        shadows: Shadows,
    },
} as const;

export default Theme;
