/**
 * VELORA - Shop Products Management
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';

interface ShopProductItem {
    id: string;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    stock: number;
    sold: number;
    status: 'active' | 'low_stock' | 'out_of_stock';
}

const MOCK_PRODUCTS: ShopProductItem[] = [
    { id: '1', name: 'Robe de Soirée Élégante', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200', price: 12500, originalPrice: 15000, stock: 5, sold: 23, status: 'active' },
    { id: '2', name: 'Sac Cuir Premium', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200', price: 25000, originalPrice: 30000, stock: 2, sold: 8, status: 'low_stock' },
    { id: '3', name: 'Collier Perles Fines', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200', price: 18000, stock: 4, sold: 12, status: 'active' },
    { id: '4', name: 'Parfum Rose Intense', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=200', price: 15000, stock: 0, sold: 45, status: 'out_of_stock' },
    { id: '5', name: 'Escarpins Classiques', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=200', price: 11000, stock: 6, sold: 18, status: 'active' },
];

export default function ShopProductsScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | 'active' | 'low_stock' | 'out_of_stock'>('all');

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ').format(price) + ' DA';
    };

    const filteredProducts = MOCK_PRODUCTS.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'all' || product.status === filter;
        return matchesSearch && matchesFilter;
    });

    const renderProduct = ({ item, index }: { item: ShopProductItem; index: number }) => (
        <Animated.View entering={FadeInDown.delay(index * 50)}>
            <TouchableOpacity style={styles.productCard} activeOpacity={0.7}>
                <Image source={{ uri: item.image }} style={styles.productImage} contentFit="cover" />

                <View style={styles.productContent}>
                    <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>

                    <View style={styles.priceRow}>
                        <Text style={styles.productPrice}>{formatPrice(item.price)}</Text>
                        {item.originalPrice && (
                            <Text style={styles.originalPrice}>{formatPrice(item.originalPrice)}</Text>
                        )}
                    </View>

                    <View style={styles.statsRow}>
                        <View style={styles.stat}>
                            <Ionicons name="cube-outline" size={14} color={Colors.text.secondary} />
                            <Text style={styles.statText}>{item.stock} en stock</Text>
                        </View>
                        <View style={styles.stat}>
                            <Ionicons name="cart-outline" size={14} color={Colors.text.secondary} />
                            <Text style={styles.statText}>{item.sold} vendus</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.productActions}>
                    <View style={[
                        styles.statusBadge,
                        item.status === 'active' && styles.statusActive,
                        item.status === 'low_stock' && styles.statusLowStock,
                        item.status === 'out_of_stock' && styles.statusOutOfStock,
                    ]}>
                        <Text style={[
                            styles.statusText,
                            item.status === 'active' && { color: Colors.success.DEFAULT },
                            item.status === 'low_stock' && { color: Colors.warning.DEFAULT },
                            item.status === 'out_of_stock' && { color: Colors.error.DEFAULT },
                        ]}>
                            {item.status === 'active' ? 'Actif' : item.status === 'low_stock' ? 'Stock bas' : 'Rupture'}
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.editButton}>
                        <Ionicons name="create-outline" size={20} color={Colors.primary.DEFAULT} />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            {/* Search & Filter */}
            <Animated.View entering={FadeIn} style={styles.header}>
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color={Colors.text.secondary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher un produit..."
                        placeholderTextColor={Colors.text.tertiary}
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>

                <View style={styles.filters}>
                    {(['all', 'active', 'low_stock', 'out_of_stock'] as const).map((f) => (
                        <TouchableOpacity
                            key={f}
                            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
                            onPress={() => setFilter(f)}
                        >
                            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                                {f === 'all' ? 'Tous' : f === 'active' ? 'Actifs' : f === 'low_stock' ? 'Stock bas' : 'Rupture'}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </Animated.View>

            {/* Products List */}
            <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id}
                renderItem={renderProduct}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="cube-outline" size={48} color={Colors.neutral[300]} />
                        <Text style={styles.emptyText}>Aucun produit trouvé</Text>
                    </View>
                }
            />

            {/* Add Product FAB */}
            <TouchableOpacity style={styles.fab}>
                <Ionicons name="add" size={28} color={Colors.primary.DEFAULT} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    header: {
        padding: Spacing[4],
        backgroundColor: Colors.white,
        borderBottomWidth: 1,
        borderBottomColor: Colors.neutral[100],
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background.tertiary,
        borderRadius: BorderRadius.lg,
        paddingHorizontal: Spacing[3],
        height: 44,
        gap: Spacing[2],
    },
    searchInput: {
        flex: 1,
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    filters: {
        flexDirection: 'row',
        marginTop: Spacing[3],
        gap: Spacing[2],
    },
    filterButton: {
        paddingHorizontal: Spacing[3],
        paddingVertical: Spacing[2],
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.background.tertiary,
    },
    filterButtonActive: {
        backgroundColor: Colors.secondary.DEFAULT,
    },
    filterText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    filterTextActive: {
        color: Colors.primary.DEFAULT,
    },
    listContent: {
        padding: Spacing[4],
        paddingBottom: 100,
    },
    productCard: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing[3],
        overflow: 'hidden',
        ...Shadows.sm,
    },
    productImage: {
        width: 100,
        height: 120,
    },
    productContent: {
        flex: 1,
        padding: Spacing[3],
        justifyContent: 'space-between',
    },
    productName: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
        lineHeight: Typography.fontSize.base * Typography.lineHeight.tight,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing[2],
    },
    productPrice: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
    },
    originalPrice: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        textDecorationLine: 'line-through',
    },
    statsRow: {
        flexDirection: 'row',
        gap: Spacing[4],
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing[1],
    },
    statText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    productActions: {
        padding: Spacing[3],
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    statusBadge: {
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: BorderRadius.sm,
    },
    statusActive: {
        backgroundColor: Colors.success.background,
    },
    statusLowStock: {
        backgroundColor: Colors.warning.background,
    },
    statusOutOfStock: {
        backgroundColor: Colors.error.background,
    },
    statusText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.xs,
    },
    editButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.accent.light,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: Spacing[10],
    },
    emptyText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.tertiary,
        marginTop: Spacing[3],
    },
    fab: {
        position: 'absolute',
        bottom: Spacing[6],
        right: Spacing[6],
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.secondary.DEFAULT,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadows.lg,
    },
});
