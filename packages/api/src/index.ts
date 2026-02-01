/**
 * VELORA API - Main Entry Point
 */

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { PrismaClient } from '@prisma/client';
import { authRouter } from './routes/auth.js';
import { productsRouter } from './routes/products.js';
import { shopsRouter } from './routes/shops.js';
import { ordersRouter } from './routes/orders.js';
import { categoriesRouter } from './routes/categories.js';
import { errorHandler } from './middleware/errorHandler.js';

// Initialize Prisma
export const prisma = new PrismaClient();

// Create Express app
const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Trop de requêtes, veuillez réessayer plus tard.',
});
app.use('/api/', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/products', productsRouter);
app.use('/api/v1/shops', shopsRouter);
app.use('/api/v1/orders', ordersRouter);
app.use('/api/v1/categories', categoriesRouter);

// Error handling
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;

async function main() {
    try {
        await prisma.$connect();
        console.log('📦 Connected to database');

        app.listen(PORT, () => {
            console.log(`🚀 VELORA API running on port ${PORT}`);
            console.log(`📍 Health check: http://localhost:${PORT}/health`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        await prisma.$disconnect();
        process.exit(1);
    }
}

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 Shutting down gracefully...');
    await prisma.$disconnect();
    process.exit(0);
});

main();
