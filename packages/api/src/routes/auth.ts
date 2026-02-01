/**
 * VELORA API - Auth Routes
 */

import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../index.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { AppError } from '../middleware/errorHandler.js';

export const authRouter = Router();

const JWT_SECRET = process.env.JWT_SECRET || 'velora-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

// Validation schemas
const registerSchema = z.object({
    email: z.string().email('Email invalide'),
    phone: z.string().optional(),
    password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
    fullName: z.string().min(2, 'Nom complet requis'),
});

const loginSchema = z.object({
    email: z.string().email('Email invalide'),
    password: z.string().min(1, 'Mot de passe requis'),
});

// Register
authRouter.post('/register', async (req, res, next) => {
    try {
        const data = registerSchema.parse(req.body);

        // Check if email exists
        const existing = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (existing) {
            throw new AppError('Cet email est déjà utilisé', 409, 'EMAIL_EXISTS');
        }

        // Hash password
        const passwordHash = await bcrypt.hash(data.password, 12);

        // Create user
        const user = await prisma.user.create({
            data: {
                email: data.email,
                phone: data.phone,
                passwordHash,
                fullName: data.fullName,
            },
            select: {
                id: true,
                email: true,
                fullName: true,
                role: true,
                createdAt: true,
            },
        });

        // Generate token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        res.status(201).json({
            success: true,
            data: { user, token },
            message: 'Compte créé avec succès',
        });
    } catch (error) {
        next(error);
    }
});

// Login
authRouter.post('/login', async (req, res, next) => {
    try {
        const data = loginSchema.parse(req.body);

        // Find user
        const user = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (!user || !user.isActive) {
            throw new AppError('Email ou mot de passe incorrect', 401, 'INVALID_CREDENTIALS');
        }

        // Verify password
        const isValid = await bcrypt.compare(data.password, user.passwordHash);

        if (!isValid) {
            throw new AppError('Email ou mot de passe incorrect', 401, 'INVALID_CREDENTIALS');
        }

        // Generate token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        res.json({
            success: true,
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    phone: user.phone,
                    fullName: user.fullName,
                    role: user.role,
                    avatarUrl: user.avatarUrl,
                },
                token,
            },
        });
    } catch (error) {
        next(error);
    }
});

// Get current user
authRouter.get('/me', authenticate, async (req: AuthRequest, res, next) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user!.id },
            select: {
                id: true,
                email: true,
                phone: true,
                fullName: true,
                role: true,
                avatarUrl: true,
                createdAt: true,
                addresses: true,
            },
        });

        if (!user) {
            throw new AppError('Utilisateur non trouvé', 404, 'NOT_FOUND');
        }

        res.json({
            success: true,
            data: user,
        });
    } catch (error) {
        next(error);
    }
});

// Update profile
authRouter.patch('/me', authenticate, async (req: AuthRequest, res, next) => {
    try {
        const updateSchema = z.object({
            fullName: z.string().min(2).optional(),
            phone: z.string().optional(),
            avatarUrl: z.string().url().optional(),
        });

        const data = updateSchema.parse(req.body);

        const user = await prisma.user.update({
            where: { id: req.user!.id },
            data,
            select: {
                id: true,
                email: true,
                phone: true,
                fullName: true,
                role: true,
                avatarUrl: true,
            },
        });

        res.json({
            success: true,
            data: user,
            message: 'Profil mis à jour',
        });
    } catch (error) {
        next(error);
    }
});
