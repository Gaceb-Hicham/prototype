/**
 * VELORA - Home Screen
 * Product discovery feed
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
    ActivityIndicator,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows, APP_CONFIG } from '@/constants';
import { ProductCard, CategoryCard, Button } from '@/components';
import { useProductsStore, useCartStore } from '@/stores';
import { api, MOCK_CATEGORIES, MOCK_PRODUCTS } from '@/services';
import type { Product, Category } from '@/types';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [refreshing, setRefreshing] = useState(false);
    // Start with mock data immediately - no loading state on initial render
    const [isLoading, setIsLoading] = useState(false);
    const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES.slice(0, 4));
    const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
    const { getItemCount } = useCartStore();
    const { setSelectedCategory } = useProductsStore();

    // Fetch data from API with fallback to mock - runs in background
    const fetchData = useCallback(async () => {
        try {
            // Add timeout to prevent hanging
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Timeout')), 5000)
            );

            const fetchPromise = Promise.all([
                api.getCategories(),
                api.getTrendingProducts(),
            ]);

            const [catRes, prodRes] = await Promise.race([fetchPromise, timeoutPromise]) as any;

            if (catRes?.success && catRes?.data) {
                setCategories(catRes.data.slice(0, 4));
            }
            if (prodRes?.success && prodRes?.data) {
                setProducts(prodRes.data);
            }
        } catch (error) {
            // Silently fail - mock data is already displayed
            console.warn('API fetch failed (using mock):', error);
        } finally {
            setIsLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        // Fetch in background after initial render
        const timer = setTimeout(() => {
            fetchData();
        }, 100);
        return () => clearTimeout(timer);
    }, [fetchData]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchData();
    }, [fetchData]);

    const handleProductPress = (product: Product) => {
        router.push(`/product/${product.id}`);
    };

    const handleCategoryPress = (category: Category) => {
        // Store selected category and navigate
        setSelectedCategory(category);
        router.push('/(tabs)/categories');
    };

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
                {/* Header */}
                <Animated.View entering={FadeIn.delay(100)} style={styles.header}>
                    <View>
                        <Text style={styles.logo}>{APP_CONFIG.NAME}</Text>
                        <Text style={styles.tagline}>L'élégance à portée de main</Text>
                    </View>
                    <View style={styles.headerIcons}>
                        <TouchableOpacity style={styles.iconButton}>
                            <Ionicons name="notifications-outline" size={24} color={Colors.primary.DEFAULT} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton}>
                            <Ionicons name="heart-outline" size={24} color={Colors.primary.DEFAULT} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={() => router.push('/(tabs)/cart')}
                        >
                            <Ionicons name="cart-outline" size={24} color={Colors.primary.DEFAULT} />
                            {getItemCount() > 0 && (
                                <View style={styles.cartBadge}>
                                    <Text style={styles.cartBadgeText}>{getItemCount()}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>
                </Animated.View>

                {/* Hero Banner */}
                <Animated.View entering={FadeInDown.delay(200)} style={styles.heroBanner}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800' }}
                        style={styles.heroImage}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(26, 26, 46, 0.85)']}
                        style={styles.heroGradient}
                    />
                    <View style={styles.heroContent}>
                        <Text style={styles.heroTitle}>Collection Printemps</Text>
                        <Text style={styles.heroSubtitle}>Découvrez les nouvelles tendances</Text>
                        <Button
                            title="Explorer"
                            onPress={() => router.push('/(tabs)/categories')}
                            variant="gold"
                            size="md"
                            style={styles.heroButton}
                        />
                    </View>
                </Animated.View>

                {/* Categories */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Catégories</Text>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/categories')}>
                            <Text style={styles.seeAll}>Voir tout</Text>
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
                                size="small"
                                index={index}
                            />
                        ))}
                    </ScrollView>
                </View>

                {/* Trending Products */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionTitleContainer}>
                            <Ionicons name="trending-up" size={20} color={Colors.secondary.DEFAULT} />
                            <Text style={styles.sectionTitle}>Tendances</Text>
                        </View>
                    </View>
                    <Text style={styles.sectionSubtitle}>Les plus populaires du moment</Text>
                </View>

                {/* Products Grid */}
                <View style={styles.productsGrid}>
                    {products.map((product, index) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            showPrice={false}
                            onPress={() => handleProductPress(product)}
                            index={index}
                            isTrending={index < 2}
                            isNew={index === 2 || index === 3}
                        />
                    ))}
                </View>

                {/* Bottom Spacing */}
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
        paddingHorizontal: Spacing[6],
        paddingVertical: Spacing[4],
    },
    logo: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['3xl'],
        color: Colors.primary.DEFAULT,
        letterSpacing: Typography.letterSpacing.wider,
    },
    tagline: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    headerIcons: {
        flexDirection: 'row',
        gap: Spacing[2],
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadows.sm,
    },
    cartBadge: {
        position: 'absolute',
        top: -2,
        right: -2,
        backgroundColor: Colors.secondary.DEFAULT,
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cartBadgeText: {
        color: Colors.white,
        fontSize: 10,
        fontWeight: 'bold',
    },
    heroBanner: {
        height: 220,
        marginHorizontal: Spacing[6],
        borderRadius: BorderRadius['2xl'],
        overflow: 'hidden',
        marginBottom: Spacing[6],
        ...Shadows.lg,
    },
    heroImage: {
        ...StyleSheet.absoluteFillObject,
    },
    heroGradient: {
        ...StyleSheet.absoluteFillObject,
    },
    heroContent: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: Spacing[6],
    },
    heroTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.white,
    },
    heroSubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.accent.light,
        marginTop: Spacing[1],
        marginBottom: Spacing[4],
    },
    heroButton: {
        alignSelf: 'flex-start',
    },
    section: {
        paddingHorizontal: Spacing[6],
        marginBottom: Spacing[4],
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing[3],
    },
    sectionTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing[2],
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
    },
    sectionSubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginBottom: Spacing[4],
    },
    seeAll: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
    },
    categoriesContainer: {
        paddingRight: Spacing[6],
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing[6],
        justifyContent: 'space-between',
    },
});
