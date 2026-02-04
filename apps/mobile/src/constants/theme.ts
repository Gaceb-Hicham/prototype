/**
 * VELORA Design System - Theme Constants
 * Luxurious, Modern, Clean aesthetic for women's fashion
 * Based on original LLSTOR mockup design
 */

// ============================================
// COLOR PALETTE - Luxe & Élégance
// ============================================
export const Colors = {
    // Primary Palette - Luxurious Navy & Gold
    primary: {
        DEFAULT: '#1A1A2E',      // Bleu nuit luxueux
        main: '#1A1A2E',         // Alias
        light: '#2D2D44',
        dark: '#0F0F1A',
        contrast: '#FFFFFF',
    },

    // Secondary - Gold/Or Élégant
    secondary: {
        DEFAULT: '#D4AF37',      // Or élégant
        main: '#D4AF37',
        light: '#E5C85C',
        dark: '#B8941F',
        muted: '#C9A227',
    },

    // Accent - Crème Sophistiqué
    accent: {
        DEFAULT: '#E8D5B7',
        light: '#F5EDE0',
        dark: '#D4C19F',
    },

    // Background Colors
    background: {
        primary: '#FDFBF7',      // Blanc cassé chaleureux (fond principal)
        secondary: '#FFFFFF',    // Blanc pur
        tertiary: '#F8F6F2',     // Gris très léger
        cream: '#FAF7F2',
        card: '#FFFFFF',
    },

    // Text Colors
    text: {
        primary: '#1A1A2E',      // Navy pour texte principal
        secondary: '#6B6B7B',    // Gris moyen
        tertiary: '#9A9AAA',     // Gris clair
        muted: '#ABABBB',
        inverse: '#FFFFFF',      // Blanc
        gold: '#D4AF37',         // Or pour accent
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
        light: '#E8E8E8',
        DEFAULT: '#D0D0D0',
        dark: '#9E9E9E',
        gold: '#D4AF37',
    },

    // Utility
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
    overlay: 'rgba(26, 26, 46, 0.6)',
    overlayLight: 'rgba(26, 26, 46, 0.3)',
} as const;

// ============================================
// TYPOGRAPHY
// ============================================
export const Typography = {
    // Font Families
    fontFamily: {
        // Serif - Pour titres élégants (comme Playfair Display)
        serif: 'System',
        serifBold: 'System',
        // Sans-serif - Pour corps de texte (comme Inter)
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
        hero: 36,       // Pour titres hero
        display: 42,    // Pour grands titres
    },

    // Alias for fontSize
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
        loose: 2,
    },

    // Letter Spacing
    letterSpacing: {
        tight: -0.5,
        normal: 0,
        wide: 0.5,
        wider: 1,
        widest: 2,
        luxury: 3,      // Pour logo et titres
        hero: 4,        // Pour grands titres
    },

    // Font Weights
    weights: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
    },
} as const;

// ============================================
// SPACING
// ============================================
export const Spacing = {
    // Base scale (4px increments)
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

    // Named values
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,

    // Component specific
    card: 16,
    section: 24,
    screen: 16,
} as const;

// ============================================
// BORDER RADIUS
// ============================================
export const BorderRadius = {
    none: 0,
    xs: 2,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    '2xl': 24,
    '3xl': 32,
    full: 9999,

    // Component specific
    card: 16,
    button: 8,
    input: 12,
    avatar: 9999,
} as const;

// ============================================
// SHADOWS
// ============================================
export const Shadows = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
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
    // Special shadows
    gold: {
        shadowColor: '#D4AF37',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    button: {
        shadowColor: '#D4AF37',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 2,
    },
} as const;

// ============================================
// ANIMATION
// ============================================
export const Animation = {
    duration: {
        instant: 100,
        fast: 150,
        normal: 300,
        slow: 500,
        slower: 700,
    },
    easing: {
        easeIn: [0.4, 0, 1, 1],
        easeOut: [0, 0, 0.2, 1],
        easeInOut: [0.4, 0, 0.2, 1],
        spring: [0.68, -0.55, 0.265, 1.55],
    },
} as const;

// ============================================
// LAYOUT
// ============================================
export const Layout = {
    screen: {
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    header: {
        height: 56,
        paddingHorizontal: 16,
    },
    tabBar: {
        height: 65,
    },
    card: {
        padding: 16,
        borderRadius: 16,
    },
} as const;

// ============================================
// THEME EXPORT
// ============================================
export const Theme = {
    light: {
        colors: Colors,
        typography: Typography,
        spacing: Spacing,
        borderRadius: BorderRadius,
        shadows: Shadows,
        animation: Animation,
        layout: Layout,
    },
} as const;

export default Theme;
