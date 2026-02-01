/**
 * VELORA API - Products Routes
 * Product discovery, search, and detail with multi-shop pricing
 */

import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../index.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';

export const productsRouter = Router();

// Get discovery products (unique products, no price shown)
productsRouter.get('/discover', async (req, res, next) => {
    try {
        const { page = '1', limit = '20' } = req.query;
        const pageNum = parseInt(page as string);
        const limitNum = Math.min(parseInt(limit as string), 50);

        const products = await prisma.product.findMany({
            where: { isActive: true },
            include: {
                category: true,
                images: {
                    orderBy: { sortOrder: 'asc' },
                },
            },
            take: limitNum,
            skip: (pageNum - 1) * limitNum,
            orderBy: { createdAt: 'desc' },
        });

        const total = await prisma.product.count({ where: { isActive: true } });

        res.json({
            success: true,
            data: {
                items: products,
                page: pageNum,
                pageSize: limitNum,
                total,
                totalPages: Math.ceil(total / limitNum),
            },
        });
    } catch (error) {
        next(error);
    }
});

// Get trending products
productsRouter.get('/trending', async (req, res, next) => {
    try {
        // In production, this would use analytics data
        const products = await prisma.product.findMany({
            where: { isActive: true },
            include: {
                category: true,
                images: {
                    where: { isPrimary: true },
                },
            },
            take: 10,
            orderBy: { createdAt: 'desc' },
        });

        res.json({
            success: true,
            data: products,
        });
    } catch (error) {
        next(error);
    }
});

// Search products
productsRouter.get('/search', async (req, res, next) => {
    try {
        const {
            q,
            categoryId,
            minPrice,
            maxPrice,
            brand,
            sortBy = 'popular',
            page = '1',
            limit = '20',
        } = req.query;

        const pageNum = parseInt(page as string);
        const limitNum = Math.min(parseInt(limit as string), 50);

        const where: any = { isActive: true };

        if (q) {
            where.OR = [
                { name: { contains: q as string, mode: 'insensitive' } },
                { description: { contains: q as string, mode: 'insensitive' } },
                { brand: { contains: q as string, mode: 'insensitive' } },
            ];
        }

        if (categoryId) {
            where.categoryId = categoryId;
        }

        if (brand) {
            where.brand = { contains: brand as string, mode: 'insensitive' };
        }

        const orderBy: any = {};
        switch (sortBy) {
            case 'newest':
                orderBy.createdAt = 'desc';
                break;
            case 'name_asc':
                orderBy.name = 'asc';
                break;
            case 'name_desc':
                orderBy.name = 'desc';
                break;
            default:
                orderBy.createdAt = 'desc';
        }

        const products = await prisma.product.findMany({
            where,
            include: {
                category: true,
                images: {
                    orderBy: { sortOrder: 'asc' },
                },
            },
            take: limitNum,
            skip: (pageNum - 1) * limitNum,
            orderBy,
        });

        const total = await prisma.product.count({ where });

        res.json({
            success: true,
            data: {
                items: products,
                page: pageNum,
                pageSize: limitNum,
                total,
                totalPages: Math.ceil(total / limitNum),
            },
        });
    } catch (error) {
        next(error);
    }
});

// Get product detail with all shop offers
productsRouter.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { lat, lng } = req.query;

        const userLat = lat ? parseFloat(lat as string) : null;
        const userLng = lng ? parseFloat(lng as string) : null;

        const product = await prisma.product.findUnique({
            where: { id, isActive: true },
            include: {
                category: true,
                images: {
                    orderBy: { sortOrder: 'asc' },
                },
                shopProducts: {
                    where: {
                        availability: { not: 'OUT_OF_STOCK' },
                        shop: { isActive: true },
                    },
                    include: {
                        shop: true,
                    },
                    orderBy: { price: 'asc' },
                },
            },
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                error: { code: 'NOT_FOUND', message: 'Produit non trouvé' },
            });
        }

        // Calculate distances if user location provided
        let shopOffers = product.shopProducts.map((sp) => {
            let distance = null;
            if (userLat && userLng) {
                distance = calculateDistance(
                    userLat,
                    userLng,
                    sp.shop.latitude,
                    sp.shop.longitude
                );
            }
            return {
                ...sp,
                distance,
            };
        });

        // Sort by price, then by distance
        shopOffers = shopOffers.sort((a, b) => {
            const priceDiff = Number(a.price) - Number(b.price);
            if (priceDiff !== 0) return priceDiff;
            if (a.distance && b.distance) return a.distance - b.distance;
            return 0;
        });

        res.json({
            success: true,
            data: {
                ...product,
                shopProducts: undefined,
                offers: shopOffers,
                bestPrice: shopOffers[0]?.price,
                bestShop: shopOffers[0]?.shop,
            },
        });
    } catch (error) {
        next(error);
    }
});

// Get similar products
productsRouter.get('/:id/similar', async (req, res, next) => {
    try {
        const { id } = req.params;

        const product = await prisma.product.findUnique({
            where: { id },
            select: { categoryId: true },
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                error: { code: 'NOT_FOUND', message: 'Produit non trouvé' },
            });
        }

        const similar = await prisma.product.findMany({
            where: {
                categoryId: product.categoryId,
                id: { not: id },
                isActive: true,
            },
            include: {
                images: {
                    where: { isPrimary: true },
                },
            },
            take: 8,
        });

        res.json({
            success: true,
            data: similar,
        });
    } catch (error) {
        next(error);
    }
});

// Helper function to calculate distance between two points (Haversine formula)
function calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
): number {
    const R = 6371; // Earth's radius in km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function toRad(deg: number): number {
    return deg * (Math.PI / 180);
}
