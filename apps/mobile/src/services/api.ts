/**
 * VELORA - Local Data Service
 * Provides data without any network calls - 100% offline
 */

import { mockCategories, mockProducts, mockShops, mockShopProducts, mockUsers } from './mockData';
import type { Category, Product, Shop, ShopProduct, User } from '@/types';

// Simulated delay for realistic UX
const simulateDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Local API Service - No network calls, all data is local
 */
class LocalApiService {
    // ============================================
    // Products
    // ============================================

    async getProducts(): Promise<Product[]> {
        await simulateDelay();
        return mockProducts;
    }

    async getProductById(id: string): Promise<Product | null> {
        await simulateDelay();
        return mockProducts.find(p => p.id === id) || null;
    }

    async searchProducts(query: string): Promise<Product[]> {
        await simulateDelay();
        const lowerQuery = query.toLowerCase();
        return mockProducts.filter(p =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery) ||
            p.brand.toLowerCase().includes(lowerQuery)
        );
    }

    async getProductsByCategory(categoryId: string): Promise<Product[]> {
        await simulateDelay();
        return mockProducts.filter(p => p.categoryId === categoryId);
    }

    async getTrendingProducts(): Promise<Product[]> {
        await simulateDelay();
        return mockProducts.filter(p => p.isTrending);
    }

    async getNewProducts(): Promise<Product[]> {
        await simulateDelay();
        return mockProducts.filter(p => p.isNew);
    }

    // ============================================
    // Categories
    // ============================================

    async getCategories(): Promise<Category[]> {
        await simulateDelay();
        return mockCategories;
    }

    async getCategoryById(id: string): Promise<Category | null> {
        await simulateDelay();
        return mockCategories.find(c => c.id === id) || null;
    }

    // ============================================
    // Shops
    // ============================================

    async getShops(): Promise<Shop[]> {
        await simulateDelay();
        return mockShops;
    }

    async getShopById(id: string): Promise<Shop | null> {
        await simulateDelay();
        return mockShops.find(s => s.id === id) || null;
    }

    // ============================================
    // Shop Products (Offers)
    // ============================================

    async getShopProductsByProduct(productId: string): Promise<ShopProduct[]> {
        await simulateDelay();
        return mockShopProducts.filter(sp => sp.productId === productId);
    }

    async getShopProductsByShop(shopId: string): Promise<ShopProduct[]> {
        await simulateDelay();
        return mockShopProducts.filter(sp => sp.shopId === shopId);
    }

    // ============================================
    // Authentication (Mock)
    // ============================================

    async login(email: string, _password: string): Promise<{ user: User; token: string } | null> {
        await simulateDelay(500);
        const user = mockUsers.find(u => u.email === email);
        if (user) {
            return { user, token: 'mock-token-' + Date.now() };
        }
        return null;
    }

    async register(data: { name: string; email: string; password: string }): Promise<{ user: User; token: string }> {
        await simulateDelay(500);
        const newUser: User = {
            id: 'user-' + Date.now(),
            email: data.email,
            firstName: data.name.split(' ')[0] || data.name,
            lastName: data.name.split(' ')[1] || '',
            phone: '',
            role: 'customer',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        return { user: newUser, token: 'mock-token-' + Date.now() };
    }

    async getProfile(): Promise<User | null> {
        await simulateDelay();
        return mockUsers[0] || null;
    }
}

// Export singleton instance
export const apiService = new LocalApiService();
export default apiService;
