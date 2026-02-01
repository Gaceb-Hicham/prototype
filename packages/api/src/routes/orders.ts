/**
 * VELORA API - Orders Routes
 * Order creation with multiple payment methods
 */

import { Router } from 'express';
import { z } from 'zod';
import Stripe from 'stripe';
import { prisma } from '../index.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { AppError } from '../middleware/errorHandler.js';

export const ordersRouter = Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
    apiVersion: '2023-10-16',
});

// Create order
ordersRouter.post('/', authenticate, async (req: AuthRequest, res, next) => {
    try {
        const schema = z.object({
            shopId: z.string(),
            items: z.array(z.object({
                shopProductId: z.string(),
                quantity: z.number().int().positive(),
                attributes: z.object({
                    size: z.string().optional(),
                    color: z.string().optional(),
                }).optional(),
            })).min(1),
            deliveryAddressId: z.string(),
            paymentMethod: z.enum(['CARD', 'APPLE_PAY', 'GOOGLE_PAY', 'CASH_ON_DELIVERY', 'PREPAID_DELIVERY']),
            notes: z.string().optional(),
        });

        const data = schema.parse(req.body);

        // Verify address belongs to user
        const address = await prisma.address.findFirst({
            where: {
                id: data.deliveryAddressId,
                userId: req.user!.id,
            },
        });

        if (!address) {
            throw new AppError('Adresse non trouvée', 404, 'ADDRESS_NOT_FOUND');
        }

        // Get shop products and calculate totals
        const shopProducts = await prisma.shopProduct.findMany({
            where: {
                id: { in: data.items.map(i => i.shopProductId) },
                shopId: data.shopId,
            },
            include: {
                product: true,
            },
        });

        if (shopProducts.length !== data.items.length) {
            throw new AppError('Certains produits ne sont pas disponibles', 400, 'INVALID_PRODUCTS');
        }

        // Calculate subtotal
        let subtotal = 0;
        const orderItems = data.items.map(item => {
            const shopProduct = shopProducts.find(sp => sp.id === item.shopProductId)!;
            const unitPrice = Number(shopProduct.price);
            const totalPrice = unitPrice * item.quantity;
            subtotal += totalPrice;

            return {
                shopProductId: item.shopProductId,
                quantity: item.quantity,
                unitPrice,
                totalPrice,
                attributes: item.attributes,
            };
        });

        const deliveryFee = 300; // Base delivery fee in DZD
        const total = subtotal + deliveryFee;

        // Generate order number
        const orderNumber = `VL${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

        // Determine payment status based on method
        let paymentStatus: 'PENDING' | 'PAID' = 'PENDING';
        let stripePaymentId: string | null = null;

        // For card payments, we'd normally create a payment intent here
        // This is simplified for demo
        if (['CARD', 'APPLE_PAY', 'GOOGLE_PAY'].includes(data.paymentMethod)) {
            // In production, create Stripe PaymentIntent
            const paymentIntent = await stripe.paymentIntents.create({
                amount: Math.round(total * 100), // Convert to centimes
                currency: 'dzd',
                metadata: {
                    orderNumber,
                    userId: req.user!.id,
                },
            });
            stripePaymentId = paymentIntent.id;
        }

        // For PREPAID_DELIVERY, delivery fee is paid upfront
        if (data.paymentMethod === 'PREPAID_DELIVERY') {
            const paymentIntent = await stripe.paymentIntents.create({
                amount: Math.round(deliveryFee * 100),
                currency: 'dzd',
                metadata: {
                    orderNumber,
                    type: 'delivery_prepaid',
                },
            });
            stripePaymentId = paymentIntent.id;
        }

        // Create order
        const order = await prisma.order.create({
            data: {
                orderNumber,
                userId: req.user!.id,
                shopId: data.shopId,
                paymentMethod: data.paymentMethod,
                paymentStatus,
                subtotal,
                deliveryFee,
                total,
                deliveryAddressId: data.deliveryAddressId,
                notes: data.notes,
                stripePaymentId,
                items: {
                    create: orderItems,
                },
            },
            include: {
                items: {
                    include: {
                        shopProduct: {
                            include: {
                                product: true,
                            },
                        },
                    },
                },
                shop: true,
                deliveryAddress: true,
            },
        });

        res.status(201).json({
            success: true,
            data: order,
            message: 'Commande créée avec succès',
        });
    } catch (error) {
        next(error);
    }
});

// Get user orders
ordersRouter.get('/', authenticate, async (req: AuthRequest, res, next) => {
    try {
        const { status, page = '1', limit = '10' } = req.query;
        const pageNum = parseInt(page as string);
        const limitNum = parseInt(limit as string);

        const where: any = { userId: req.user!.id };
        if (status) {
            where.status = status;
        }

        const orders = await prisma.order.findMany({
            where,
            include: {
                shop: true,
                items: {
                    include: {
                        shopProduct: {
                            include: {
                                product: {
                                    include: {
                                        images: { where: { isPrimary: true } },
                                    },
                                },
                            },
                        },
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
            take: limitNum,
            skip: (pageNum - 1) * limitNum,
        });

        const total = await prisma.order.count({ where });

        res.json({
            success: true,
            data: {
                items: orders,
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

// Get order by ID
ordersRouter.get('/:id', authenticate, async (req: AuthRequest, res, next) => {
    try {
        const { id } = req.params;

        const order = await prisma.order.findFirst({
            where: {
                id,
                userId: req.user!.id,
            },
            include: {
                shop: true,
                deliveryAddress: true,
                items: {
                    include: {
                        shopProduct: {
                            include: {
                                product: {
                                    include: {
                                        images: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });

        if (!order) {
            throw new AppError('Commande non trouvée', 404, 'NOT_FOUND');
        }

        res.json({
            success: true,
            data: order,
        });
    } catch (error) {
        next(error);
    }
});

// Cancel order
ordersRouter.patch('/:id/cancel', authenticate, async (req: AuthRequest, res, next) => {
    try {
        const { id } = req.params;

        const order = await prisma.order.findFirst({
            where: {
                id,
                userId: req.user!.id,
                status: { in: ['PENDING', 'CONFIRMED'] },
            },
        });

        if (!order) {
            throw new AppError('Commande non trouvée ou ne peut pas être annulée', 400, 'CANNOT_CANCEL');
        }

        const updated = await prisma.order.update({
            where: { id },
            data: { status: 'CANCELLED' },
        });

        // Handle refund if payment was made
        if (order.stripePaymentId && order.paymentStatus === 'PAID') {
            await stripe.refunds.create({
                payment_intent: order.stripePaymentId,
            });

            await prisma.order.update({
                where: { id },
                data: { paymentStatus: 'REFUNDED' },
            });
        }

        res.json({
            success: true,
            data: updated,
            message: 'Commande annulée',
        });
    } catch (error) {
        next(error);
    }
});
