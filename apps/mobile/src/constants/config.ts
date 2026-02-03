/**
 * VELORA API Configuration
 */

// API Base URLs
export const API_CONFIG = {
    BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api/v1',
    TIMEOUT: 30000,
    VERSION: 'v1',
} as const;

// Stripe Configuration
export const STRIPE_CONFIG = {
    PUBLISHABLE_KEY: process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || '',
    MERCHANT_ID: 'merchant.com.velora.app',
    CURRENCY: 'DZD', // Algerian Dinar
    COUNTRY: 'DZ',   // Algeria
} as const;

// Stripe publishable key shorthand
export const STRIPE_PUBLISHABLE_KEY = STRIPE_CONFIG.PUBLISHABLE_KEY;

// App Configuration
export const APP_CONFIG = {
    NAME: 'VELORA',
    VERSION: '1.0.0',
    SUPPORT_EMAIL: 'support@velora.dz',
    DEFAULT_LOCALE: 'fr-DZ',
    SUPPORTED_LOCALES: ['fr', 'ar', 'en'],
} as const;

// Pagination
export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 20,
    MAX_PAGE_SIZE: 50,
} as const;

// Location Configuration
export const LOCATION_CONFIG = {
    DEFAULT_COUNTRY: 'DZ',
    DEFAULT_CITY: 'Alger',
    MAX_DISTANCE_KM: 50, // Maximum search radius
    DEFAULT_COORDS: {
        latitude: 36.7538,  // Algiers
        longitude: 3.0588,
    },
} as const;

// Payment Methods
export const PAYMENT_METHODS = {
    CARD: 'card',
    APPLE_PAY: 'apple_pay',
    GOOGLE_PAY: 'google_pay',
    CASH_ON_DELIVERY: 'cash_on_delivery',
    PREPAID_DELIVERY: 'prepaid_delivery', // Shipping paid, product COD
} as const;

export type PaymentMethod = typeof PAYMENT_METHODS[keyof typeof PAYMENT_METHODS];

// Order Statuses
export const ORDER_STATUS = {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    PROCESSING: 'processing',
    SHIPPED: 'shipped',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled',
    REFUNDED: 'refunded',
} as const;

export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];

// User Roles
export const USER_ROLES = {
    CUSTOMER: 'customer',
    SHOP_OWNER: 'shop_owner',
    ADMIN: 'admin',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

// Product Availability
export const AVAILABILITY = {
    IN_STOCK: 'in_stock',
    OUT_OF_STOCK: 'out_of_stock',
    LIMITED: 'limited',
} as const;

export type Availability = typeof AVAILABILITY[keyof typeof AVAILABILITY];
