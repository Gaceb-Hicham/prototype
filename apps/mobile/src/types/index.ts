/**
 * VELORA TypeScript Type Definitions
 */

import { PaymentMethod, OrderStatus, UserRole, Availability } from '@/constants';

// ============================================
// USER TYPES
// ============================================

export interface User {
    id: string;
    email: string;
    phone?: string;
    fullName: string;
    role: UserRole;
    avatarUrl?: string;
    location?: Coordinates;
    createdAt: string;
    updatedAt: string;
}

export interface Address {
    id: string;
    userId: string;
    label: string; // "Maison", "Travail", etc.
    fullName: string;
    phone: string;
    street: string;
    city: string;
    wilaya: string; // Algerian state/province
    postalCode?: string;
    isDefault: boolean;
    location?: Coordinates;
}

export interface Coordinates {
    latitude: number;
    longitude: number;
}

// ============================================
// SHOP TYPES
// ============================================

export interface Shop {
    id: string;
    name: string;
    slug: string;
    description?: string;
    logoUrl?: string;
    coverUrl?: string;
    location: Coordinates;
    address: string;
    city: string;
    wilaya: string;
    isActive: boolean;
    businessHours?: BusinessHours;
    rating?: number;
    totalReviews?: number;
    distance?: number; // Distance from user in km
    createdAt: string;
}

export interface BusinessHours {
    monday?: DayHours;
    tuesday?: DayHours;
    wednesday?: DayHours;
    thursday?: DayHours;
    friday?: DayHours;
    saturday?: DayHours;
    sunday?: DayHours;
}

export interface DayHours {
    open: string;  // "09:00"
    close: string; // "18:00"
    closed?: boolean;
}

// ============================================
// PRODUCT TYPES
// ============================================

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    categoryId: string;
    category?: Category;
    brand?: string;
    attributes?: ProductAttributes;
    images: ProductImage[];
    isActive: boolean;
    createdAt: string;

    // Computed fields when viewing a specific product
    bestPrice?: number;
    bestShop?: Shop;
    availableIn?: ShopProduct[];
}

export interface ProductImage {
    id: string;
    url: string;
    alt?: string;
    isPrimary: boolean;
    sortOrder: number;
}

export interface ProductAttributes {
    colors?: string[];
    sizes?: string[];
    material?: string;
    [key: string]: unknown;
}

export interface ShopProduct {
    id: string;
    shopId: string;
    shop: Shop;
    productId: string;
    product?: Product;
    price: number;
    originalPrice?: number; // For showing discounts
    stockQuantity: number;
    availability: Availability;
    isFeatured: boolean;
    distance?: number; // Distance from user
    createdAt: string;
}

// ============================================
// CATEGORY TYPES
// ============================================

export interface Category {
    id: string;
    name: string;
    nameAr?: string; // Arabic name
    slug: string;
    icon?: string;
    imageUrl?: string;
    parentId?: string;
    parent?: Category;
    children?: Category[];
    productCount?: number;
    sortOrder: number;
}

// ============================================
// ORDER TYPES
// ============================================

export interface Order {
    id: string;
    orderNumber: string;
    userId: string;
    shopId: string;
    shop: Shop;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
    subtotal: number;
    deliveryFee: number;
    total: number;
    deliveryAddress: Address;
    items: OrderItem[];
    notes?: string;
    estimatedDelivery?: string;
    deliveredAt?: string;
    createdAt: string;
    updatedAt: string;
}

export interface OrderItem {
    id: string;
    orderId: string;
    shopProductId: string;
    shopProduct: ShopProduct;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

// ============================================
// CART TYPES
// ============================================

export interface CartItem {
    shopProductId: string;
    shopProduct: ShopProduct;
    quantity: number;
}

export interface Cart {
    items: CartItem[];
    shopId?: string; // All items must be from same shop
    shop?: Shop;
    subtotal: number;
    deliveryFee: number;
    total: number;
}

// ============================================
// SEARCH & FILTER TYPES
// ============================================

export interface ProductFilters {
    categoryId?: string;
    minPrice?: number;
    maxPrice?: number;
    brands?: string[];
    colors?: string[];
    sizes?: string[];
    shopId?: string;
    availability?: Availability;
    sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'popular' | 'distance';
}

export interface SearchResult {
    products: Product[];
    categories: Category[];
    shops: Shop[];
    total: number;
    page: number;
    pageSize: number;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface ApiError {
    success: false;
    error: {
        code: string;
        message: string;
        details?: unknown;
    };
}
