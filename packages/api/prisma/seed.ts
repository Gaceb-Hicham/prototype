/**
 * VELORA API - Database Seed Script
 * Creates demo data for testing and development
 */

import { PrismaClient, UserRole, Availability } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding VELORA database...\n');

    // ============================================
    // CATEGORIES
    // ============================================
    console.log('📁 Creating categories...');

    const categories = await Promise.all([
        prisma.category.upsert({
            where: { slug: 'robes' },
            update: {},
            create: {
                name: 'Robes',
                nameAr: 'فساتين',
                slug: 'robes',
                imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',
                sortOrder: 1,
            },
        }),
        prisma.category.upsert({
            where: { slug: 'tops' },
            update: {},
            create: {
                name: 'Tops & Blouses',
                nameAr: 'بلوزات',
                slug: 'tops',
                imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600',
                sortOrder: 2,
            },
        }),
        prisma.category.upsert({
            where: { slug: 'sacs' },
            update: {},
            create: {
                name: 'Sacs à main',
                nameAr: 'حقائب',
                slug: 'sacs',
                imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600',
                sortOrder: 3,
            },
        }),
        prisma.category.upsert({
            where: { slug: 'bijoux' },
            update: {},
            create: {
                name: 'Bijoux',
                nameAr: 'مجوهرات',
                slug: 'bijoux',
                imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600',
                sortOrder: 4,
            },
        }),
        prisma.category.upsert({
            where: { slug: 'parfums' },
            update: {},
            create: {
                name: 'Parfums',
                nameAr: 'عطور',
                slug: 'parfums',
                imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600',
                sortOrder: 5,
            },
        }),
        prisma.category.upsert({
            where: { slug: 'chaussures' },
            update: {},
            create: {
                name: 'Chaussures',
                nameAr: 'أحذية',
                slug: 'chaussures',
                imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600',
                sortOrder: 6,
            },
        }),
        prisma.category.upsert({
            where: { slug: 'enfants' },
            update: {},
            create: {
                name: 'Enfants',
                nameAr: 'أطفال',
                slug: 'enfants',
                imageUrl: 'https://images.unsplash.com/photo-1522771930-78b353175655?w=600',
                sortOrder: 7,
            },
        }),
    ]);

    console.log(`✅ Created ${categories.length} categories`);

    // ============================================
    // USERS
    // ============================================
    console.log('\n👤 Creating users...');

    const passwordHash = await bcrypt.hash('password123', 12);

    const adminUser = await prisma.user.upsert({
        where: { email: 'admin@velora.dz' },
        update: {},
        create: {
            email: 'admin@velora.dz',
            phone: '+213555000001',
            passwordHash,
            fullName: 'Admin VELORA',
            role: UserRole.ADMIN,
        },
    });

    const customerUser = await prisma.user.upsert({
        where: { email: 'sarah@example.com' },
        update: {},
        create: {
            email: 'sarah@example.com',
            phone: '+213555000002',
            passwordHash,
            fullName: 'Sarah Benali',
            role: UserRole.CUSTOMER,
            latitude: 36.7538,
            longitude: 3.0588,
        },
    });

    const shopOwner1 = await prisma.user.upsert({
        where: { email: 'elegance@velora.dz' },
        update: {},
        create: {
            email: 'elegance@velora.dz',
            phone: '+213555000003',
            passwordHash,
            fullName: 'Amina Hadj',
            role: UserRole.SHOP_OWNER,
        },
    });

    const shopOwner2 = await prisma.user.upsert({
        where: { email: 'modechic@velora.dz' },
        update: {},
        create: {
            email: 'modechic@velora.dz',
            phone: '+213555000004',
            passwordHash,
            fullName: 'Leila Mansouri',
            role: UserRole.SHOP_OWNER,
        },
    });

    console.log('✅ Created 4 users (admin, customer, 2 shop owners)');

    // ============================================
    // ADDRESSES
    // ============================================
    console.log('\n📍 Creating customer addresses...');

    await prisma.address.upsert({
        where: { id: 'addr-1' },
        update: {},
        create: {
            id: 'addr-1',
            userId: customerUser.id,
            label: 'Maison',
            fullName: 'Sarah Benali',
            phone: '+213555000002',
            street: '25 Rue Didouche Mourad',
            city: 'Alger Centre',
            wilaya: 'Alger',
            postalCode: '16000',
            latitude: 36.7538,
            longitude: 3.0588,
            isDefault: true,
        },
    });

    console.log('✅ Created customer address');

    // ============================================
    // SHOPS
    // ============================================
    console.log('\n🏪 Creating shops...');

    const shop1 = await prisma.shop.upsert({
        where: { slug: 'boutique-elegance' },
        update: {},
        create: {
            name: 'Boutique Élégance',
            slug: 'boutique-elegance',
            description: 'Mode féminine haut de gamme au cœur d\'Alger',
            logoUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200',
            coverUrl: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800',
            latitude: 36.7592,
            longitude: 3.0524,
            address: '15 Rue Didouche Mourad',
            city: 'Alger Centre',
            wilaya: 'Alger',
            rating: 4.8,
            totalReviews: 156,
            businessHours: {
                monday: { open: '09:00', close: '19:00' },
                tuesday: { open: '09:00', close: '19:00' },
                wednesday: { open: '09:00', close: '19:00' },
                thursday: { open: '09:00', close: '19:00' },
                friday: { open: '14:00', close: '19:00' },
                saturday: { open: '10:00', close: '20:00' },
                sunday: { open: null, close: null },
            },
        },
    });

    const shop2 = await prisma.shop.upsert({
        where: { slug: 'mode-chic' },
        update: {},
        create: {
            name: 'Mode Chic',
            slug: 'mode-chic',
            description: 'Les dernières tendances mode à Bab Ezzouar',
            logoUrl: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=200',
            coverUrl: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800',
            latitude: 36.7267,
            longitude: 3.1825,
            address: 'Centre Commercial Bab Ezzouar',
            city: 'Bab Ezzouar',
            wilaya: 'Alger',
            rating: 4.5,
            totalReviews: 89,
            businessHours: {
                monday: { open: '10:00', close: '21:00' },
                tuesday: { open: '10:00', close: '21:00' },
                wednesday: { open: '10:00', close: '21:00' },
                thursday: { open: '10:00', close: '21:00' },
                friday: { open: '14:00', close: '21:00' },
                saturday: { open: '10:00', close: '22:00' },
                sunday: { open: '14:00', close: '20:00' },
            },
        },
    });

    const shop3 = await prisma.shop.upsert({
        where: { slug: 'fashion-store' },
        update: {},
        create: {
            name: 'Fashion Store',
            slug: 'fashion-store',
            description: 'Votre destination mode à Oran',
            logoUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=200',
            coverUrl: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800',
            latitude: 35.6971,
            longitude: -0.6308,
            address: '120 Boulevard de la Soummam',
            city: 'Oran',
            wilaya: 'Oran',
            rating: 4.2,
            totalReviews: 67,
        },
    });

    console.log('✅ Created 3 shops');

    // Link shop owners
    await prisma.shopUser.upsert({
        where: { shopId_userId: { shopId: shop1.id, userId: shopOwner1.id } },
        update: {},
        create: { shopId: shop1.id, userId: shopOwner1.id, role: 'owner' },
    });

    await prisma.shopUser.upsert({
        where: { shopId_userId: { shopId: shop2.id, userId: shopOwner2.id } },
        update: {},
        create: { shopId: shop2.id, userId: shopOwner2.id, role: 'owner' },
    });

    // ============================================
    // PRODUCTS
    // ============================================
    console.log('\n👗 Creating products...');

    const products = [
        // Robes
        {
            name: 'Robe de Soirée Élégante',
            slug: 'robe-soiree-elegante',
            description: 'Une robe de soirée sophistiquée, parfaite pour les occasions spéciales. Tissu de haute qualité avec une coupe flatteuse qui sublime votre silhouette.',
            categoryId: categories[0].id,
            brand: 'ZARA',
            attributes: { colors: ['Noir', 'Bordeaux', 'Bleu Marine'], sizes: ['S', 'M', 'L', 'XL'], material: 'Polyester, Élasthanne' },
            images: [
                { url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800', isPrimary: true },
                { url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800', isPrimary: false },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 12500, originalPrice: 15000, stock: 5 },
                { shopId: shop2.id, price: 13200, stock: 3 },
                { shopId: shop3.id, price: 14000, stock: 8 },
            ],
        },
        {
            name: 'Robe Fleurie Printemps',
            slug: 'robe-fleurie-printemps',
            description: 'Légère et fraîche, cette robe à motifs floraux est idéale pour les journées ensoleillées.',
            categoryId: categories[0].id,
            brand: 'H&M',
            attributes: { colors: ['Rose', 'Jaune', 'Vert'], sizes: ['XS', 'S', 'M', 'L'], material: 'Coton' },
            images: [
                { url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 6500, stock: 12 },
                { shopId: shop2.id, price: 6200, originalPrice: 7000, stock: 8 },
            ],
        },
        // Tops
        {
            name: 'Blouse en Soie Ivoire',
            slug: 'blouse-soie-ivoire',
            description: 'Blouse élégante en soie naturelle, parfaite pour le bureau ou les occasions spéciales.',
            categoryId: categories[1].id,
            brand: 'Massimo Dutti',
            attributes: { colors: ['Ivoire', 'Noir', 'Marine'], sizes: ['S', 'M', 'L'], material: '100% Soie' },
            images: [
                { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 8900, stock: 6 },
                { shopId: shop3.id, price: 9200, stock: 4 },
            ],
        },
        // Sacs
        {
            name: 'Sac Cuir Premium',
            slug: 'sac-cuir-premium',
            description: 'Sac à main en cuir véritable avec finitions dorées. Un accessoire intemporel.',
            categoryId: categories[2].id,
            brand: 'Michael Kors',
            attributes: { colors: ['Noir', 'Camel', 'Bordeaux'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800', isPrimary: true },
                { url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800', isPrimary: false },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 25000, originalPrice: 30000, stock: 3 },
                { shopId: shop2.id, price: 27500, stock: 2 },
            ],
        },
        {
            name: 'Pochette de Soirée',
            slug: 'pochette-soiree',
            description: 'Petite pochette élégante ornée de strass, parfaite pour vos soirées.',
            categoryId: categories[2].id,
            brand: 'Aldo',
            attributes: { colors: ['Or', 'Argent', 'Noir'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop2.id, price: 4500, stock: 15 },
                { shopId: shop3.id, price: 4200, stock: 10 },
            ],
        },
        // Bijoux
        {
            name: 'Collier Perles Fines',
            slug: 'collier-perles-fines',
            description: 'Collier de perles d\'eau douce, un bijou classique et élégant.',
            categoryId: categories[3].id,
            brand: 'Swarovski',
            attributes: { colors: ['Blanc', 'Rose'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 18000, stock: 4 },
                { shopId: shop2.id, price: 19500, stock: 2 },
            ],
        },
        {
            name: 'Boucles d\'Oreilles Dorées',
            slug: 'boucles-oreilles-dorees',
            description: 'Boucles d\'oreilles pendantes en plaqué or, design moderne et raffiné.',
            categoryId: categories[3].id,
            brand: 'Pandora',
            attributes: { colors: ['Or', 'Or Rose'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 7500, stock: 8 },
                { shopId: shop3.id, price: 7200, stock: 6 },
            ],
        },
        // Parfums
        {
            name: 'Parfum Rose Intense',
            slug: 'parfum-rose-intense',
            description: 'Une fragrance florale intense aux notes de rose de Damas et de musc blanc.',
            categoryId: categories[4].id,
            brand: 'Dior',
            attributes: { sizes: ['30ml', '50ml', '100ml'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 15000, stock: 10 },
                { shopId: shop2.id, price: 14500, originalPrice: 16000, stock: 7 },
                { shopId: shop3.id, price: 15500, stock: 5 },
            ],
        },
        {
            name: 'Eau de Parfum Jasmin',
            slug: 'eau-parfum-jasmin',
            description: 'Notes fraîches de jasmin et de bergamote, un parfum délicat pour tous les jours.',
            categoryId: categories[4].id,
            brand: 'Chanel',
            attributes: { sizes: ['50ml', '100ml'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 22000, stock: 5 },
                { shopId: shop2.id, price: 21500, stock: 3 },
            ],
        },
        // Chaussures
        {
            name: 'Escarpins Classiques',
            slug: 'escarpins-classiques',
            description: 'Escarpins noirs à talons de 8cm, un essentiel de la garde-robe féminine.',
            categoryId: categories[5].id,
            brand: 'Steve Madden',
            attributes: { colors: ['Noir', 'Nude', 'Rouge'], sizes: ['36', '37', '38', '39', '40'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 11000, stock: 6 },
                { shopId: shop2.id, price: 10500, stock: 8 },
                { shopId: shop3.id, price: 11500, stock: 4 },
            ],
        },
        {
            name: 'Sandales Dorées',
            slug: 'sandales-dorees',
            description: 'Sandales plates à lanières dorées, confortables et élégantes.',
            categoryId: categories[5].id,
            brand: 'Sam Edelman',
            attributes: { colors: ['Or', 'Argent'], sizes: ['36', '37', '38', '39', '40', '41'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop2.id, price: 6800, stock: 12 },
                { shopId: shop3.id, price: 7000, stock: 8 },
            ],
        },
        // Enfants
        {
            name: 'Robe Princesse Fille',
            slug: 'robe-princesse-fille',
            description: 'Adorable robe tutu pour petite fille, parfaite pour les fêtes.',
            categoryId: categories[6].id,
            brand: 'Carter\'s',
            attributes: { colors: ['Rose', 'Blanc', 'Lavande'], sizes: ['2-3 ans', '3-4 ans', '4-5 ans'] },
            images: [
                { url: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800', isPrimary: true },
            ],
            shopPrices: [
                { shopId: shop1.id, price: 4500, stock: 15 },
                { shopId: shop2.id, price: 4200, stock: 20 },
            ],
        },
    ];

    for (const productData of products) {
        const { images, shopPrices, ...productInfo } = productData;

        const product = await prisma.product.upsert({
            where: { slug: productInfo.slug },
            update: {},
            create: productInfo,
        });

        // Create images
        for (let i = 0; i < images.length; i++) {
            await prisma.productImage.upsert({
                where: { id: `img-${product.slug}-${i}` },
                update: {},
                create: {
                    id: `img-${product.slug}-${i}`,
                    productId: product.id,
                    url: images[i].url,
                    isPrimary: images[i].isPrimary,
                    sortOrder: i,
                },
            });
        }

        // Create shop prices
        for (const sp of shopPrices) {
            await prisma.shopProduct.upsert({
                where: { shopId_productId: { shopId: sp.shopId, productId: product.id } },
                update: {},
                create: {
                    shopId: sp.shopId,
                    productId: product.id,
                    price: sp.price,
                    originalPrice: sp.originalPrice,
                    stockQuantity: sp.stock,
                    availability: Availability.IN_STOCK,
                    isFeatured: sp.originalPrice !== undefined,
                },
            });
        }
    }

    console.log(`✅ Created ${products.length} products with multi-shop pricing`);

    // ============================================
    // SUMMARY
    // ============================================
    console.log('\n' + '='.repeat(50));
    console.log('✨ VELORA Database seeding completed!');
    console.log('='.repeat(50));
    console.log('\n📊 Summary:');
    console.log(`   - ${categories.length} categories`);
    console.log('   - 4 users (1 admin, 1 customer, 2 shop owners)');
    console.log('   - 3 shops (Alger: 2, Oran: 1)');
    console.log(`   - ${products.length} products`);
    console.log('\n🔐 Test credentials:');
    console.log('   Admin:    admin@velora.dz / password123');
    console.log('   Customer: sarah@example.com / password123');
    console.log('   Shop:     elegance@velora.dz / password123');
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
