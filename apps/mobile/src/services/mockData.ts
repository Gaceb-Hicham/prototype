/**
 * VELORA - Mock Data Service
 * Provides fallback data when API is unavailable
 */

import type { Product, Category, ShopProduct, Shop, User } from '@/types';

// ============================================
// MOCK CATEGORIES
// ============================================

export const MOCK_CATEGORIES: Category[] = [
    { id: '1', name: 'Robes', slug: 'robes', sortOrder: 1, imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400', productCount: 128 },
    { id: '2', name: 'Sacs', slug: 'sacs', sortOrder: 2, imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', productCount: 85 },
    { id: '3', name: 'Parfums', slug: 'parfums', sortOrder: 3, imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400', productCount: 64 },
    { id: '4', name: 'Bijoux', slug: 'bijoux', sortOrder: 4, imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400', productCount: 156 },
    { id: '5', name: 'Chaussures', slug: 'chaussures', sortOrder: 5, imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400', productCount: 92 },
    { id: '6', name: 'Montres', slug: 'montres', sortOrder: 6, imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400', productCount: 48 },
    { id: '7', name: 'Lunettes', slug: 'lunettes', sortOrder: 7, imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400', productCount: 67 },
    { id: '8', name: 'Accessoires', slug: 'accessoires', sortOrder: 8, imageUrl: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400', productCount: 234 },
];

// ============================================
// MOCK PRODUCTS
// ============================================

export const MOCK_PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Robe Soirée Élégante',
        slug: 'robe-soiree',
        description: 'Une robe élégante parfaite pour les occasions spéciales. Tissu de haute qualité avec une coupe flatteuse.',
        categoryId: '1',
        brand: 'Zara',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '1', url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800', isPrimary: true, sortOrder: 0 },
            { id: '2', url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800', isPrimary: false, sortOrder: 1 },
        ],
    },
    {
        id: '2',
        name: 'Sac Cuir Premium',
        slug: 'sac-cuir',
        description: 'Sac en cuir véritable avec finitions dorées. Parfait pour le quotidien ou les sorties.',
        categoryId: '2',
        brand: 'Michael Kors',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '3', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800', isPrimary: true, sortOrder: 0 },
        ],
    },
    {
        id: '3',
        name: 'Parfum Rose Intense',
        slug: 'parfum-rose',
        description: 'Un parfum envoûtant aux notes de rose et jasmin. Longue tenue.',
        categoryId: '3',
        brand: 'Dior',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '4', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800', isPrimary: true, sortOrder: 0 },
        ],
    },
    {
        id: '4',
        name: 'Collier Perles Fines',
        slug: 'collier-perles',
        description: 'Collier classique en perles de culture. Un bijou intemporel.',
        categoryId: '4',
        brand: 'Swarovski',
        isActive: true,
        createdAt: new Date().toISOString(),
        images: [
            { id: '5', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800', isPrimary: true, sortOrder: 0 },
        ],
    },
];

// ============================================
// MOCK SHOPS
// ============================================

export const MOCK_SHOPS: Shop[] = [
    {
        id: '1',
        name: 'Boutique Mode',
        slug: 'boutique-mode',
        description: 'Votre destination mode à Alger',
        isActive: true,
        rating: 4.8,
        reviewCount: 124,
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        name: 'Élégance Store',
        slug: 'elegance-store',
        description: 'Le luxe accessible',
        isActive: true,
        rating: 4.5,
        reviewCount: 89,
        createdAt: new Date().toISOString(),
    },
];

// ============================================
// MOCK SHOP PRODUCTS (Offers)
// ============================================

export const MOCK_OFFERS: ShopProduct[] = [
    {
        id: '1',
        shopId: '1',
        productId: '1',
        price: 12500,
        stock: 10,
        isAvailable: true,
        createdAt: new Date().toISOString(),
        product: MOCK_PRODUCTS[0],
        shop: MOCK_SHOPS[0],
    },
    {
        id: '2',
        shopId: '2',
        productId: '1',
        price: 13200,
        stock: 5,
        isAvailable: true,
        createdAt: new Date().toISOString(),
        product: MOCK_PRODUCTS[0],
        shop: MOCK_SHOPS[1],
    },
    {
        id: '3',
        shopId: '1',
        productId: '2',
        price: 8900,
        stock: 8,
        isAvailable: true,
        createdAt: new Date().toISOString(),
        product: MOCK_PRODUCTS[1],
        shop: MOCK_SHOPS[0],
    },
    {
        id: '4',
        shopId: '1',
        productId: '3',
        price: 15000,
        stock: 20,
        isAvailable: true,
        createdAt: new Date().toISOString(),
        product: MOCK_PRODUCTS[2],
        shop: MOCK_SHOPS[0],
    },
    {
        id: '5',
        shopId: '2',
        productId: '4',
        price: 22000,
        stock: 3,
        isAvailable: true,
        createdAt: new Date().toISOString(),
        product: MOCK_PRODUCTS[3],
        shop: MOCK_SHOPS[1],
    },
];

// ============================================
// MOCK USER (for demo login)
// ============================================

export const MOCK_USER: User = {
    id: 'demo-user-1',
    email: 'demo@velora.dz',
    fullName: 'Utilisateur Demo',
    phone: '+213 555 123 456',
    role: 'customer',
    isActive: true,
    createdAt: new Date().toISOString(),
};

export const MOCK_SHOP_OWNER: User = {
    id: 'demo-shop-owner',
    email: 'boutique@velora.dz',
    fullName: 'Propriétaire Boutique',
    role: 'shop_owner',
    isActive: true,
    createdAt: new Date().toISOString(),
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get product by ID from mock data
 */
export function getMockProduct(id: string): Product | undefined {
    return MOCK_PRODUCTS.find(p => p.id === id);
}

/**
 * Get offers for a product from mock data
 */
export function getMockOffersForProduct(productId: string): ShopProduct[] {
    return MOCK_OFFERS.filter(o => o.productId === productId);
}

/**
 * Get products by category from mock data
 */
export function getMockProductsByCategory(categoryId: string): Product[] {
    return MOCK_PRODUCTS.filter(p => p.categoryId === categoryId);
}

/**
 * Simulate login with demo credentials
 */
export function mockLogin(email: string, password: string): { user: User; token: string } | null {
    // Accept any email/password for demo, but special case for shop owner
    if (email.includes('boutique') || email.includes('shop')) {
        return { user: MOCK_SHOP_OWNER, token: 'mock-token-shop-owner' };
    }
    return { user: { ...MOCK_USER, email }, token: 'mock-token-customer' };
}

/**
 * Simulate registration
 */
export function mockRegister(data: { email: string; fullName: string }): { user: User; token: string } {
    return {
        user: {
            ...MOCK_USER,
            id: `user-${Date.now()}`,
            email: data.email,
            fullName: data.fullName,
        },
        token: `mock-token-${Date.now()}`,
    };
}
