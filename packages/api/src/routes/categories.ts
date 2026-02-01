/**
 * VELORA API - Categories Routes
 */

import { Router } from 'express';
import { prisma } from '../index.js';

export const categoriesRouter = Router();

// Get all categories (hierarchical)
categoriesRouter.get('/', async (req, res, next) => {
    try {
        const categories = await prisma.category.findMany({
            where: { isActive: true, parentId: null },
            include: {
                children: {
                    where: { isActive: true },
                    orderBy: { sortOrder: 'asc' },
                },
            },
            orderBy: { sortOrder: 'asc' },
        });

        // Add product counts
        const categoriesWithCounts = await Promise.all(
            categories.map(async (cat) => {
                const productCount = await prisma.product.count({
                    where: { categoryId: cat.id, isActive: true },
                });

                const childrenWithCounts = await Promise.all(
                    cat.children.map(async (child) => {
                        const childCount = await prisma.product.count({
                            where: { categoryId: child.id, isActive: true },
                        });
                        return { ...child, productCount: childCount };
                    })
                );

                return {
                    ...cat,
                    productCount,
                    children: childrenWithCounts,
                };
            })
        );

        res.json({
            success: true,
            data: categoriesWithCounts,
        });
    } catch (error) {
        next(error);
    }
});

// Get category by ID or slug
categoriesRouter.get('/:idOrSlug', async (req, res, next) => {
    try {
        const { idOrSlug } = req.params;

        const category = await prisma.category.findFirst({
            where: {
                OR: [{ id: idOrSlug }, { slug: idOrSlug }],
                isActive: true,
            },
            include: {
                parent: true,
                children: {
                    where: { isActive: true },
                    orderBy: { sortOrder: 'asc' },
                },
            },
        });

        if (!category) {
            return res.status(404).json({
                success: false,
                error: { code: 'NOT_FOUND', message: 'Catégorie non trouvée' },
            });
        }

        const productCount = await prisma.product.count({
            where: { categoryId: category.id, isActive: true },
        });

        res.json({
            success: true,
            data: { ...category, productCount },
        });
    } catch (error) {
        next(error);
    }
});

// Get products in category
categoriesRouter.get('/:id/products', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { page = '1', limit = '20', sortBy = 'newest' } = req.query;
        const pageNum = parseInt(page as string);
        const limitNum = Math.min(parseInt(limit as string), 50);

        const orderBy: any = {};
        switch (sortBy) {
            case 'newest':
                orderBy.createdAt = 'desc';
                break;
            case 'name_asc':
                orderBy.name = 'asc';
                break;
            default:
                orderBy.createdAt = 'desc';
        }

        const products = await prisma.product.findMany({
            where: {
                categoryId: id,
                isActive: true,
            },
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

        const total = await prisma.product.count({
            where: { categoryId: id, isActive: true },
        });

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
