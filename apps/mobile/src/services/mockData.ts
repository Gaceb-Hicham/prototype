/**
 * VELORA - Mock Data for Offline Mode
 * Women's Fashion E-Commerce - Matching Original Mockup Design
 */

import type { Category, Product, Shop, ShopProduct, User } from '@/types';

// ============================================
// Categories - Women's Fashion
// ============================================
export const mockCategories: Category[] = [
    {
        id: 'cat-1',
        name: 'Robes',
        description: 'Robes élégantes pour toutes les occasions',
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
        imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
        productCount: 45,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-2',
        name: 'Tops & Blouses',
        description: 'Hauts et chemisiers raffinés',
        image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400',
        imageUrl: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400',
        productCount: 38,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-3',
        name: 'Sacs à Main',
        description: 'Sacs de luxe et maroquinerie',
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
        productCount: 28,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-4',
        name: 'Bijoux',
        description: 'Colliers, boucles et bracelets',
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        productCount: 52,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-5',
        name: 'Chaussures',
        description: 'Talons, sandales et escarpins',
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        productCount: 35,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-6',
        name: 'Parfums',
        description: 'Fragrances de luxe',
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400',
        imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400',
        productCount: 24,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
];

// ============================================
// Products - Women's Fashion (Matching Mockup)
// ============================================
export const mockProducts: Product[] = [
    // NEW ARRIVALS - Featured Products
    {
        id: 'prod-1',
        name: 'The Aurelia Blouse',
        description: 'Blouse en soie fluide avec détails dorés brodés à la main. Coupe élégante parfaite pour les occasions spéciales.',
        brand: 'VELORA',
        categoryId: 'cat-2',
        basePrice: 45000, // 450 DZD-style
        images: [
            { id: 'img-1', url: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600', isPrimary: true },
        ],
        specifications: { material: 'Soie 100%', sizes: 'S, M, L, XL' },
        isTrending: false,
        isNew: true,
        averageRating: 4.9,
        reviewCount: 42,
        createdAt: '2024-01-15T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z',
    },
    {
        id: 'prod-2',
        name: 'The Seraphina Tote',
        description: 'Sac fourre-tout en cuir italien véritable avec finitions dorées. Design intemporel et pratique.',
        brand: 'VELORA',
        categoryId: 'cat-3',
        basePrice: 120000, // 1,200 DZD-style
        images: [
            { id: 'img-2', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600', isPrimary: true },
        ],
        specifications: { material: 'Cuir italien', dimensions: '35x28x15cm' },
        isTrending: true,
        isNew: true,
        averageRating: 4.8,
        reviewCount: 78,
        createdAt: '2024-01-20T00:00:00Z',
        updatedAt: '2024-01-20T00:00:00Z',
    },
    {
        id: 'prod-3',
        name: 'The Céleste',
        description: 'Robe de soirée bleu nuit avec broderies dorées. Silhouette flatteuse et tissu fluide.',
        brand: 'VELORA',
        categoryId: 'cat-1',
        basePrice: 68000, // 680 DZD-style
        images: [
            { id: 'img-3', url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600', isPrimary: true },
        ],
        specifications: { material: 'Satin et tulle', sizes: 'XS-XXL' },
        isTrending: true,
        isNew: true,
        averageRating: 5.0,
        reviewCount: 156,
        createdAt: '2024-01-22T00:00:00Z',
        updatedAt: '2024-01-22T00:00:00Z',
    },
    // TRENDING NOW - Featured Products
    {
        id: 'prod-4',
        name: 'The Luna Heels',
        description: 'Escarpins dorés à talons sculptés. Design audacieux pour les femmes confiantes.',
        brand: 'VELORA',
        categoryId: 'cat-5',
        basePrice: 35000, // 350 DZD-style
        images: [
            { id: 'img-4', url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600', isPrimary: true },
        ],
        specifications: { heel: '10cm', material: 'Cuir verni' },
        isTrending: true,
        isNew: false,
        averageRating: 4.7,
        reviewCount: 89,
        createdAt: '2024-01-10T00:00:00Z',
        updatedAt: '2024-01-10T00:00:00Z',
    },
    {
        id: 'prod-5',
        name: 'The Stella Necklace',
        description: 'Collier en or 18 carats avec pendentif étoile incrusté de cristaux Swarovski.',
        brand: 'VELORA',
        categoryId: 'cat-4',
        basePrice: 32000, // 320 DZD-style
        images: [
            { id: 'img-5', url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600', isPrimary: true },
        ],
        specifications: { material: 'Or 18K', length: '45cm' },
        isTrending: true,
        isNew: false,
        averageRating: 4.9,
        reviewCount: 134,
        createdAt: '2024-01-08T00:00:00Z',
        updatedAt: '2024-01-08T00:00:00Z',
    },
    // Additional Products
    {
        id: 'prod-6',
        name: 'The Aurora Dress',
        description: 'Robe midi fluide en satin rose poudré avec ceinture dorée amovible.',
        brand: 'VELORA',
        categoryId: 'cat-1',
        basePrice: 55000,
        images: [
            { id: 'img-6', url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600', isPrimary: true },
        ],
        specifications: { material: 'Satin', sizes: 'S-XL' },
        isTrending: false,
        isNew: true,
        averageRating: 4.8,
        reviewCount: 67,
        createdAt: '2024-01-18T00:00:00Z',
        updatedAt: '2024-01-18T00:00:00Z',
    },
    {
        id: 'prod-7',
        name: 'The Pearl Clutch',
        description: 'Pochette de soirée ornée de perles, parfaite pour les galas et événements.',
        brand: 'VELORA',
        categoryId: 'cat-3',
        basePrice: 28000,
        images: [
            { id: 'img-7', url: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600', isPrimary: true },
        ],
        specifications: { material: 'Satin et perles', size: 'Small' },
        isTrending: true,
        isNew: false,
        averageRating: 4.6,
        reviewCount: 45,
        createdAt: '2024-01-05T00:00:00Z',
        updatedAt: '2024-01-05T00:00:00Z',
    },
    {
        id: 'prod-8',
        name: 'The Élégance Perfume',
        description: 'Eau de parfum florale avec notes de jasmin, rose et bois de santal.',
        brand: 'VELORA',
        categoryId: 'cat-6',
        basePrice: 18500,
        images: [
            { id: 'img-8', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600', isPrimary: true },
        ],
        specifications: { volume: '100ml', type: 'Eau de Parfum' },
        isTrending: false,
        isNew: true,
        averageRating: 4.9,
        reviewCount: 203,
        createdAt: '2024-01-25T00:00:00Z',
        updatedAt: '2024-01-25T00:00:00Z',
    },
    {
        id: 'prod-9',
        name: 'The Velvet Blazer',
        description: 'Blazer en velours bleu nuit avec boutons dorés et doublure en soie.',
        brand: 'VELORA',
        categoryId: 'cat-2',
        basePrice: 89000,
        images: [
            { id: 'img-9', url: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600', isPrimary: true },
        ],
        specifications: { material: 'Velours', sizes: 'XS-L' },
        isTrending: true,
        isNew: false,
        averageRating: 4.7,
        reviewCount: 56,
        createdAt: '2024-01-12T00:00:00Z',
        updatedAt: '2024-01-12T00:00:00Z',
    },
    {
        id: 'prod-10',
        name: 'The Crystal Earrings',
        description: 'Boucles d\'oreilles pendantes avec cristaux et finitions en or rose.',
        brand: 'VELORA',
        categoryId: 'cat-4',
        basePrice: 15000,
        images: [
            { id: 'img-10', url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600', isPrimary: true },
        ],
        specifications: { material: 'Or rose 14K', length: '5cm' },
        isTrending: false,
        isNew: true,
        averageRating: 4.8,
        reviewCount: 98,
        createdAt: '2024-01-20T00:00:00Z',
        updatedAt: '2024-01-20T00:00:00Z',
    },
];

// ============================================
// Shops - Fashion Boutiques Algérie
// ============================================
export const mockShops: Shop[] = [
    {
        id: 'shop-1',
        name: 'Boutique Élégance',
        description: 'Mode féminine de luxe au cœur d\'Alger',
        address: '15 Rue Didouche Mourad, Alger Centre',
        logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200',
        phone: '+213 21 74 56 78',
        email: 'contact@elegance.dz',
        rating: 4.9,
        reviewCount: 234,
        isVerified: true,
        createdAt: '2023-06-01T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z',
    },
    {
        id: 'shop-2',
        name: 'Maison VELORA',
        description: 'La référence de la mode féminine algérienne',
        address: '42 Boulevard Colonel Amirouche, Alger',
        logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200',
        phone: '+213 21 63 89 01',
        email: 'info@maisonvelora.dz',
        rating: 5.0,
        reviewCount: 567,
        isVerified: true,
        createdAt: '2023-03-15T00:00:00Z',
        updatedAt: '2024-01-20T00:00:00Z',
    },
    {
        id: 'shop-3',
        name: 'Galerie Sophia',
        description: 'Accessoires et bijoux de créateurs',
        address: '78 Rue des Frères Bouadou, Bir Mourad Raïs',
        logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200',
        phone: '+213 21 54 12 34',
        email: 'contact@galeriesophia.dz',
        rating: 4.8,
        reviewCount: 189,
        isVerified: true,
        createdAt: '2023-09-01T00:00:00Z',
        updatedAt: '2024-01-10T00:00:00Z',
    },
];

// ============================================
// Shop Products (Offers)
// ============================================
export const mockShopProducts: ShopProduct[] = [
    // Boutique Élégance
    { id: 'sp-1', shopId: 'shop-1', productId: 'prod-1', price: 44000, stock: 15, isAvailable: true, createdAt: '2024-01-15T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
    { id: 'sp-2', shopId: 'shop-1', productId: 'prod-3', price: 65000, stock: 8, isAvailable: true, createdAt: '2024-01-22T00:00:00Z', updatedAt: '2024-01-22T00:00:00Z' },
    { id: 'sp-3', shopId: 'shop-1', productId: 'prod-6', price: 52000, stock: 12, isAvailable: true, createdAt: '2024-01-18T00:00:00Z', updatedAt: '2024-01-18T00:00:00Z' },

    // Maison VELORA
    { id: 'sp-4', shopId: 'shop-2', productId: 'prod-2', price: 115000, stock: 5, isAvailable: true, createdAt: '2024-01-20T00:00:00Z', updatedAt: '2024-01-20T00:00:00Z' },
    { id: 'sp-5', shopId: 'shop-2', productId: 'prod-3', price: 68000, stock: 10, isAvailable: true, createdAt: '2024-01-22T00:00:00Z', updatedAt: '2024-01-22T00:00:00Z' },
    { id: 'sp-6', shopId: 'shop-2', productId: 'prod-4', price: 33000, stock: 20, isAvailable: true, createdAt: '2024-01-10T00:00:00Z', updatedAt: '2024-01-10T00:00:00Z' },
    { id: 'sp-7', shopId: 'shop-2', productId: 'prod-8', price: 17500, stock: 30, isAvailable: true, createdAt: '2024-01-25T00:00:00Z', updatedAt: '2024-01-25T00:00:00Z' },

    // Galerie Sophia
    { id: 'sp-8', shopId: 'shop-3', productId: 'prod-5', price: 30000, stock: 25, isAvailable: true, createdAt: '2024-01-08T00:00:00Z', updatedAt: '2024-01-08T00:00:00Z' },
    { id: 'sp-9', shopId: 'shop-3', productId: 'prod-7', price: 26000, stock: 18, isAvailable: true, createdAt: '2024-01-05T00:00:00Z', updatedAt: '2024-01-05T00:00:00Z' },
    { id: 'sp-10', shopId: 'shop-3', productId: 'prod-10', price: 14000, stock: 40, isAvailable: true, createdAt: '2024-01-20T00:00:00Z', updatedAt: '2024-01-20T00:00:00Z' },
];

// ============================================
// Users
// ============================================
export const mockUsers: User[] = [
    {
        id: 'user-1',
        email: 'demo@velora.app',
        firstName: 'Amira',
        lastName: 'Benali',
        phone: '+213 5 55 12 34 56',
        role: 'customer',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z',
    },
];

// ============================================
// Helper Functions
// ============================================
export const getMockCategories = () => mockCategories;
export const getMockProducts = () => mockProducts;
export const getMockShops = () => mockShops;
export const getMockShopProducts = () => mockShopProducts;
export const getMockUsers = () => mockUsers;

export const getMockProductById = (id: string) => mockProducts.find(p => p.id === id);
export const getMockCategoryById = (id: string) => mockCategories.find(c => c.id === id);
export const getMockShopById = (id: string) => mockShops.find(s => s.id === id);

export const getMockProductsByCategory = (categoryId: string) =>
    mockProducts.filter(p => p.categoryId === categoryId);

export const getMockShopProductsByProductId = (productId: string) =>
    mockShopProducts.filter(sp => sp.productId === productId);

export const getMockTrendingProducts = () => mockProducts.filter(p => p.isTrending);
export const getMockNewProducts = () => mockProducts.filter(p => p.isNew);

// Authentication helpers
export const mockLogin = (email: string, _password: string) => {
    const user = mockUsers.find(u => u.email === email);
    if (user) {
        return { user, token: 'mock-token-' + Date.now() };
    }
    return {
        user: {
            ...mockUsers[0],
            email,
        },
        token: 'mock-token-' + Date.now()
    };
};

export const mockRegister = (data: { email: string; fullName: string }) => {
    const newUser: User = {
        id: 'user-' + Date.now(),
        email: data.email,
        firstName: data.fullName.split(' ')[0] || data.fullName,
        lastName: data.fullName.split(' ')[1] || '',
        phone: '',
        role: 'customer',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    return { user: newUser, token: 'mock-token-' + Date.now() };
};
