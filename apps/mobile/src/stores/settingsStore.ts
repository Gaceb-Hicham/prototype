/**
 * VELORA - Settings Store
 * App settings including theme toggle
 */

import { create } from 'zustand';

export type ThemeMode = 'velora' | 'classic';
export type Language = 'fr' | 'ar' | 'en';

interface SettingsState {
    // Theme
    theme: ThemeMode;

    // Language
    language: Language;

    // Notifications
    notificationsEnabled: boolean;
    orderUpdatesEnabled: boolean;
    promotionsEnabled: boolean;

    // Privacy
    locationEnabled: boolean;
    analyticsEnabled: boolean;

    // Actions
    setTheme: (theme: ThemeMode) => void;
    setLanguage: (language: Language) => void;
    toggleNotifications: (enabled: boolean) => void;
    toggleOrderUpdates: (enabled: boolean) => void;
    togglePromotions: (enabled: boolean) => void;
    toggleLocation: (enabled: boolean) => void;
    toggleAnalytics: (enabled: boolean) => void;
    resetSettings: () => void;
}

const defaultSettings = {
    theme: 'velora' as ThemeMode,
    language: 'fr' as Language,
    notificationsEnabled: true,
    orderUpdatesEnabled: true,
    promotionsEnabled: true,
    locationEnabled: false,
    analyticsEnabled: true,
};

export const useSettingsStore = create<SettingsState>()((set) => ({
    ...defaultSettings,

    setTheme: (theme) => set({ theme }),

    setLanguage: (language) => set({ language }),

    toggleNotifications: (enabled) => set({ notificationsEnabled: enabled }),

    toggleOrderUpdates: (enabled) => set({ orderUpdatesEnabled: enabled }),

    togglePromotions: (enabled) => set({ promotionsEnabled: enabled }),

    toggleLocation: (enabled) => set({ locationEnabled: enabled }),

    toggleAnalytics: (enabled) => set({ analyticsEnabled: enabled }),

    resetSettings: () => set(defaultSettings),
}));
