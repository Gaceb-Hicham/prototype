/**
 * VELORA - Product Detail Screen
 * 100% Offline Mode
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';
import { useCartStore, useFavoritesStore } from '@/stores';
import { apiService, mockProducts, mockShopProducts, mockShops } from '@/services';
import type { Product, ShopProduct, Shop } from '@/types';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [product, setProduct] = useState<Product | null>(null);
    const [offers, setOffers] = useState<ShopProduct[]>([]);
    const [selectedOffer, setSelectedOffer] = useState<ShopProduct | null>(null);
    const [selectedShop, setSelectedShop] = useState<Shop | null>(null);

    // Cart & Favorites stores
    const { addItem, getItemCount } = useCartStore();
    const { isFavorite, toggleFavorite } = useFavoritesStore();

    // Fetch product from local service
    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;

            try {
                const prod = await apiService.getProductById(id as string);
                if (prod) {
                    setProduct(prod);
                    const productOffers = await apiService.getShopProductsByProduct(id as string);
                    setOffers(productOffers);
                    if (productOffers.length > 0) {
                        setSelectedOffer(productOffers[0]);
                        const shop = await apiService.getShopById(productOffers[0].shopId);
                        setSelectedShop(shop);
                    }
                } else {
                    // Fallback to first product
                    setProduct(mockProducts[0]);
                    setOffers(mockShopProducts.slice(0, 2));
                    setSelectedOffer(mockShopProducts[0]);
                }
            } catch (error) {
                console.warn('Error loading product:', error);
                setProduct(mockProducts[0]);
            }
        };

        fetchProduct();
    }, [id]);

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const handleToggleFavorite = () => {
        if (product) {
            toggleFavorite(product);
        }
    };

    const handleAddToCart = () => {
        if (!product || !selectedOffer) return;

        // Ensure product data is attached to selectedOffer for the cart
        const offerWithProduct: ShopProduct = {
            ...selectedOffer,
            product: product,
        };
        addItem(offerWithProduct, 1);

        Alert.alert(
            'Ajouté au panier',
            `${product.name} a été ajouté à votre panier.`,
            [{ text: 'OK' }]
        );
    };

    const handleSelectOffer = async (offer: ShopProduct) => {
        setSelectedOffer(offer);
        const shop = await apiService.getShopById(offer.shopId);
        setSelectedShop(shop);
    };

    if (!product) {
        return (
            <View style={[styles.container, styles.loadingContainer]}>
                <Text style={styles.loadingText}>Chargement...</Text>
            </View>
        );
    }

    const primaryImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Product Image */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: primaryImage }}
                        style={styles.productImage}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['rgba(0,0,0,0.4)', 'transparent', 'transparent']}
                        style={styles.imageGradient}
                    />

                    {/* Back Button */}
                    <TouchableOpacity
                        style={[styles.backButton, { top: insets.top + 10 }]}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>

                    {/* Cart Button */}
                    <TouchableOpacity
                        style={[styles.cartButton, { top: insets.top + 10 }]}
                        onPress={() => router.push('/(tabs)/cart')}
                    >
                        <Ionicons name="bag-outline" size={24} color="#FFF" />
                        {getItemCount() > 0 && (
                            <View style={styles.cartBadge}>
                                <Text style={styles.cartBadgeText}>{getItemCount()}</Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* Badges */}
                    <View style={styles.badgesContainer}>
                        {product.isTrending && (
                            <View style={[styles.badge, styles.trendingBadge]}>
                                <Text style={styles.badgeText}>🔥 Tendance</Text>
                            </View>
                        )}
                        {product.isNew && (
                            <View style={[styles.badge, styles.newBadge]}>
                                <Text style={styles.badgeText}>Nouveau</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Product Info */}
                <View style={styles.infoContainer}>
                    <Text style={styles.brand}>{product.brand}</Text>
                    <Text style={styles.productName}>{product.name}</Text>

                    {/* Rating */}
                    <View style={styles.ratingContainer}>
                        <Ionicons name="star" size={16} color={Colors.accent.DEFAULT} />
                        <Text style={styles.ratingText}>{product.averageRating || 4.5}</Text>
                        <Text style={styles.reviewCount}>({product.reviewCount || 0} avis)</Text>
                    </View>

                    {/* Price */}
                    <Text style={styles.price}>
                        {selectedOffer ? formatPrice(selectedOffer.price) : formatPrice(product.basePrice)}
                    </Text>

                    {/* Description */}
                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{product.description}</Text>

                    {/* Offers from shops */}
                    {offers.length > 0 && (
                        <>
                            <Text style={styles.sectionTitle}>Disponible chez</Text>
                            {offers.map((offer) => {
                                const shop = mockShops.find(s => s.id === offer.shopId);
                                return (
                                    <TouchableOpacity
                                        key={offer.id}
                                        style={[
                                            styles.offerCard,
                                            selectedOffer?.id === offer.id && styles.offerCardSelected,
                                        ]}
                                        onPress={() => handleSelectOffer(offer)}
                                        onLongPress={() => shop && router.push(`/shop/${shop.id}`)}
                                    >
                                        <View style={styles.offerInfo}>
                                            <TouchableOpacity
                                                onPress={() => shop && router.push(`/shop/${shop.id}`)}
                                                style={styles.shopNameLink}
                                            >
                                                <Text style={styles.shopName}>{shop?.name || 'Boutique'}</Text>
                                                <Ionicons name="chevron-forward" size={14} color={Colors.secondary.DEFAULT} />
                                            </TouchableOpacity>
                                            <Text style={styles.stockInfo}>
                                                {offer.stock > 0 ? `${offer.stock} en stock` : 'Rupture de stock'}
                                            </Text>
                                        </View>
                                        <View style={styles.offerPrice}>
                                            <Text style={styles.offerPriceText}>{formatPrice(offer.price)}</Text>
                                            {selectedOffer?.id === offer.id && (
                                                <Ionicons name="checkmark-circle" size={20} color={Colors.primary.DEFAULT} />
                                            )}
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </>
                    )}

                    <View style={{ height: 120 }} />
                </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <View style={[styles.bottomBar, { paddingBottom: insets.bottom + Spacing.md }]}>
                {/* Favorite Button */}
                <TouchableOpacity
                    style={styles.favoriteButtonBottom}
                    onPress={handleToggleFavorite}
                >
                    <Ionicons
                        name={product && isFavorite(product.id) ? 'heart' : 'heart-outline'}
                        size={24}
                        color={product && isFavorite(product.id) ? Colors.error.DEFAULT : Colors.primary.DEFAULT}
                    />
                </TouchableOpacity>

                <View style={styles.priceSection}>
                    <Text style={styles.priceLabel}>Prix</Text>
                    <Text style={styles.bottomPrice}>
                        {selectedOffer ? formatPrice(selectedOffer.price) : formatPrice(product.basePrice)}
                    </Text>
                </View>
                <Button
                    title="Ajouter au panier"
                    onPress={handleAddToCart}
                    style={styles.addToCartButton}

                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    loadingContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        fontSize: Typography.sizes.md,
        color: Colors.text.secondary,
    },
    imageContainer: {
        height: width * 0.9,
        width: '100%',
    },
    productImage: {
        ...StyleSheet.absoluteFillObject,
    },
    imageGradient: {
        ...StyleSheet.absoluteFillObject,
        height: 100,
    },
    backButton: {
        position: 'absolute',
        left: Spacing.md,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartButton: {
        position: 'absolute',
        right: Spacing.md,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cartBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: Colors.primary.DEFAULT,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 6,
    },
    cartBadgeText: {
        color: Colors.white,
        fontSize: Typography.sizes.xs,
        fontWeight: Typography.weights.bold as any,
    },
    badgesContainer: {
        position: 'absolute',
        bottom: Spacing.md,
        left: Spacing.md,
        flexDirection: 'row',
        gap: Spacing.xs,
    },
    badge: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.sm,
    },
    trendingBadge: {
        backgroundColor: Colors.accent.DEFAULT,
    },
    newBadge: {
        backgroundColor: Colors.primary.DEFAULT,
    },
    badgeText: {
        color: '#FFF',
        fontSize: Typography.sizes.xs,
        fontWeight: Typography.weights.semibold as any,
    },
    infoContainer: {
        padding: Spacing.md,
        backgroundColor: Colors.background.primary,
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
        marginTop: -BorderRadius.xl,
    },
    brand: {
        fontSize: Typography.sizes.sm,
        color: Colors.text.secondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    productName: {
        fontSize: Typography.sizes.xl,
        fontWeight: Typography.weights.bold as any,
        color: Colors.text.primary,
        marginTop: Spacing.xs,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.sm,
        gap: 4,
    },
    ratingText: {
        fontSize: Typography.sizes.sm,
        fontWeight: Typography.weights.semibold as any,
        color: Colors.text.primary,
    },
    reviewCount: {
        fontSize: Typography.sizes.sm,
        color: Colors.text.secondary,
    },
    price: {
        fontSize: Typography.sizes.xxl,
        fontWeight: Typography.weights.bold as any,
        color: Colors.primary.DEFAULT,
        marginTop: Spacing.md,
    },
    sectionTitle: {
        fontSize: Typography.sizes.md,
        fontWeight: Typography.weights.semibold as any,
        color: Colors.text.primary,
        marginTop: Spacing.lg,
        marginBottom: Spacing.sm,
    },
    description: {
        fontSize: Typography.sizes.sm,
        color: Colors.text.secondary,
        lineHeight: 22,
    },
    offerCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.md,
        backgroundColor: Colors.background.secondary,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.sm,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    offerCardSelected: {
        borderColor: Colors.primary.DEFAULT,
        backgroundColor: Colors.primary.light,
    },
    offerInfo: {
        flex: 1,
    },
    shopName: {
        fontSize: Typography.sizes.md,
        fontWeight: Typography.weights.semibold as any,
        color: Colors.text.primary,
    },
    stockInfo: {
        fontSize: Typography.sizes.xs,
        color: Colors.success.DEFAULT,
        marginTop: 2,
    },
    offerPrice: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    offerPriceText: {
        fontSize: Typography.sizes.lg,
        fontWeight: Typography.weights.bold as any,
        color: Colors.text.primary,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingTop: Spacing.md,
        backgroundColor: Colors.background.primary,
        borderTopWidth: 1,
        borderTopColor: Colors.border.light,
        ...Shadows.md,
    },
    priceSection: {
        flex: 1,
    },
    priceLabel: {
        fontSize: Typography.sizes.xs,
        color: Colors.text.secondary,
    },
    bottomPrice: {
        fontSize: Typography.sizes.xl,
        fontWeight: Typography.weights.bold as any,
        color: Colors.text.primary,
    },
    addToCartButton: {
        flex: 1.5,
        marginLeft: Spacing.md,
    },
    favoriteButton: {
        position: 'absolute',
        right: 60,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    favoriteButtonBottom: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.background.tertiary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border.light,
    },
    shopNameLink: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
});
