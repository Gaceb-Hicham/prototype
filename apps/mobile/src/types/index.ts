/**
 * VELORA - Type Definitions
 */

// User Types
export interface User {
    id: string;
    email: string;
    fullName: string;
    phone?: string;
    role: 'customer' | 'shop_owner' | 'admin';
    isActive: boolean;
    avatarUrl?: string;
    createdAt: string;
}

// Category Types
export interface Category {
    id: string;
    name: string;
    slug: string;
    description?: string;
    parentId?: string;
    imageUrl?: string;
    sortOrder: number;
    productCount?: number;
}

// Product Types
export interface ProductImage {
    id: string;
    url: string;
    isPrimary: boolean;
    sortOrder: number;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    categoryId: string;
    brand?: string;
    isActive: boolean;
    createdAt: string;
    images: ProductImage[];
    category?: Category;
}

// Shop Types
export interface Shop {
    id: string;
    name: string;
    slug: string;
    description?: string;
    logoUrl?: string;
    coverUrl?: string;
    ownerId?: string;
    isActive: boolean;
    address?: Address;
    rating?: number;
    reviewCount?: number;
    createdAt: string;
}

// ShopProduct Types
export interface ShopProduct {
    id: string;
    shopId: string;
    productId: string;
    price: number;
    compareAtPrice?: number;
    stock: number;
    isAvailable: boolean;
    sizes?: string[];
    colors?: string[];
    createdAt: string;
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
    latitude?: number;
    longitude?: number;
    isDefault?: boolean;
}

// Order Types
export interface OrderItem {
    id: string;
    shopProductId: string;
    productName: string;
    productImage: string;
    price: number;
    quantity: number;
    selectedSize?: string;
    selectedColor?: string;
}

export interface Order {
    id: string;
    userId: string;
    shopId: string;
    status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
    paymentMethod: string;
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
    subtotal: number;
    shippingCost: number;
    total: number;
    shippingAddress: Address;
    items: OrderItem[];
    createdAt: string;
    updatedAt: string;
}

// Review Types
export interface Review {
    id: string;
    userId: string;
    shopProductId: string;
    orderId?: string;
    rating: number;
    comment?: string;
    createdAt: string;
    user?: Pick<User, 'id' | 'fullName' | 'avatarUrl'>;
}

// API Response Types
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface ApiError {
    message: string;
    code?: string;
    statusCode: number;
}

// Filter Types
export interface ProductFilters {
    categoryId?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    brand?: string;
    sortBy?: 'price' | 'name' | 'createdAt' | 'popular';
    sortOrder?: 'asc' | 'desc';
    page?: number;
    pageSize?: number;
}
