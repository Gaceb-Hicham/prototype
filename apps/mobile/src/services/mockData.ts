/**
 * VELORA - Mock Data for Offline Mode
 * Complete dataset with local image references
 */

import type { Category, Product, Shop, ShopProduct, User } from '@/types';

// ============================================
// Categories
// ============================================
export const mockCategories: Category[] = [
    {
        id: 'cat-1',
        name: 'Électronique',
        description: 'Smartphones, ordinateurs et gadgets',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
        productCount: 24,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-2',
        name: 'Mode',
        description: 'Vêtements, chaussures et accessoires',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400',
        productCount: 56,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-3',
        name: 'Maison & Jardin',
        description: 'Meubles, décoration et jardinage',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
        productCount: 38,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-4',
        name: 'Sport & Loisirs',
        description: 'Équipements sportifs et activités',
        image: 'https://images.unsplash.com/photo-1461896836934- voices-23?w=400',
        productCount: 42,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-5',
        name: 'Beauté & Santé',
        description: 'Cosmétiques et bien-être',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
        productCount: 31,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
    {
        id: 'cat-6',
        name: 'Alimentation',
        description: 'Produits alimentaires et boissons',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400',
        productCount: 67,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
    },
];

// ============================================
// Products
// ============================================
export const mockProducts: Product[] = [
    // Électronique
    {
        id: 'prod-1',
        name: 'iPhone 15 Pro Max',
        description: 'Le dernier smartphone Apple avec puce A17 Pro, écran Super Retina XDR et système photo professionnel.',
        brand: 'Apple',
        categoryId: 'cat-1',
        basePrice: 1479.00,
        images: [
            { id: 'img-1', url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600', isPrimary: true },
        ],
        specifications: { storage: '256GB', color: 'Titane naturel' },
        isTrending: true,
        isNew: true,
        averageRating: 4.9,
        reviewCount: 128,
        createdAt: '2024-01-15T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z',
    },
    {
        id: 'prod-2',
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Smartphone premium avec S Pen intégré, caméra 200MP et IA Galaxy.',
        brand: 'Samsung',
        categoryId: 'cat-1',
        basePrice: 1369.00,
        images: [
            { id: 'img-2', url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600', isPrimary: true },
        ],
        specifications: { storage: '256GB', color: 'Violet Titane' },
        isTrending: true,
        isNew: true,
        averageRating: 4.8,
        reviewCount: 95,
        createdAt: '2024-01-20T00:00:00Z',
        updatedAt: '2024-01-20T00:00:00Z',
    },
    {
        id: 'prod-3',
        name: 'MacBook Pro 14"',
        description: 'Ordinateur portable professionnel avec puce M3 Pro, écran Liquid Retina XDR.',
        brand: 'Apple',
        categoryId: 'cat-1',
        basePrice: 2399.00,
        images: [
            { id: 'img-3', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600', isPrimary: true },
        ],
        specifications: { ram: '18GB', storage: '512GB SSD' },
        isTrending: true,
        isNew: false,
        averageRating: 4.9,
        reviewCount: 76,
        createdAt: '2024-01-10T00:00:00Z',
        updatedAt: '2024-01-10T00:00:00Z',
    },
    {
        id: 'prod-4',
        name: 'Sony WH-1000XM5',
        description: 'Casque sans fil avec réduction de bruit leader du marché et audio haute résolution.',
        brand: 'Sony',
        categoryId: 'cat-1',
        basePrice: 379.00,
        images: [
            { id: 'img-4', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600', isPrimary: true },
        ],
        specifications: { type: 'Over-ear', battery: '30h' },
        isTrending: false,
        isNew: false,
        averageRating: 4.7,
        reviewCount: 234,
        createdAt: '2024-01-05T00:00:00Z',
        updatedAt: '2024-01-05T00:00:00Z',
    },
    // Mode
    {
        id: 'prod-5',
        name: 'Sneakers Nike Air Max 97',
        description: 'Chaussures de sport iconiques avec coussin Air-Sole visible sur toute la longueur.',
        brand: 'Nike',
        categoryId: 'cat-2',
        basePrice: 189.00,
        images: [
            { id: 'img-5', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', isPrimary: true },
        ],
        specifications: { size: '42', color: 'Blanc/Argent' },
        isTrending: true,
        isNew: false,
        averageRating: 4.6,
        reviewCount: 189,
        createdAt: '2024-01-08T00:00:00Z',
        updatedAt: '2024-01-08T00:00:00Z',
    },
    {
        id: 'prod-6',
        name: 'Sac à Main Louis Vuitton Neverfull',
        description: 'Sac fourre-tout emblématique en toile Monogram avec pochette amovible.',
        brand: 'Louis Vuitton',
        categoryId: 'cat-2',
        basePrice: 1590.00,
        images: [
            { id: 'img-6', url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600', isPrimary: true },
        ],
        specifications: { material: 'Toile Monogram', size: 'MM' },
        isTrending: true,
        isNew: false,
        averageRating: 4.9,
        reviewCount: 67,
        createdAt: '2024-01-12T00:00:00Z',
        updatedAt: '2024-01-12T00:00:00Z',
    },
    {
        id: 'prod-7',
        name: 'Montre Omega Seamaster',
        description: 'Montre de plongée professionnelle en acier inoxydable, étanche à 300m.',
        brand: 'Omega',
        categoryId: 'cat-2',
        basePrice: 5400.00,
        images: [
            { id: 'img-7', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600', isPrimary: true },
        ],
        specifications: { movement: 'Automatique', diameter: '42mm' },
        isTrending: false,
        isNew: true,
        averageRating: 4.8,
        reviewCount: 42,
        createdAt: '2024-01-25T00:00:00Z',
        updatedAt: '2024-01-25T00:00:00Z',
    },
    // Maison & Jardin
    {
        id: 'prod-8',
        name: 'Canapé Scandinave 3 Places',
        description: 'Canapé moderne en tissu texturé avec pieds en bois de chêne naturel.',
        brand: 'Nordic Living',
        categoryId: 'cat-3',
        basePrice: 899.00,
        images: [
            { id: 'img-8', url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600', isPrimary: true },
        ],
        specifications: { material: 'Tissu', dimensions: '220x90x85cm' },
        isTrending: false,
        isNew: true,
        averageRating: 4.5,
        reviewCount: 56,
        createdAt: '2024-01-18T00:00:00Z',
        updatedAt: '2024-01-18T00:00:00Z',
    },
    {
        id: 'prod-9',
        name: 'Lampe Design Arco',
        description: 'Lampadaire arc design italien avec base en marbre et abat-jour aluminium.',
        brand: 'Flos',
        categoryId: 'cat-3',
        basePrice: 2890.00,
        images: [
            { id: 'img-9', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600', isPrimary: true },
        ],
        specifications: { height: '240cm', material: 'Marbre/Aluminium' },
        isTrending: true,
        isNew: false,
        averageRating: 4.7,
        reviewCount: 28,
        createdAt: '2024-01-03T00:00:00Z',
        updatedAt: '2024-01-03T00:00:00Z',
    },
    // Sport & Loisirs
    {
        id: 'prod-10',
        name: 'Vélo Électrique VanMoof S5',
        description: 'Vélo électrique urbain intelligent avec antivol intégré et application mobile.',
        brand: 'VanMoof',
        categoryId: 'cat-4',
        basePrice: 2998.00,
        images: [
            { id: 'img-10', url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600', isPrimary: true },
        ],
        specifications: { range: '60-150km', speed: '25km/h' },
        isTrending: true,
        isNew: true,
        averageRating: 4.6,
        reviewCount: 89,
        createdAt: '2024-01-22T00:00:00Z',
        updatedAt: '2024-01-22T00:00:00Z',
    },
    // Beauté & Santé
    {
        id: 'prod-11',
        name: 'Dyson Airwrap Complete',
        description: 'Styler multifonction qui utilise l\'air pour boucler, onduler et lisser.',
        brand: 'Dyson',
        categoryId: 'cat-5',
        basePrice: 549.00,
        images: [
            { id: 'img-11', url: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=600', isPrimary: true },
        ],
        specifications: { attachments: '6', voltage: '220-240V' },
        isTrending: true,
        isNew: false,
        averageRating: 4.8,
        reviewCount: 156,
        createdAt: '2024-01-07T00:00:00Z',
        updatedAt: '2024-01-07T00:00:00Z',
    },
    {
        id: 'prod-12',
        name: 'Parfum Chanel N°5',
        description: 'Le parfum iconique avec notes d\'ylang-ylang, rose et jasmin.',
        brand: 'Chanel',
        categoryId: 'cat-5',
        basePrice: 135.00,
        images: [
            { id: 'img-12', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600', isPrimary: true },
        ],
        specifications: { volume: '100ml', type: 'Eau de Parfum' },
        isTrending: false,
        isNew: false,
        averageRating: 4.9,
        reviewCount: 312,
        createdAt: '2024-01-02T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
    },
];

// ============================================
// Shops
// ============================================
export const mockShops: Shop[] = [
    {
        id: 'shop-1',
        name: 'TechZone',
        description: 'Spécialiste en électronique et gadgets high-tech',
        address: '15 Avenue des Champs-Élysées, 75008 Paris',
        logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200',
        phone: '+33 1 42 56 78 90',
        email: 'contact@techzone.fr',
        rating: 4.8,
        reviewCount: 567,
        isVerified: true,
        createdAt: '2023-06-01T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z',
    },
    {
        id: 'shop-2',
        name: 'Fashion Gallery',
        description: 'Boutique de mode et accessoires de luxe',
        address: '42 Rue du Faubourg Saint-Honoré, 75008 Paris',
        logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200',
        phone: '+33 1 45 67 89 01',
        email: 'info@fashiongallery.fr',
        rating: 4.9,
        reviewCount: 234,
        isVerified: true,
        createdAt: '2023-03-15T00:00:00Z',
        updatedAt: '2024-01-20T00:00:00Z',
    },
    {
        id: 'shop-3',
        name: 'Home & Style',
        description: 'Mobilier et décoration contemporaine',
        address: '78 Boulevard Haussmann, 75009 Paris',
        logo: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200',
        phone: '+33 1 48 90 12 34',
        email: 'contact@homestyle.fr',
        rating: 4.6,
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
    // TechZone offers
    { id: 'sp-1', shopId: 'shop-1', productId: 'prod-1', price: 1449.00, stock: 15, isAvailable: true, createdAt: '2024-01-15T00:00:00Z', updatedAt: '2024-01-15T00:00:00Z' },
    { id: 'sp-2', shopId: 'shop-1', productId: 'prod-2', price: 1299.00, stock: 20, isAvailable: true, createdAt: '2024-01-20T00:00:00Z', updatedAt: '2024-01-20T00:00:00Z' },
    { id: 'sp-3', shopId: 'shop-1', productId: 'prod-3', price: 2299.00, stock: 8, isAvailable: true, createdAt: '2024-01-10T00:00:00Z', updatedAt: '2024-01-10T00:00:00Z' },
    { id: 'sp-4', shopId: 'shop-1', productId: 'prod-4', price: 349.00, stock: 35, isAvailable: true, createdAt: '2024-01-05T00:00:00Z', updatedAt: '2024-01-05T00:00:00Z' },

    // Fashion Gallery offers
    { id: 'sp-5', shopId: 'shop-2', productId: 'prod-5', price: 179.00, stock: 25, isAvailable: true, createdAt: '2024-01-08T00:00:00Z', updatedAt: '2024-01-08T00:00:00Z' },
    { id: 'sp-6', shopId: 'shop-2', productId: 'prod-6', price: 1590.00, stock: 5, isAvailable: true, createdAt: '2024-01-12T00:00:00Z', updatedAt: '2024-01-12T00:00:00Z' },
    { id: 'sp-7', shopId: 'shop-2', productId: 'prod-7', price: 5200.00, stock: 3, isAvailable: true, createdAt: '2024-01-25T00:00:00Z', updatedAt: '2024-01-25T00:00:00Z' },
    { id: 'sp-8', shopId: 'shop-2', productId: 'prod-12', price: 129.00, stock: 40, isAvailable: true, createdAt: '2024-01-02T00:00:00Z', updatedAt: '2024-01-02T00:00:00Z' },

    // Home & Style offers
    { id: 'sp-9', shopId: 'shop-3', productId: 'prod-8', price: 849.00, stock: 6, isAvailable: true, createdAt: '2024-01-18T00:00:00Z', updatedAt: '2024-01-18T00:00:00Z' },
    { id: 'sp-10', shopId: 'shop-3', productId: 'prod-9', price: 2790.00, stock: 2, isAvailable: true, createdAt: '2024-01-03T00:00:00Z', updatedAt: '2024-01-03T00:00:00Z' },
];

// ============================================
// Users
// ============================================
export const mockUsers: User[] = [
    {
        id: 'user-1',
        email: 'demo@velora.app',
        firstName: 'Jean',
        lastName: 'Dupont',
        phone: '+33 6 12 34 56 78',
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
    // For demo purposes, allow any login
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
