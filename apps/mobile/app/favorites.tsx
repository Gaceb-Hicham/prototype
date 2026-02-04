/**
 * VELORA - Favorites Screen
 * Wishlist/Favorites view
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';
import { useFavoritesStore, useCartStore } from '@/stores';
import type { Product } from '@/types';

const { width } = Dimensions.get('window');

export default function FavoritesScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { favorites, removeFromFavorites } = useFavoritesStore();
    const { addItem } = useCartStore();

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const handleAddToCart = (product: Product) => {
        // Create a ShopProduct-like object from the Product
        const shopProduct = {
            id: `sp-${product.id}`,
            shopId: 'shop-1', // Default shop
            productId: product.id,
            price: product.basePrice,
            stock: 10,
            isAvailable: true,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt,
            product: product,
        };
        addItem(shopProduct as any);
    };

    const renderFavorite = ({ item, index }: { item: Product; index: number }) => (
        <Animated.View entering={FadeInDown.delay(index * 50)} style={styles.favoriteCard}>
            <TouchableOpacity
                style={styles.productContent}
                onPress={() => router.push(`/product/${item.id}`)}
                activeOpacity={0.9}
            >
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: item.images?.[0]?.url || 'https://via.placeholder.com/150' }}
                        style={styles.productImage}
                        contentFit="cover"
                    />
                </View>

                <View style={styles.infoContainer}>
                    <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                    <Text style={styles.productBrand}>{item.brand}</Text>
                    <Text style={styles.productPrice}>{formatPrice(item.basePrice)}</Text>

                    <View style={styles.actions}>
                        <TouchableOpacity
                            style={styles.addToCartButton}
                            onPress={() => handleAddToCart(item)}
                        >
                            <Ionicons name="bag-add-outline" size={18} color={Colors.white} />
                            <Text style={styles.addToCartText}>Ajouter</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFromFavorites(item.id)}
            >
                <Ionicons name="heart" size={24} color={Colors.error.DEFAULT} />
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
                <Text style={styles.headerTitle}>Mes Favoris</Text>
                <View style={styles.counterBadge}>
                    <Text style={styles.counterText}>{favorites.length}</Text>
                </View>
            </Animated.View>

            {favorites.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="heart-outline" size={80} color={Colors.text.tertiary} />
                    <Text style={styles.emptyTitle}>Aucun favori</Text>
                    <Text style={styles.emptySubtext}>
                        Ajoutez des produits à vos favoris pour les retrouver ici
                    </Text>
                    <Button
                        title="Découvrir les produits"
                        onPress={() => router.replace('/(tabs)')}
                        variant="primary"
                        style={{ marginTop: Spacing.lg }}
                    />
                </View>
            ) : (
                <FlatList
                    data={favorites}
                    renderItem={renderFavorite}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            )}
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
    counterBadge: {
        backgroundColor: Colors.secondary.DEFAULT,
        borderRadius: BorderRadius.full,
        minWidth: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing.sm,
    },
    counterText: {
        color: Colors.white,
        fontWeight: '700',
        fontSize: Typography.fontSize.sm,
    },
    listContent: {
        paddingHorizontal: Spacing.md,
        paddingBottom: 100,
    },
    favoriteCard: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.md,
        ...Shadows.card,
    },
    productContent: {
        flex: 1,
        flexDirection: 'row',
        padding: Spacing.sm,
    },
    imageContainer: {
        width: 100,
        height: 120,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    infoContainer: {
        flex: 1,
        marginLeft: Spacing.md,
        justifyContent: 'space-between',
    },
    productName: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
        lineHeight: 20,
    },
    productBrand: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        marginTop: 2,
    },
    productPrice: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.secondary.DEFAULT,
        marginTop: Spacing.xs,
    },
    actions: {
        flexDirection: 'row',
        marginTop: Spacing.xs,
    },
    addToCartButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary.DEFAULT,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.md,
        gap: Spacing.xs,
    },
    addToCartText: {
        color: Colors.white,
        fontSize: Typography.fontSize.sm,
        fontWeight: '600',
    },
    removeButton: {
        position: 'absolute',
        top: Spacing.sm,
        right: Spacing.sm,
        padding: Spacing.xs,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: Spacing.xl,
    },
    emptyTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
        marginTop: Spacing.md,
    },
    emptySubtext: {
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        textAlign: 'center',
        marginTop: Spacing.xs,
        lineHeight: 22,
    },
});
