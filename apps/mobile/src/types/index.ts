/**
 * VELORA - Type Definitions
 * Simplified types for offline mode
 */

// User Types
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    role: 'customer' | 'shop_owner' | 'admin';
    createdAt: string;
    updatedAt: string;
}

// Category Types
export interface Category {
    id: string;
    name: string;
    description?: string;
    image?: string;
    imageUrl?: string;
    productCount?: number;
    createdAt: string;
    updatedAt: string;
}

// Product Image
export interface ProductImage {
    id: string;
    url: string;
    isPrimary: boolean;
}

// Product Types
export interface Product {
    id: string;
    name: string;
    description: string;
    categoryId: string;
    brand: string;
    basePrice: number;
    images: ProductImage[];
    specifications?: Record<string, string>;
    isTrending?: boolean;
    isNew?: boolean;
    averageRating?: number;
    reviewCount?: number;
    createdAt: string;
    updatedAt: string;
}

// Shop Types
export interface Shop {
    id: string;
    name: string;
    description?: string;
    address?: string;
    logo?: string;
    phone?: string;
    email?: string;
    rating?: number;
    reviewCount?: number;
    isVerified?: boolean;
    createdAt: string;
    updatedAt: string;
}

// ShopProduct (Offer) Types
export interface ShopProduct {
    id: string;
    shopId: string;
    productId: string;
    price: number;
    compareAtPrice?: number;
    stock: number;
    isAvailable: boolean;
    createdAt: string;
    updatedAt: string;
    product?: Product;
    shop?: Shop;
}

// Cart Types
export interface CartItem {
    id: string;
    shopProductId: string;
    productId: string;
    productName: string;
    productImage: string;
    shopName: string;
    price: number;
    quantity: number;
    selectedSize?: string;
    selectedColor?: string;
}

// Address Types
export interface Address {
    id?: string;
    street: string;
    city: string;
    wilaya: string;
    postalCode?: string;
    country: string;
    isDefault?: boolean;
}

// Order Types
export interface OrderItem {
    id: string;
    productName: string;
    productImage: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

export interface Order {
    id: string;
    userId: string;
    shopId: string;
    items: OrderItem[];
    status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
    subtotal: number;
    deliveryFee: number;
    total: number;
    shippingAddress: Address;
    createdAt: string;
    updatedAt: string;
}

// Review Types
export interface Review {
    id: string;
    userId: string;
    productId: string;
    rating: number;
    comment?: string;
    createdAt: string;
}

// API Response Types
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

export interface ApiError {
    code: string;
    message: string;
    details?: Record<string, string>;
}

// Product Filter Types
export interface ProductFilters {
    categoryId?: string;
    minPrice?: number;
    maxPrice?: number;
    brand?: string;
    inStock?: boolean;
    sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'rating';
}
