/**
 * VELORA API - Shops Routes
 */

import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../index.js';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

export const shopsRouter = Router();

// Get all shops
shopsRouter.get('/', async (req, res, next) => {
    try {
        const { lat, lng, radius = '50' } = req.query;

        const shops = await prisma.shop.findMany({
            where: { isActive: true },
            orderBy: { rating: 'desc' },
        });

        // Calculate distances if user location provided
        let result = shops;
        if (lat && lng) {
            const userLat = parseFloat(lat as string);
            const userLng = parseFloat(lng as string);
            const maxRadius = parseFloat(radius as string);

            result = shops
                .map((shop) => ({
                    ...shop,
                    distance: calculateDistance(userLat, userLng, shop.latitude, shop.longitude),
                }))
                .filter((shop) => shop.distance <= maxRadius)
                .sort((a, b) => a.distance - b.distance);
        }

        res.json({
            success: true,
            data: result,
        });
    } catch (error) {
        next(error);
    }
});

// Get shop by ID or slug
shopsRouter.get('/:idOrSlug', async (req, res, next) => {
    try {
        const { idOrSlug } = req.params;

        const shop = await prisma.shop.findFirst({
            where: {
                OR: [{ id: idOrSlug }, { slug: idOrSlug }],
                isActive: true,
            },
        });

        if (!shop) {
            return res.status(404).json({
                success: false,
                error: { code: 'NOT_FOUND', message: 'Boutique non trouvée' },
            });
        }

        res.json({
            success: true,
            data: shop,
        });
    } catch (error) {
        next(error);
    }
});

// Get shop products
shopsRouter.get('/:id/products', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { page = '1', limit = '20' } = req.query;
        const pageNum = parseInt(page as string);
        const limitNum = Math.min(parseInt(limit as string), 50);

        const shopProducts = await prisma.shopProduct.findMany({
            where: {
                shopId: id,
                shop: { isActive: true },
                product: { isActive: true },
            },
            include: {
                product: {
                    include: {
                        category: true,
                        images: {
                            orderBy: { sortOrder: 'asc' },
                        },
                    },
                },
            },
            take: limitNum,
            skip: (pageNum - 1) * limitNum,
            orderBy: { createdAt: 'desc' },
        });

        const total = await prisma.shopProduct.count({
            where: {
                shopId: id,
                shop: { isActive: true },
                product: { isActive: true },
            },
        });

        res.json({
            success: true,
            data: {
                items: shopProducts,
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

// Shop owner: Add product to shop
shopsRouter.post(
    '/:shopId/products',
    authenticate,
    requireRole('SHOP_OWNER', 'ADMIN'),
    async (req: AuthRequest, res, next) => {
        try {
            const { shopId } = req.params;

            const schema = z.object({
                productId: z.string(),
                price: z.number().positive(),
                originalPrice: z.number().positive().optional(),
                stockQuantity: z.number().int().min(0),
                isFeatured: z.boolean().optional(),
            });

            const data = schema.parse(req.body);

            // Verify shop ownership
            const shopUser = await prisma.shopUser.findFirst({
                where: {
                    shopId,
                    userId: req.user!.id,
                },
            });

            if (!shopUser && req.user!.role !== 'ADMIN') {
                return res.status(403).json({
                    success: false,
                    error: { code: 'FORBIDDEN', message: 'Vous n\'êtes pas autorisé à gérer cette boutique' },
                });
            }

            const shopProduct = await prisma.shopProduct.create({
                data: {
                    shopId,
                    productId: data.productId,
                    price: data.price,
                    originalPrice: data.originalPrice,
                    stockQuantity: data.stockQuantity,
                    isFeatured: data.isFeatured || false,
                },
                include: {
                    product: true,
                    shop: true,
                },
            });

            res.status(201).json({
                success: true,
                data: shopProduct,
                message: 'Produit ajouté à la boutique',
            });
        } catch (error) {
            next(error);
        }
    }
);

// Shop owner: Update product in shop
shopsRouter.patch(
    '/:shopId/products/:productId',
    authenticate,
    requireRole('SHOP_OWNER', 'ADMIN'),
    async (req: AuthRequest, res, next) => {
        try {
            const { shopId, productId } = req.params;

            const schema = z.object({
                price: z.number().positive().optional(),
                originalPrice: z.number().positive().optional(),
                stockQuantity: z.number().int().min(0).optional(),
                availability: z.enum(['IN_STOCK', 'OUT_OF_STOCK', 'LIMITED']).optional(),
                isFeatured: z.boolean().optional(),
            });

            const data = schema.parse(req.body);

            const shopProduct = await prisma.shopProduct.update({
                where: {
                    shopId_productId: { shopId, productId },
                },
                data,
                include: {
                    product: true,
                },
            });

            res.json({
                success: true,
                data: shopProduct,
                message: 'Produit mis à jour',
            });
        } catch (error) {
            next(error);
        }
    }
);

function calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
): number {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
