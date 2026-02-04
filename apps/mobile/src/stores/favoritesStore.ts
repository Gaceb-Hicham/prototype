/**
 * VELORA - Favorites Store
 * Wishlist/Favorites functionality with Zustand
 */

import { create } from 'zustand';
import type { Product } from '@/types';

interface FavoritesState {
    // State
    favorites: Product[];

    // Actions
    addToFavorites: (product: Product) => void;
    removeFromFavorites: (productId: string) => void;
    toggleFavorite: (product: Product) => void;
    isFavorite: (productId: string) => boolean;
    clearFavorites: () => void;
    getFavoritesCount: () => number;
}

export const useFavoritesStore = create<FavoritesState>()(
    (set, get) => ({
        favorites: [],

        addToFavorites: (product: Product) => {
            const { favorites } = get();
            if (!favorites.find(p => p.id === product.id)) {
                set({ favorites: [...favorites, product] });
            }
        },

        removeFromFavorites: (productId: string) => {
            set(state => ({
                favorites: state.favorites.filter(p => p.id !== productId),
            }));
        },

        toggleFavorite: (product: Product) => {
            const { favorites } = get();
            const exists = favorites.find(p => p.id === product.id);
            if (exists) {
                set({ favorites: favorites.filter(p => p.id !== product.id) });
            } else {
                set({ favorites: [...favorites, product] });
            }
        },

        isFavorite: (productId: string) => {
            return get().favorites.some(p => p.id === productId);
        },

        clearFavorites: () => {
            set({ favorites: [] });
        },

        getFavoritesCount: () => {
            return get().favorites.length;
        },
    })
);
