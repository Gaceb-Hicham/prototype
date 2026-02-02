/**
 * VELORA Mobile - API Service
 * Centralized API communication layer
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_CONFIG } from '@/constants';
import type { ApiResponse, PaginatedResponse, Product, Category, Shop, ShopProduct, Order, User } from '@/types';

class ApiService {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: API_CONFIG.BASE_URL,
            timeout: API_CONFIG.TIMEOUT,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Request interceptor for auth token
        this.client.interceptors.request.use(
            async (config) => {
                // Token is stored in velora-auth by zustand persist
                const authData = await SecureStore.getItemAsync('velora-auth');
                if (authData) {
                    try {
                        const parsed = JSON.parse(authData);
                        const token = parsed?.state?.token;
                        if (token) {
                            config.headers.Authorization = `Bearer ${token}`;
                        }
                    } catch (e) {
                        console.warn('Failed to parse auth data:', e);
                    }
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Response interceptor for error handling
        this.client.interceptors.response.use(
            (response) => response,
            (error: AxiosError) => {
                if (error.response?.status === 401) {
                    // Handle token expiration - clear auth data
                    SecureStore.deleteItemAsync('velora-auth');
                }
                return Promise.reject(error);
            }
        );
    }

    // ============================================
    // AUTH
    // ============================================

    async register(data: {
        email: string;
        password: string;
        fullName: string;
        phone?: string;
    }): Promise<ApiResponse<{ user: User; token: string }>> {
        const response = await this.client.post('/auth/register', data);
        return response.data;
    }

    async login(email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
        const response = await this.client.post('/auth/login', { email, password });
        return response.data;
    }

    async getProfile(): Promise<ApiResponse<User>> {
        const response = await this.client.get('/auth/me');
        return response.data;
    }

    // ============================================
    // PRODUCTS
    // ============================================

    async discoverProducts(page = 1, limit = 20): Promise<ApiResponse<PaginatedResponse<Product>>> {
        const response = await this.client.get('/products/discover', {
            params: { page, limit },
        });
        return response.data;
    }

    async getTrendingProducts(): Promise<ApiResponse<Product[]>> {
        const response = await this.client.get('/products/trending');
        return response.data;
    }

    async searchProducts(params: {
        q?: string;
        categoryId?: string;
        minPrice?: number;
        maxPrice?: number;
        sortBy?: string;
        page?: number;
        limit?: number;
    }): Promise<ApiResponse<PaginatedResponse<Product>>> {
        const response = await this.client.get('/products/search', { params });
        return response.data;
    }

    async getProduct(id: string, userLocation?: { lat: number; lng: number }): Promise<ApiResponse<Product & { offers: ShopProduct[] }>> {
        const response = await this.client.get(`/products/${id}`, {
            params: userLocation,
        });
        return response.data;
    }

    async getSimilarProducts(id: string): Promise<ApiResponse<Product[]>> {
        const response = await this.client.get(`/products/${id}/similar`);
        return response.data;
    }

    // ============================================
    // CATEGORIES
    // ============================================

    async getCategories(): Promise<ApiResponse<Category[]>> {
        const response = await this.client.get('/categories');
        return response.data;
    }

    async getCategoryProducts(categoryId: string, page = 1): Promise<ApiResponse<PaginatedResponse<Product>>> {
        const response = await this.client.get(`/categories/${categoryId}/products`, {
            params: { page },
        });
        return response.data;
    }

    // ============================================
    // SHOPS
    // ============================================

    async getShops(location?: { lat: number; lng: number; radius?: number }): Promise<ApiResponse<Shop[]>> {
        const response = await this.client.get('/shops', { params: location });
        return response.data;
    }

    async getShop(idOrSlug: string): Promise<ApiResponse<Shop>> {
        const response = await this.client.get(`/shops/${idOrSlug}`);
        return response.data;
    }

    async getShopProducts(shopId: string, page = 1): Promise<ApiResponse<PaginatedResponse<ShopProduct>>> {
        const response = await this.client.get(`/shops/${shopId}/products`, {
            params: { page },
        });
        return response.data;
    }

    // ============================================
    // ORDERS
    // ============================================

    async createOrder(data: {
        shopId: string;
        items: Array<{
            shopProductId: string;
            quantity: number;
            attributes?: { size?: string; color?: string };
        }>;
        deliveryAddressId: string;
        paymentMethod: string;
        notes?: string;
    }): Promise<ApiResponse<Order>> {
        const response = await this.client.post('/orders', data);
        return response.data;
    }

    async getOrders(page = 1, status?: string): Promise<ApiResponse<PaginatedResponse<Order>>> {
        const response = await this.client.get('/orders', {
            params: { page, status },
        });
        return response.data;
    }

    async getOrder(id: string): Promise<ApiResponse<Order>> {
        const response = await this.client.get(`/orders/${id}`);
        return response.data;
    }

    async cancelOrder(id: string): Promise<ApiResponse<Order>> {
        const response = await this.client.patch(`/orders/${id}/cancel`);
        return response.data;
    }
}

export const api = new ApiService();
