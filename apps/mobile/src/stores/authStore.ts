/**
 * VELORA - Auth Store
 * User authentication state management
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import type { User, Address } from '@/types';

interface AuthState {
    // State
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    addresses: Address[];

    // Actions
    setUser: (user: User | null) => void;
    setToken: (token: string | null) => void;
    setAddresses: (addresses: Address[]) => void;
    addAddress: (address: Address) => void;
    updateAddress: (address: Address) => void;
    removeAddress: (addressId: string) => void;
    login: (user: User, token: string) => void;
    logout: () => void;
    setLoading: (loading: boolean) => void;
}

// Custom storage adapter for Expo SecureStore
const secureStorage = {
    getItem: async (name: string) => {
        const value = await SecureStore.getItemAsync(name);
        return value ?? null;
    },
    setItem: async (name: string, value: string) => {
        await SecureStore.setItemAsync(name, value);
    },
    removeItem: async (name: string) => {
        await SecureStore.deleteItemAsync(name);
    },
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            // Initial State
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: true,
            addresses: [],

            // Actions
            setUser: (user) =>
                set({ user, isAuthenticated: !!user }),

            setToken: (token) =>
                set({ token }),

            setAddresses: (addresses) =>
                set({ addresses }),

            addAddress: (address) =>
                set((state) => ({
                    addresses: [...state.addresses, address],
                })),

            updateAddress: (address) =>
                set((state) => ({
                    addresses: state.addresses.map((a) =>
                        a.id === address.id ? address : a
                    ),
                })),

            removeAddress: (addressId) =>
                set((state) => ({
                    addresses: state.addresses.filter((a) => a.id !== addressId),
                })),

            login: (user, token) =>
                set({
                    user,
                    token,
                    isAuthenticated: true,
                    isLoading: false,
                }),

            logout: () =>
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    addresses: [],
                }),

            setLoading: (isLoading) =>
                set({ isLoading }),
        }),
        {
            name: 'velora-auth',
            storage: createJSONStorage(() => secureStorage),
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                addresses: state.addresses,
            }),
        }
    )
);
