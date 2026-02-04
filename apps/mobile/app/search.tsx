/**
 * VELORA - Search Screen
 * Product search with filters
 */

import React, { useState, useCallback, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { mockProducts, mockCategories } from '@/services';
import type { Product, Category } from '@/types';

const { width } = Dimensions.get('window');
const PRODUCT_WIDTH = (width - Spacing.md * 2 - Spacing.sm) / 2;

export default function SearchScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [priceRange, setPriceRange] = useState<'all' | 'low' | 'mid' | 'high'>('all');
    const [results, setResults] = useState<Product[]>(mockProducts);
    const [showFilters, setShowFilters] = useState(false);

    // Filter products
    const filterProducts = useCallback(() => {
        let filtered = mockProducts;

        // Search query filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.brand.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
        }

        // Category filter
        if (selectedCategory) {
            filtered = filtered.filter(p => p.categoryId === selectedCategory);
        }

        // Price filter
        if (priceRange !== 'all') {
            filtered = filtered.filter(p => {
                if (priceRange === 'low') return p.basePrice < 30000;
                if (priceRange === 'mid') return p.basePrice >= 30000 && p.basePrice < 70000;
                if (priceRange === 'high') return p.basePrice >= 70000;
                return true;
            });
        }

        setResults(filtered);
    }, [searchQuery, selectedCategory, priceRange]);

    useEffect(() => {
        filterProducts();
    }, [filterProducts]);

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedCategory(null);
        setPriceRange('all');
    };

    const renderProduct = ({ item, index }: { item: Product; index: number }) => (
        <Animated.View entering={FadeInDown.delay(index * 50)}>
            <TouchableOpacity
                style={styles.productCard}
                onPress={() => router.push(`/product/${item.id}`)}
                activeOpacity={0.9}
            >
                <View style={styles.productImageContainer}>
                    <Image
                        source={{ uri: item.images?.[0]?.url || 'https://via.placeholder.com/200' }}
                        style={styles.productImage}
                        contentFit="cover"
                    />
                    {item.isTrending && (
                        <View style={styles.trendingBadge}>
                            <Text style={styles.badgeText}>Tendance</Text>
                        </View>
                    )}
                </View>
                <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.productBrand}>{item.brand}</Text>
                <Text style={styles.productPrice}>{formatPrice(item.basePrice)}</Text>
            </TouchableOpacity>
        </Animated.View>
    );

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <Animated.View entering={FadeIn} style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.primary.DEFAULT} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Recherche</Text>
                <View style={{ width: 40 }} />
            </Animated.View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color={Colors.text.tertiary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher produits, marques..."
                        placeholderTextColor={Colors.text.tertiary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoCapitalize="none"
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={20} color={Colors.text.tertiary} />
                        </TouchableOpacity>
                    )}
                </View>
                <TouchableOpacity
                    style={[styles.filterButton, showFilters && styles.filterButtonActive]}
                    onPress={() => setShowFilters(!showFilters)}
                >
                    <Ionicons
                        name="options-outline"
                        size={20}
                        color={showFilters ? Colors.white : Colors.primary.DEFAULT}
                    />
                </TouchableOpacity>
            </View>

            {/* Filters */}
            {showFilters && (
                <Animated.View entering={FadeInDown} style={styles.filtersContainer}>
                    {/* Categories */}
                    <Text style={styles.filterLabel}>Catégories</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
                        <TouchableOpacity
                            style={[styles.categoryChip, !selectedCategory && styles.categoryChipActive]}
                            onPress={() => setSelectedCategory(null)}
                        >
                            <Text style={[styles.categoryChipText, !selectedCategory && styles.categoryChipTextActive]}>
                                Tous
                            </Text>
                        </TouchableOpacity>
                        {mockCategories.map(cat => (
                            <TouchableOpacity
                                key={cat.id}
                                style={[styles.categoryChip, selectedCategory === cat.id && styles.categoryChipActive]}
                                onPress={() => setSelectedCategory(cat.id)}
                            >
                                <Text style={[styles.categoryChipText, selectedCategory === cat.id && styles.categoryChipTextActive]}>
                                    {cat.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {/* Price Range */}
                    <Text style={styles.filterLabel}>Prix</Text>
                    <View style={styles.priceFilters}>
                        {[
                            { key: 'all', label: 'Tous' },
                            { key: 'low', label: '< 30K DZD' },
                            { key: 'mid', label: '30-70K DZD' },
                            { key: 'high', label: '> 70K DZD' },
                        ].map(option => (
                            <TouchableOpacity
                                key={option.key}
                                style={[styles.priceChip, priceRange === option.key && styles.priceChipActive]}
                                onPress={() => setPriceRange(option.key as any)}
                            >
                                <Text style={[styles.priceChipText, priceRange === option.key && styles.priceChipTextActive]}>
                                    {option.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
                        <Text style={styles.clearButtonText}>Effacer les filtres</Text>
                    </TouchableOpacity>
                </Animated.View>
            )}

            {/* Results */}
            <View style={styles.resultsHeader}>
                <Text style={styles.resultsCount}>{results.length} résultat{results.length !== 1 ? 's' : ''}</Text>
            </View>

            <FlatList
                data={results}
                renderItem={renderProduct}
                keyExtractor={item => item.id}
                numColumns={2}
                columnWrapperStyle={styles.productRow}
                contentContainerStyle={styles.productsList}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="search-outline" size={60} color={Colors.text.tertiary} />
                        <Text style={styles.emptyText}>Aucun produit trouvé</Text>
                        <Text style={styles.emptySubtext}>Essayez d'autres termes de recherche</Text>
                    </View>
                }
            />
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
        alignItems: 'center',
        justifyContent: 'space-between',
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
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: Spacing.md,
        gap: Spacing.sm,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        paddingHorizontal: Spacing.md,
        height: 48,
        ...Shadows.sm,
    },
    searchInput: {
        flex: 1,
        marginLeft: Spacing.sm,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    filterButton: {
        width: 48,
        height: 48,
        borderRadius: BorderRadius.xl,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadows.sm,
    },
    filterButtonActive: {
        backgroundColor: Colors.secondary.DEFAULT,
    },
    filtersContainer: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        backgroundColor: Colors.white,
        marginTop: Spacing.sm,
        marginHorizontal: Spacing.md,
        borderRadius: BorderRadius.xl,
        ...Shadows.sm,
    },
    filterLabel: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginBottom: Spacing.xs,
        marginTop: Spacing.sm,
    },
    categoriesScroll: {
        marginVertical: Spacing.xs,
    },
    categoryChip: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        backgroundColor: Colors.background.tertiary,
        borderRadius: BorderRadius.full,
        marginRight: Spacing.xs,
    },
    categoryChipActive: {
        backgroundColor: Colors.secondary.DEFAULT,
    },
    categoryChipText: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    categoryChipTextActive: {
        color: Colors.white,
        fontWeight: '600',
    },
    priceFilters: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.xs,
        marginVertical: Spacing.xs,
    },
    priceChip: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        backgroundColor: Colors.background.tertiary,
        borderRadius: BorderRadius.full,
    },
    priceChipActive: {
        backgroundColor: Colors.primary.DEFAULT,
    },
    priceChipText: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    priceChipTextActive: {
        color: Colors.white,
        fontWeight: '600',
    },
    clearButton: {
        alignSelf: 'center',
        marginTop: Spacing.md,
    },
    clearButtonText: {
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
        fontWeight: '600',
    },
    resultsHeader: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
    },
    resultsCount: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    productsList: {
        paddingHorizontal: Spacing.md,
        paddingBottom: 100,
    },
    productRow: {
        justifyContent: 'space-between',
    },
    productCard: {
        width: PRODUCT_WIDTH,
        marginBottom: Spacing.md,
    },
    productImageContainer: {
        width: PRODUCT_WIDTH,
        height: PRODUCT_WIDTH * 1.3,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        backgroundColor: Colors.background.tertiary,
        ...Shadows.card,
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    trendingBadge: {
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
    productBrand: {
        fontSize: Typography.fontSize.xs,
        color: Colors.text.tertiary,
        marginTop: 2,
    },
    productPrice: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.md,
        color: Colors.secondary.DEFAULT,
        marginTop: 4,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.xxl,
    },
    emptyText: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.text.primary,
        marginTop: Spacing.md,
    },
    emptySubtext: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        marginTop: Spacing.xs,
    },
});
