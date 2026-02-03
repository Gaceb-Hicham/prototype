/**
 * VELORA - Authentication Store
 * User authentication state management with resilient storage
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import type { User } from '@/types';

// Custom storage adapter for Expo SecureStore with error handling
const secureStorage = {
    getItem: async (name: string) => {
        try {
            const value = await SecureStore.getItemAsync(name);
            return value ?? null;
        } catch (e) {
            console.warn('SecureStore.getItem failed:', e);
            return null;
        }
    },
    setItem: async (name: string, value: string) => {
        try {
            // SecureStore has a 2048 byte limit - truncate if necessary
            if (value.length > 2000) {
                console.warn('SecureStore value too large, skipping persist');
                return;
            }
            await SecureStore.setItemAsync(name, value);
        } catch (e) {
            console.warn('SecureStore.setItem failed:', e);
        }
    },
    removeItem: async (name: string) => {
        try {
            await SecureStore.deleteItemAsync(name);
        } catch (e) {
            console.warn('SecureStore.removeItem failed:', e);
        }
    },
};

interface AuthState {
    // State
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;

    // Actions
    setUser: (user: User | null) => void;
    setToken: (token: string | null) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    login: (user: User, token: string) => void;
    logout: () => void;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            // Initial state
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            // Actions
            setUser: (user) =>
                set({ user, isAuthenticated: !!user }),

            setToken: (token) =>
                set({ token }),

            setLoading: (isLoading) =>
                set({ isLoading }),

            setError: (error) =>
                set({ error }),

            login: (user, token) =>
                set({
                    user,
                    token,
                    isAuthenticated: true,
                    isLoading: false,
                    error: null,
                }),

            logout: () =>
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    isLoading: false,
                    error: null,
                }),

            clearError: () =>
                set({ error: null }),
        }),
        {
            name: 'velora-auth',
            storage: createJSONStorage(() => secureStorage),
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
            // Don't block app startup waiting for hydration
            skipHydration: false,
        }
    )
);

