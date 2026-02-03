/**
 * VELORA - Cart Store
 * Shopping cart state management with resilient storage
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import type { CartItem, ShopProduct, Shop } from '@/types';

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
            // SecureStore has a 2048 byte limit - skip if too large
            if (value.length > 2000) {
                console.warn('Cart data too large for SecureStore, skipping persist');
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

interface CartState {
    // State
    items: CartItem[];
    shopId: string | null;
    shop: Shop | null;

    // Computed-like getters
    getItemCount: () => number;
    getSubtotal: () => number;
    getTotal: () => number;

    // Actions
    addItem: (product: ShopProduct, quantity?: number, attributes?: { size?: string; color?: string }) => void;
    removeItem: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    setShop: (shop: Shop) => void;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            // Initial state
            items: [],
            shopId: null,
            shop: null,

            // Getters
            getItemCount: () => {
                return get().items.reduce((sum, item) => sum + item.quantity, 0);
            },

            getSubtotal: () => {
                return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
            },

            getTotal: () => {
                const subtotal = get().getSubtotal();
                // Add shipping or other charges here if needed
                return subtotal;
            },

            // Actions
            addItem: (product, quantity = 1, attributes) => {
                const { items, shopId, shop } = get();

                // Check if adding from a different shop
                if (shopId && shopId !== product.shopId) {
                    // Clear cart if from different shop
                    set({ items: [], shopId: product.shopId, shop: null });
                }

                const existingItemIndex = items.findIndex(
                    (item) =>
                        item.shopProductId === product.id &&
                        item.selectedSize === attributes?.size &&
                        item.selectedColor === attributes?.color
                );

                if (existingItemIndex > -1) {
                    // Update existing item quantity
                    const newItems = [...items];
                    newItems[existingItemIndex].quantity += quantity;
                    set({ items: newItems });
                } else {
                    // Add new item
                    const newItem: CartItem = {
                        id: `${product.id}-${Date.now()}`,
                        shopProductId: product.id,
                        productId: product.productId,
                        productName: product.product?.name || 'Product',
                        productImage: product.product?.images?.[0]?.url || '',
                        shopName: product.shop?.name || 'Shop',
                        price: product.price,
                        quantity,
                        selectedSize: attributes?.size,
                        selectedColor: attributes?.color,
                    };
                    set({
                        items: [...items, newItem],
                        shopId: product.shopId,
                    });
                }
            },

            removeItem: (itemId) => {
                const { items } = get();
                const newItems = items.filter((item) => item.id !== itemId);
                set({
                    items: newItems,
                    shopId: newItems.length > 0 ? get().shopId : null,
                });
            },

            updateQuantity: (itemId, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(itemId);
                    return;
                }

                const { items } = get();
                const newItems = items.map((item) =>
                    item.id === itemId ? { ...item, quantity } : item
                );
                set({ items: newItems });
            },

            clearCart: () =>
                set({
                    items: [],
                    shopId: null,
                    shop: null,
                }),

            setShop: (shop) =>
                set({ shop, shopId: shop.id }),
        }),
        {
            name: 'velora-cart',
            storage: createJSONStorage(() => secureStorage),
        }
    )
);
