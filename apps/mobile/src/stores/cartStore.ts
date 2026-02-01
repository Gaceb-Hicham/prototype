/**
 * VELORA - Cart Store
 * Shopping cart state management
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import type { CartItem, ShopProduct, Shop } from '@/types';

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

interface CartState {
    // State
    items: CartItem[];
    shopId: string | null;
    shop: Shop | null;

    // Computed
    itemCount: number;
    subtotal: number;
    deliveryFee: number;
    total: number;

    // Actions
    addItem: (shopProduct: ShopProduct, quantity?: number) => boolean;
    removeItem: (shopProductId: string) => void;
    updateQuantity: (shopProductId: string, quantity: number) => void;
    clearCart: () => void;
    setShop: (shop: Shop) => void;
}

const DELIVERY_FEE_BASE = 300; // 300 DZD base delivery fee

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            // Initial State
            items: [],
            shopId: null,
            shop: null,
            itemCount: 0,
            subtotal: 0,
            deliveryFee: 0,
            total: 0,

            // Actions
            addItem: (shopProduct, quantity = 1) => {
                const state = get();

                // Check if cart has items from different shop
                if (state.shopId && state.shopId !== shopProduct.shopId) {
                    // Can't add items from different shop
                    return false;
                }

                const existingItem = state.items.find(
                    (item) => item.shopProductId === shopProduct.id
                );

                let newItems: CartItem[];

                if (existingItem) {
                    newItems = state.items.map((item) =>
                        item.shopProductId === shopProduct.id
                            ? { ...item, quantity: item.quantity + quantity }
                            : item
                    );
                } else {
                    newItems = [
                        ...state.items,
                        { shopProductId: shopProduct.id, shopProduct, quantity },
                    ];
                }

                const subtotal = newItems.reduce(
                    (sum, item) => sum + item.shopProduct.price * item.quantity,
                    0
                );
                const deliveryFee = newItems.length > 0 ? DELIVERY_FEE_BASE : 0;

                set({
                    items: newItems,
                    shopId: shopProduct.shopId,
                    shop: shopProduct.shop,
                    itemCount: newItems.reduce((sum, item) => sum + item.quantity, 0),
                    subtotal,
                    deliveryFee,
                    total: subtotal + deliveryFee,
                });

                return true;
            },

            removeItem: (shopProductId) => {
                const state = get();
                const newItems = state.items.filter(
                    (item) => item.shopProductId !== shopProductId
                );

                const subtotal = newItems.reduce(
                    (sum, item) => sum + item.shopProduct.price * item.quantity,
                    0
                );
                const deliveryFee = newItems.length > 0 ? DELIVERY_FEE_BASE : 0;

                set({
                    items: newItems,
                    shopId: newItems.length > 0 ? state.shopId : null,
                    shop: newItems.length > 0 ? state.shop : null,
                    itemCount: newItems.reduce((sum, item) => sum + item.quantity, 0),
                    subtotal,
                    deliveryFee,
                    total: subtotal + deliveryFee,
                });
            },

            updateQuantity: (shopProductId, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(shopProductId);
                    return;
                }

                const state = get();
                const newItems = state.items.map((item) =>
                    item.shopProductId === shopProductId ? { ...item, quantity } : item
                );

                const subtotal = newItems.reduce(
                    (sum, item) => sum + item.shopProduct.price * item.quantity,
                    0
                );

                set({
                    items: newItems,
                    itemCount: newItems.reduce((sum, item) => sum + item.quantity, 0),
                    subtotal,
                    total: subtotal + state.deliveryFee,
                });
            },

            clearCart: () =>
                set({
                    items: [],
                    shopId: null,
                    shop: null,
                    itemCount: 0,
                    subtotal: 0,
                    deliveryFee: 0,
                    total: 0,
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
