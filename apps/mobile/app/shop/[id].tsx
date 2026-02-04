/**
 * VELORA - Shop Profile Screen
 * Individual boutique/shop detail view
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, { FadeIn, FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { mockShops, mockProducts, mockShopProducts } from '@/services';
import type { Shop, Product } from '@/types';

const { width } = Dimensions.get('window');
const PRODUCT_WIDTH = (width - Spacing.md * 2 - Spacing.sm) / 2;

export default function ShopScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [shop, setShop] = useState<Shop | null>(null);
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        // Find shop
        const foundShop = mockShops.find(s => s.id === id);
        setShop(foundShop || null);

        // Get products for this shop
        if (foundShop) {
            const shopProductIds = mockShopProducts
                .filter(sp => sp.shopId === foundShop.id)
                .map(sp => sp.productId);
            const shopProducts = mockProducts.filter(p => shopProductIds.includes(p.id));
            setProducts(shopProducts);
        }
    }, [id]);

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    if (!shop) {
        return (
            <View style={[styles.container, { paddingTop: insets.top }]}>
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Boutique introuvable</Text>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Text style={styles.backLink}>Retour</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    const renderProduct = (product: Product, index: number) => (
        <Animated.View key={product.id} entering={FadeInRight.delay(index * 50)}>
            <TouchableOpacity
                style={styles.productCard}
                onPress={() => router.push(`/product/${product.id}`)}
                activeOpacity={0.9}
            >
                <View style={styles.productImageContainer}>
                    <Image
                        source={{ uri: product.images?.[0]?.url || 'https://via.placeholder.com/200' }}
                        style={styles.productImage}
                        contentFit="cover"
                    />
                </View>
                <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
                <Text style={styles.productPrice}>{formatPrice(product.basePrice)}</Text>
            </TouchableOpacity>
        </Animated.View>
    );

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <Animated.View entering={FadeIn} style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={Colors.white} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.shareButton}>
                        <Ionicons name="share-outline" size={24} color={Colors.white} />
                    </TouchableOpacity>
                </Animated.View>

                {/* Shop Hero */}
                <Animated.View entering={FadeInDown} style={styles.heroContainer}>
                    <Image
                        source={{ uri: shop.logo }}
                        style={styles.heroImage}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(26, 26, 46, 0.95)']}
                        style={styles.heroGradient}
                    >
                        <View style={styles.shopInfo}>
                            <View style={styles.logoContainer}>
                                <Image
                                    source={{ uri: shop.logo }}
                                    style={styles.shopLogo}
                                    contentFit="cover"
                                />
                            </View>
                            <Text style={styles.shopName}>{shop.name}</Text>
                            {shop.isVerified && (
                                <View style={styles.verifiedBadge}>
                                    <Ionicons name="checkmark-circle" size={16} color={Colors.secondary.DEFAULT} />
                                    <Text style={styles.verifiedText}>Vérifié</Text>
                                </View>
                            )}
                            <View style={styles.ratingContainer}>
                                <Ionicons name="star" size={16} color={Colors.secondary.DEFAULT} />
                                <Text style={styles.ratingText}>{shop.rating}</Text>
                                <Text style={styles.reviewCount}>({shop.reviewCount} avis)</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* Shop Details */}
                <Animated.View entering={FadeInDown.delay(100)} style={styles.detailsCard}>
                    <Text style={styles.description}>{shop.description}</Text>

                    <View style={styles.infoRow}>
                        <Ionicons name="location-outline" size={20} color={Colors.secondary.DEFAULT} />
                        <Text style={styles.infoText}>{shop.address}</Text>
                    </View>

                    <View style={styles.infoRow}>
                        <Ionicons name="call-outline" size={20} color={Colors.secondary.DEFAULT} />
                        <Text style={styles.infoText}>{shop.phone}</Text>
                    </View>

                    <View style={styles.infoRow}>
                        <Ionicons name="mail-outline" size={20} color={Colors.secondary.DEFAULT} />
                        <Text style={styles.infoText}>{shop.email}</Text>
                    </View>
                </Animated.View>

                {/* Products */}
                <Animated.View entering={FadeInDown.delay(200)} style={styles.productsSection}>
                    <Text style={styles.sectionTitle}>PRODUITS ({products.length})</Text>
                    <View style={styles.productsGrid}>
                        {products.map((product, index) => renderProduct(product, index))}
                    </View>

                    {products.length === 0 && (
                        <View style={styles.emptyState}>
                            <Ionicons name="basket-outline" size={60} color={Colors.text.tertiary} />
                            <Text style={styles.emptyText}>Aucun produit disponible</Text>
                        </View>
                    )}
                </Animated.View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingText: {
        fontSize: Typography.fontSize.lg,
        color: Colors.text.secondary,
    },
    backLink: {
        fontSize: Typography.fontSize.base,
        color: Colors.secondary.DEFAULT,
        marginTop: Spacing.md,
    },
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.md,
        paddingTop: Spacing.md,
        zIndex: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(26, 26, 46, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    shareButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(26, 26, 46, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    heroContainer: {
        height: 280,
        overflow: 'hidden',
    },
    heroImage: {
        ...StyleSheet.absoluteFillObject,
    },
    heroGradient: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: Spacing.xl,
    },
    shopInfo: {
        alignItems: 'center',
    },
    logoContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        overflow: 'hidden',
        borderWidth: 3,
        borderColor: Colors.secondary.DEFAULT,
        ...Shadows.lg,
    },
    shopLogo: {
        width: '100%',
        height: '100%',
    },
    shopName: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.white,
        marginTop: Spacing.md,
        letterSpacing: 2,
    },
    verifiedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.xs,
        gap: 4,
    },
    verifiedText: {
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
        fontWeight: '600',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.xs,
        gap: 4,
    },
    ratingText: {
        fontSize: Typography.fontSize.base,
        color: Colors.white,
        fontWeight: '700',
    },
    reviewCount: {
        fontSize: Typography.fontSize.sm,
        color: Colors.accent.DEFAULT,
    },
    detailsCard: {
        margin: Spacing.md,
        padding: Spacing.lg,
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        ...Shadows.card,
    },
    description: {
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        lineHeight: 22,
        marginBottom: Spacing.md,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.sm,
        gap: Spacing.sm,
    },
    infoText: {
        flex: 1,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.primary,
    },
    productsSection: {
        paddingHorizontal: Spacing.md,
        marginTop: Spacing.md,
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
        letterSpacing: 3,
        marginBottom: Spacing.md,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    productCard: {
        width: PRODUCT_WIDTH,
        marginBottom: Spacing.md,
    },
    productImageContainer: {
        width: '100%',
        aspectRatio: 0.75,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        backgroundColor: Colors.background.tertiary,
        ...Shadows.card,
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    productName: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.primary,
        marginTop: Spacing.xs,
        lineHeight: 18,
    },
    productPrice: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.md,
        color: Colors.secondary.DEFAULT,
        marginTop: 4,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: Spacing.xxl,
    },
    emptyText: {
        fontSize: Typography.fontSize.base,
        color: Colors.text.tertiary,
        marginTop: Spacing.md,
    },
});
