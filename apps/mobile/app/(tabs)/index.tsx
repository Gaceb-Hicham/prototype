/**
 * VELORA - Home Screen
 * Designed to match the original LLSTOR mockup exactly
 * Luxurious fashion e-commerce experience
 */

import React, { useCallback, useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    RefreshControl,
    Dimensions,
    TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { useCartStore } from '@/stores';
import { mockProducts } from '@/services';
import type { Product } from '@/types';

const { width } = Dimensions.get('window');
const PRODUCT_CARD_WIDTH = (width - Spacing.md * 2 - Spacing.sm * 2) / 3;

export default function HomeScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [refreshing, setRefreshing] = useState(false);
    const [newArrivals, setNewArrivals] = useState<Product[]>(mockProducts.slice(0, 3));
    const [trending, setTrending] = useState<Product[]>(
        mockProducts.filter(p => p.isTrending).slice(0, 2)
    );
    const { getItemCount } = useCartStore();

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => {
            setNewArrivals(mockProducts.slice(0, 3));
            setTrending(mockProducts.filter(p => p.isTrending).slice(0, 2));
            setRefreshing(false);
        }, 1000);
    }, []);

    const handleProductPress = (product: Product) => {
        router.push(`/product/${product.id}`);
    };

    const handleSearch = () => {
        // TODO: Navigate to search screen
        router.push('/(tabs)/categories');
    };

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const cartItemCount = getItemCount();

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={Colors.secondary.DEFAULT}
                    />
                }
            >
                {/* ========== HEADER ========== */}
                <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
                    {/* Search Icon */}
                    <TouchableOpacity
                        style={styles.headerIcon}
                        onPress={handleSearch}
                    >
                        <Ionicons name="search" size={24} color={Colors.primary.DEFAULT} />
                    </TouchableOpacity>

                    {/* Logo VELORA */}
                    <Text style={styles.logo}>VELORA</Text>

                    {/* Cart Icon */}
                    <TouchableOpacity
                        style={styles.headerIcon}
                        onPress={() => router.push('/(tabs)/cart')}
                    >
                        <Ionicons name="bag-outline" size={24} color={Colors.primary.DEFAULT} />
                        {cartItemCount > 0 && (
                            <View style={styles.cartBadge}>
                                <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </Animated.View>

                {/* ========== HERO BANNER ========== */}
                <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.heroBanner}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800' }}
                        style={styles.heroImage}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['rgba(26, 26, 46, 0.3)', 'rgba(26, 26, 46, 0.7)']}
                        style={styles.heroGradient}
                    >
                        <View style={styles.heroContent}>
                            <Text style={styles.heroTitle}>Discover</Text>
                            <Text style={styles.heroTitle}>Timeless</Text>
                            <Text style={styles.heroTitle}>Elegance.</Text>
                            <TouchableOpacity
                                style={styles.shopNowButton}
                                onPress={() => router.push('/(tabs)/categories')}
                            >
                                <Text style={styles.shopNowText}>SHOP NOW</Text>
                            </TouchableOpacity>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* ========== NEW ARRIVALS ========== */}
                <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.section}>
                    <Text style={styles.sectionTitle}>NEW ARRIVALS</Text>
                    <View style={styles.productsRow}>
                        {newArrivals.map((product, index) => (
                            <Animated.View
                                key={product.id}
                                entering={FadeInRight.delay(index * 100)}
                            >
                                <TouchableOpacity
                                    style={styles.productCard}
                                    onPress={() => handleProductPress(product)}
                                    activeOpacity={0.9}
                                >
                                    <View style={styles.productImageContainer}>
                                        <Image
                                            source={{ uri: product.images?.[0]?.url || 'https://via.placeholder.com/200' }}
                                            style={styles.productImage}
                                            contentFit="cover"
                                        />
                                    </View>
                                    <Text style={styles.productName} numberOfLines={2}>
                                        {product.name}
                                    </Text>
                                    <Text style={styles.productPrice}>
                                        {formatPrice(product.basePrice)}
                                    </Text>
                                </TouchableOpacity>
                            </Animated.View>
                        ))}
                    </View>
                </Animated.View>

                {/* ========== TRENDING NOW ========== */}
                <Animated.View entering={FadeInDown.duration(500).delay(300)} style={styles.section}>
                    <Text style={styles.sectionTitle}>TRENDING NOW</Text>
                    <View style={styles.trendingRow}>
                        {trending.map((product, index) => (
                            <Animated.View
                                key={product.id}
                                entering={FadeInRight.delay(index * 100)}
                            >
                                <TouchableOpacity
                                    style={styles.trendingCard}
                                    onPress={() => handleProductPress(product)}
                                    activeOpacity={0.9}
                                >
                                    <View style={styles.trendingImageContainer}>
                                        <Image
                                            source={{ uri: product.images?.[0]?.url || 'https://via.placeholder.com/200' }}
                                            style={styles.trendingImage}
                                            contentFit="cover"
                                        />
                                    </View>
                                    <Text style={styles.productName} numberOfLines={2}>
                                        {product.name}
                                    </Text>
                                    <Text style={styles.productPrice}>
                                        {formatPrice(product.basePrice)}
                                    </Text>
                                </TouchableOpacity>
                            </Animated.View>
                        ))}
                    </View>
                </Animated.View>

                {/* Bottom spacing for tab bar */}
                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary, // #FDFBF7 crème
    },

    // ========== HEADER ==========
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
    },
    headerIcon: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: 28,
        fontWeight: '700',
        color: Colors.secondary.DEFAULT, // Or #D4AF37
        letterSpacing: 4,
    },
    cartBadge: {
        position: 'absolute',
        top: 2,
        right: 2,
        backgroundColor: Colors.secondary.DEFAULT,
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
    },
    cartBadgeText: {
        color: Colors.white,
        fontSize: 10,
        fontWeight: '700',
    },

    // ========== HERO BANNER ==========
    heroBanner: {
        height: 320,
        marginHorizontal: Spacing.md,
        marginTop: Spacing.sm,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.lg,
    },
    heroImage: {
        ...StyleSheet.absoluteFillObject,
    },
    heroGradient: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xl,
    },
    heroContent: {
        alignItems: 'flex-start',
    },
    heroTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: 36,
        fontWeight: '700',
        color: Colors.white,
        lineHeight: 42,
        letterSpacing: 1,
    },
    shopNowButton: {
        backgroundColor: Colors.secondary.DEFAULT, // Or doré
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.sm,
        marginTop: Spacing.md,
    },
    shopNowText: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.sm,
        fontWeight: '700',
        color: Colors.primary.DEFAULT, // Navy
        letterSpacing: 2,
    },

    // ========== SECTIONS ==========
    section: {
        marginTop: Spacing.xl,
        paddingHorizontal: Spacing.md,
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        fontWeight: '700',
        color: Colors.primary.DEFAULT,
        letterSpacing: 3,
        marginBottom: Spacing.md,
    },

    // ========== NEW ARRIVALS PRODUCTS ==========
    productsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    productCard: {
        width: PRODUCT_CARD_WIDTH,
        alignItems: 'center',
    },
    productImageContainer: {
        width: PRODUCT_CARD_WIDTH,
        height: PRODUCT_CARD_WIDTH * 1.3,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        backgroundColor: Colors.background.tertiary,
        ...Shadows.sm,
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    productName: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.text.secondary,
        textAlign: 'center',
        marginTop: Spacing.xs,
        lineHeight: 14,
    },
    productPrice: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.sm,
        fontWeight: '700',
        color: Colors.secondary.DEFAULT, // Or doré
        textAlign: 'center',
        marginTop: 2,
    },

    // ========== TRENDING NOW ==========
    trendingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: Spacing.md,
    },
    trendingCard: {
        width: (width - Spacing.md * 3) / 2,
        alignItems: 'center',
    },
    trendingImageContainer: {
        width: (width - Spacing.md * 3) / 2,
        height: (width - Spacing.md * 3) / 2,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        backgroundColor: Colors.background.tertiary,
        ...Shadows.sm,
    },
    trendingImage: {
        width: '100%',
        height: '100%',
    },
});
