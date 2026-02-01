/**
 * VELORA - Products Store
 * Product discovery and search state management
 */

import { create } from 'zustand';
import type { Product, Category, ProductFilters, ShopProduct } from '@/types';

interface ProductsState {
    // Discovery (Home Feed)
    discoveryProducts: Product[];
    trendingProducts: Product[];
    newProducts: Product[];

    // Categories
    categories: Category[];
    selectedCategory: Category | null;

    // Search & Filters
    searchQuery: string;
    filters: ProductFilters;
    searchResults: Product[];

    // Product Detail
    selectedProduct: Product | null;
    productOffers: ShopProduct[]; // All shops offering this product

    // Loading States
    isLoadingDiscovery: boolean;
    isLoadingSearch: boolean;
    isLoadingProduct: boolean;

    // Actions
    setDiscoveryProducts: (products: Product[]) => void;
    setTrendingProducts: (products: Product[]) => void;
    setNewProducts: (products: Product[]) => void;
    setCategories: (categories: Category[]) => void;
    setSelectedCategory: (category: Category | null) => void;
    setSearchQuery: (query: string) => void;
    setFilters: (filters: Partial<ProductFilters>) => void;
    clearFilters: () => void;
    setSearchResults: (products: Product[]) => void;
    setSelectedProduct: (product: Product | null) => void;
    setProductOffers: (offers: ShopProduct[]) => void;
    setLoadingDiscovery: (loading: boolean) => void;
    setLoadingSearch: (loading: boolean) => void;
    setLoadingProduct: (loading: boolean) => void;
}

const initialFilters: ProductFilters = {
    sortBy: 'popular',
};

export const useProductsStore = create<ProductsState>((set) => ({
    // Initial State
    discoveryProducts: [],
    trendingProducts: [],
    newProducts: [],
    categories: [],
    selectedCategory: null,
    searchQuery: '',
    filters: initialFilters,
    searchResults: [],
    selectedProduct: null,
    productOffers: [],
    isLoadingDiscovery: false,
    isLoadingSearch: false,
    isLoadingProduct: false,

    // Actions
    setDiscoveryProducts: (discoveryProducts) =>
        set({ discoveryProducts }),

    setTrendingProducts: (trendingProducts) =>
        set({ trendingProducts }),

    setNewProducts: (newProducts) =>
        set({ newProducts }),

    setCategories: (categories) =>
        set({ categories }),

    setSelectedCategory: (selectedCategory) =>
        set({ selectedCategory }),

    setSearchQuery: (searchQuery) =>
        set({ searchQuery }),

    setFilters: (newFilters) =>
        set((state) => ({
            filters: { ...state.filters, ...newFilters },
        })),

    clearFilters: () =>
        set({ filters: initialFilters }),

    setSearchResults: (searchResults) =>
        set({ searchResults }),

    setSelectedProduct: (selectedProduct) =>
        set({ selectedProduct }),

    setProductOffers: (productOffers) =>
        set({ productOffers }),

    setLoadingDiscovery: (isLoadingDiscovery) =>
        set({ isLoadingDiscovery }),

    setLoadingSearch: (isLoadingSearch) =>
        set({ isLoadingSearch }),

    setLoadingProduct: (isLoadingProduct) =>
        set({ isLoadingProduct }),
}));
