/**
 * VELORA - Home Screen
 * Product discovery feed - 100% Offline Mode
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
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows, APP_CONFIG } from '@/constants';
import { ProductCard, CategoryCard } from '@/components';
import { useProductsStore, useCartStore } from '@/stores';
import { apiService, mockCategories, mockProducts } from '@/services';
import type { Product, Category } from '@/types';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [refreshing, setRefreshing] = useState(false);
    const [categories, setCategories] = useState<Category[]>(mockCategories.slice(0, 6));
    const [products, setProducts] = useState<Product[]>(mockProducts);
    const [trendingProducts, setTrendingProducts] = useState<Product[]>(
        mockProducts.filter(p => p.isTrending)
    );
    const { getItemCount } = useCartStore();
    const { setSelectedCategory } = useProductsStore();

    // Fetch data from local service
    const fetchData = useCallback(async () => {
        try {
            const [cats, prods, trending] = await Promise.all([
                apiService.getCategories(),
                apiService.getProducts(),
                apiService.getTrendingProducts(),
            ]);
            setCategories(cats.slice(0, 6));
            setProducts(prods);
            setTrendingProducts(trending);
        } catch (error) {
            console.warn('Data fetch failed:', error);
        } finally {
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchData();
    }, [fetchData]);

    const handleProductPress = (product: Product) => {
        router.push(`/product/${product.id}`);
    };

    const handleCategoryPress = (category: Category) => {
        setSelectedCategory(category);
        router.push('/(tabs)/categories');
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
                        tintColor={Colors.primary.main}
                    />
                }
            >
                {/* Header */}
                <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Bienvenue sur</Text>
                        <Text style={styles.appName}>{APP_CONFIG.name}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.cartButton}
                        onPress={() => router.push('/(tabs)/cart')}
                    >
                        <Ionicons name="bag-outline" size={24} color={Colors.text.primary} />
                        {cartItemCount > 0 && (
                            <View style={styles.cartBadge}>
                                <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </Animated.View>

                {/* Hero Banner */}
                <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.heroBanner}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800' }}
                        style={styles.heroImage}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.heroGradient}
                    >
                        <Text style={styles.heroTitle}>Nouvelle Collection</Text>
                        <Text style={styles.heroSubtitle}>Découvrez les dernières tendances</Text>
                        <TouchableOpacity style={styles.heroButton}>
                            <Text style={styles.heroButtonText}>Explorer</Text>
                        </TouchableOpacity>
                    </LinearGradient>
                </Animated.View>

                {/* Categories */}
                <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Catégories</Text>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/categories')}>
                            <Text style={styles.seeAllText}>Voir tout</Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesContainer}
                    >
                        {categories.map((category, index) => (
                            <CategoryCard
                                key={category.id}
                                category={category}
                                onPress={() => handleCategoryPress(category)}
                                style={{ marginLeft: index === 0 ? Spacing.md : 0 }}
                            />
                        ))}
                    </ScrollView>
                </Animated.View>

                {/* Trending Products */}
                <Animated.View entering={FadeInDown.duration(500).delay(300)} style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>🔥 Tendances</Text>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.productsContainer}
                    >
                        {trendingProducts.map((product, index) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onPress={() => handleProductPress(product)}
                                style={[
                                    styles.productCard,
                                    { marginLeft: index === 0 ? Spacing.md : 0 },
                                ]}
                            />
                        ))}
                    </ScrollView>
                </Animated.View>

                {/* All Products */}
                <Animated.View entering={FadeInDown.duration(500).delay(400)} style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Tous les Produits</Text>
                    </View>
                    <View style={styles.productsGrid}>
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onPress={() => handleProductPress(product)}
                                style={styles.gridProductCard}
                            />
                        ))}
                    </View>
                </Animated.View>

                {/* Bottom spacing */}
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
    greeting: {
        fontSize: Typography.sizes.sm,
        color: Colors.text.secondary,
    },
    appName: {
        fontSize: Typography.sizes.xl,
        fontWeight: Typography.weights.bold as any,
        color: Colors.text.primary,
    },
    cartButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.background.secondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: Colors.primary.main,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 6,
    },
    cartBadgeText: {
        color: Colors.primary.contrast,
        fontSize: Typography.sizes.xs,
        fontWeight: Typography.weights.bold as any,
    },
    heroBanner: {
        height: 200,
        marginHorizontal: Spacing.md,
        marginVertical: Spacing.sm,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        ...Shadows.medium,
    },
    heroImage: {
        ...StyleSheet.absoluteFillObject,
    },
    heroGradient: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
        padding: Spacing.md,
    },
    heroTitle: {
        fontSize: Typography.sizes.xl,
        fontWeight: Typography.weights.bold as any,
        color: '#FFFFFF',
    },
    heroSubtitle: {
        fontSize: Typography.sizes.sm,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    heroButton: {
        backgroundColor: Colors.primary.main,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.sm,
        alignSelf: 'flex-start',
        marginTop: Spacing.sm,
    },
    heroButtonText: {
        color: Colors.primary.contrast,
        fontSize: Typography.sizes.sm,
        fontWeight: Typography.weights.semibold as any,
    },
    section: {
        marginTop: Spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        marginBottom: Spacing.sm,
    },
    sectionTitle: {
        fontSize: Typography.sizes.lg,
        fontWeight: Typography.weights.bold as any,
        color: Colors.text.primary,
    },
    seeAllText: {
        fontSize: Typography.sizes.sm,
        color: Colors.primary.main,
        fontWeight: Typography.weights.medium as any,
    },
    categoriesContainer: {
        paddingRight: Spacing.md,
        gap: Spacing.sm,
    },
    productsContainer: {
        paddingRight: Spacing.md,
        gap: Spacing.md,
    },
    productCard: {
        width: width * 0.42,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing.md,
        gap: Spacing.sm,
    },
    gridProductCard: {
        width: (width - Spacing.md * 2 - Spacing.sm) / 2,
    },
});
