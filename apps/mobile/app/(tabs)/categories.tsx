/**
 * VELORA - Categories Screen
 * Browse products by category with luxury aesthetics
 */

import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    RefreshControl,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { mockCategories, mockProducts } from '@/services';
import { useCartStore } from '@/stores';
import type { Category, Product } from '@/types';

const { width } = Dimensions.get('window');
const CATEGORY_WIDTH = (width - Spacing.md * 2 - Spacing.sm) / 2;

export default function CategoriesScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [refreshing, setRefreshing] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const { getItemCount } = useCartStore();

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1000);
    }, []);

    const getProductsByCategory = (categoryId: string) => {
        return mockProducts.filter(p => p.categoryId === categoryId);
    };

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const cartItemCount = getItemCount();

    const renderCategory = (category: Category, index: number) => (
        <Animated.View key={category.id} entering={FadeInDown.delay(index * 100)}>
            <TouchableOpacity
                style={styles.categoryCard}
                onPress={() => setSelectedCategory(category)}
                activeOpacity={0.9}
            >
                <Image
                    source={{ uri: category.imageUrl || category.image || 'https://via.placeholder.com/200' }}
                    style={styles.categoryImage}
                    contentFit="cover"
                />
                <LinearGradient
                    colors={['transparent', 'rgba(26, 26, 46, 0.8)']}
                    style={styles.categoryGradient}
                >
                    <Text style={styles.categoryName}>{category.name}</Text>
                    <Text style={styles.productCount}>{category.productCount} produits</Text>
                </LinearGradient>
            </TouchableOpacity>
        </Animated.View>
    );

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
                    {product.isTrending && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Tendance</Text>
                        </View>
                    )}
                </View>
                <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
                <Text style={styles.productPrice}>{formatPrice(product.basePrice)}</Text>
            </TouchableOpacity>
        </Animated.View>
    );

    // Category Detail View
    if (selectedCategory) {
        const products = getProductsByCategory(selectedCategory.id);

        return (
            <View style={[styles.container, { paddingTop: insets.top }]}>
                {/* Header */}
                <Animated.View entering={FadeIn} style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => setSelectedCategory(null)}
                    >
                        <Ionicons name="arrow-back" size={24} color={Colors.primary.DEFAULT} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{selectedCategory.name}</Text>
                    <TouchableOpacity
                        style={styles.cartButton}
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

                {/* Category Hero */}
                <Animated.View entering={FadeInDown} style={styles.categoryHero}>
                    <Image
                        source={{ uri: selectedCategory.imageUrl || selectedCategory.image }}
                        style={styles.heroImage}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(26, 26, 46, 0.85)']}
                        style={styles.heroGradient}
                    >
                        <Text style={styles.heroTitle}>{selectedCategory.name}</Text>
                        <Text style={styles.heroSubtitle}>{selectedCategory.description}</Text>
                    </LinearGradient>
                </Animated.View>

                {/* Products */}
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.productsContainer}
                >
                    <Text style={styles.sectionTitle}>{products.length} PRODUITS</Text>
                    <View style={styles.productsGrid}>
                        {products.map((product, index) => renderProduct(product, index))}
                    </View>

                    {products.length === 0 && (
                        <View style={styles.emptyState}>
                            <Ionicons name="shirt-outline" size={60} color={Colors.text.tertiary} />
                            <Text style={styles.emptyText}>Aucun produit dans cette catégorie</Text>
                        </View>
                    )}

                    <View style={{ height: 100 }} />
                </ScrollView>
            </View>
        );
    }

    // Categories Grid View
    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <Animated.View entering={FadeIn} style={styles.header}>
                <View style={{ width: 40 }} />
                <Text style={styles.logo}>CATÉGORIES</Text>
                <TouchableOpacity
                    style={styles.cartButton}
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

            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={Colors.secondary.DEFAULT}
                    />
                }
                contentContainerStyle={styles.categoriesContainer}
            >
                {/* Search Bar */}
                <TouchableOpacity
                    style={styles.searchBar}
                    onPress={() => router.push('/search')}
                >
                    <Ionicons name="search" size={20} color={Colors.text.tertiary} />
                    <Text style={styles.searchPlaceholder}>Rechercher produits...</Text>
                </TouchableOpacity>

                {/* Categories Grid */}
                <View style={styles.categoriesGrid}>
                    {mockCategories.map((category, index) => renderCategory(category, index))}
                </View>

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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
        letterSpacing: 1,
    },
    logo: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.secondary.DEFAULT,
        letterSpacing: 3,
    },
    cartButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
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
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        marginBottom: Spacing.lg,
        ...Shadows.sm,
    },
    searchPlaceholder: {
        marginLeft: Spacing.sm,
        fontSize: Typography.fontSize.base,
        color: Colors.text.tertiary,
    },
    categoriesContainer: {
        paddingHorizontal: Spacing.md,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoryCard: {
        width: CATEGORY_WIDTH,
        height: CATEGORY_WIDTH * 1.2,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        marginBottom: Spacing.md,
        ...Shadows.md,
    },
    categoryImage: {
        width: '100%',
        height: '100%',
    },
    categoryGradient: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
        padding: Spacing.md,
    },
    categoryName: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.white,
        letterSpacing: 1,
    },
    productCount: {
        fontSize: Typography.fontSize.sm,
        color: Colors.accent.DEFAULT,
        marginTop: 2,
    },
    // Category Detail Styles
    categoryHero: {
        height: 180,
        marginHorizontal: Spacing.md,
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
        padding: Spacing.lg,
    },
    heroTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['3xl'],
        color: Colors.white,
        letterSpacing: 2,
    },
    heroSubtitle: {
        fontSize: Typography.fontSize.base,
        color: Colors.accent.DEFAULT,
        marginTop: Spacing.xs,
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
        letterSpacing: 3,
        marginTop: Spacing.lg,
        marginBottom: Spacing.md,
        paddingHorizontal: Spacing.md,
    },
    productsContainer: {
        paddingBottom: 100,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing.md,
        gap: Spacing.sm,
    },
    productCard: {
        width: (width - Spacing.md * 2 - Spacing.sm) / 2,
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
    badge: {
        position: 'absolute',
        top: Spacing.xs,
        left: Spacing.xs,
        backgroundColor: Colors.secondary.DEFAULT,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
    },
    badgeText: {
        fontSize: 10,
        color: Colors.white,
        fontWeight: '700',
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
