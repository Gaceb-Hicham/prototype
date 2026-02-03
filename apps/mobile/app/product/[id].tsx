/**
 * VELORA - Product Detail Screen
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
    ActivityIndicator,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';
import { useCartStore } from '@/stores';
import { api, getMockProduct, getMockOffersForProduct, MOCK_PRODUCTS, MOCK_OFFERS } from '@/services';
import type { Product, ShopProduct } from '@/types';

const { width, height } = Dimensions.get('window');

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [product, setProduct] = useState<Product | null>(null);
    const [offers, setOffers] = useState<ShopProduct[]>([]);
    const [selectedOffer, setSelectedOffer] = useState<ShopProduct | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Cart store
    const { addItem, getItemCount } = useCartStore();

    // Fetch product from API or fallback
    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;

            try {
                const response = await api.getProduct(id as string);
                if (response.success && response.data) {
                    setProduct(response.data);
                    // Use offers from the product response if available
                    if (response.data.offers && response.data.offers.length > 0) {
                        setOffers(response.data.offers);
                        setSelectedOffer(response.data.offers[0]);
                    }
                } else {
                    throw new Error('Product not found');
                }
            } catch (error) {
                console.warn('API unavailable, using mock data:', error);
                // Fallback to mock
                const mockProduct = getMockProduct(id as string) || MOCK_PRODUCTS[0];
                const mockOffers = getMockOffersForProduct(id as string);
                setProduct(mockProduct);
                setOffers(mockOffers.length > 0 ? mockOffers : MOCK_OFFERS.slice(0, 2));
                setSelectedOffer(mockOffers[0] || MOCK_OFFERS[0]);
            } finally {
                setIsLoading(false);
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

    const handleAddToCart = () => {
        if (!selectedOffer || !product) return;

        addItem(selectedOffer);
        Alert.alert(
            'Ajouté au panier',
            `${product.name} a été ajouté à votre panier.`,
            [
                { text: 'Continuer', style: 'cancel' },
                { text: 'Voir le panier', onPress: () => router.push('/(tabs)/cart') },
            ]
        );
    };

    if (isLoading) {
        return (
            <View style={[styles.container, styles.centered]}>
                <ActivityIndicator size="large" color={Colors.secondary.DEFAULT} />
            </View>
        );
    }

    if (!product) {
        return (
            <View style={[styles.container, styles.centered]}>
                <Text style={styles.errorText}>Produit non trouvé</Text>
                <Button title="Retour" onPress={() => router.back()} variant="outline" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Image Gallery */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: product.images[0]?.url }}
                        style={styles.mainImage}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['rgba(26, 26, 46, 0.3)', 'transparent']}
                        style={styles.imageGradient}
                    />

                    {/* Back Button */}
                    <TouchableOpacity
                        style={[styles.backButton, { top: insets.top + Spacing[2] }]}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={24} color={Colors.white} />
                    </TouchableOpacity>

                    {/* Favorite Button */}
                    <TouchableOpacity
                        style={[styles.favoriteButton, { top: insets.top + Spacing[2] }]}
                    >
                        <Ionicons name="heart-outline" size={24} color={Colors.white} />
                    </TouchableOpacity>

                    {/* Cart Badge */}
                    {getItemCount() > 0 && (
                        <TouchableOpacity
                            style={[styles.cartButton, { top: insets.top + Spacing[2] }]}
                            onPress={() => router.push('/(tabs)/cart')}
                        >
                            <Ionicons name="cart" size={24} color={Colors.white} />
                            <View style={styles.cartBadge}>
                                <Text style={styles.cartBadgeText}>{getItemCount()}</Text>
                            </View>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Product Info */}
                <View style={styles.content}>
                    <Text style={styles.brand}>{product.brand}</Text>
                    <Text style={styles.name}>{product.name}</Text>
                    <Text style={styles.description}>{product.description}</Text>

                    {/* Offers Section */}
                    <View style={styles.offersSection}>
                        <Text style={styles.sectionTitle}>Disponible chez</Text>
                        {offers.map((offer) => (
                            <TouchableOpacity
                                key={offer.id}
                                style={[
                                    styles.offerCard,
                                    selectedOffer?.id === offer.id && styles.offerCardSelected,
                                ]}
                                onPress={() => setSelectedOffer(offer)}
                            >
                                <View style={styles.offerInfo}>
                                    <Text style={styles.shopName}>{offer.shop?.name}</Text>
                                    <View style={styles.ratingContainer}>
                                        <Ionicons name="star" size={14} color={Colors.secondary.DEFAULT} />
                                        <Text style={styles.rating}>{offer.shop?.rating}</Text>
                                        <Text style={styles.stockText}>
                                            {offer.stock > 0 ? `${offer.stock} en stock` : 'Rupture'}
                                        </Text>
                                    </View>
                                </View>
                                <Text style={styles.offerPrice}>{formatPrice(offer.price)}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View style={{ height: 120 }} />
                </View>
            </ScrollView>

            {/* Bottom Action */}
            <View style={[styles.bottomAction, { paddingBottom: insets.bottom + Spacing[4] }]}>
                {selectedOffer && (
                    <>
                        <View style={styles.priceContainer}>
                            <Text style={styles.priceLabel}>Prix</Text>
                            <Text style={styles.price}>{formatPrice(selectedOffer.price)}</Text>
                        </View>
                        <Button
                            title="Ajouter au panier"
                            onPress={handleAddToCart}
                            variant="primary"
                            style={styles.addButton}
                            disabled={!selectedOffer.isAvailable || selectedOffer.stock <= 0}
                        />
                    </>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.lg,
        color: Colors.text.secondary,
        marginBottom: Spacing[4],
    },
    imageContainer: {
        width,
        height: height * 0.5,
        position: 'relative',
    },
    mainImage: {
        width: '100%',
        height: '100%',
    },
    imageGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 100,
    },
    backButton: {
        position: 'absolute',
        left: Spacing[4],
        width: 44,
        height: 44,
        borderRadius: BorderRadius.full,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    favoriteButton: {
        position: 'absolute',
        right: Spacing[4],
        width: 44,
        height: 44,
        borderRadius: BorderRadius.full,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cartButton: {
        position: 'absolute',
        right: Spacing[4] + 52,
        width: 44,
        height: 44,
        borderRadius: BorderRadius.full,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cartBadge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: Colors.secondary.DEFAULT,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cartBadgeText: {
        color: Colors.white,
        fontSize: 11,
        fontWeight: 'bold',
    },
    content: {
        padding: Spacing[6],
        marginTop: -BorderRadius['2xl'],
        backgroundColor: Colors.background.primary,
        borderTopLeftRadius: BorderRadius['2xl'],
        borderTopRightRadius: BorderRadius['2xl'],
    },
    brand: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
        letterSpacing: Typography.letterSpacing.wider,
        textTransform: 'uppercase',
    },
    name: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
        marginTop: Spacing[1],
    },
    description: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        lineHeight: Typography.fontSize.base * Typography.lineHeight.relaxed,
        marginTop: Spacing[4],
    },
    offersSection: {
        marginTop: Spacing[6],
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[3],
    },
    offerCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: Spacing[4],
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing[3],
        borderWidth: 2,
        borderColor: 'transparent',
        ...Shadows.sm,
    },
    offerCardSelected: {
        borderColor: Colors.secondary.DEFAULT,
    },
    offerInfo: {
        flex: 1,
    },
    shopName: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing[1],
    },
    rating: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginLeft: Spacing[1],
    },
    stockText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.text.tertiary,
        marginLeft: Spacing[3],
    },
    offerPrice: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.secondary.DEFAULT,
    },
    bottomAction: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing[6],
        paddingTop: Spacing[4],
        ...Shadows.lg,
        borderTopLeftRadius: BorderRadius['2xl'],
        borderTopRightRadius: BorderRadius['2xl'],
    },
    priceContainer: {
        flex: 1,
    },
    priceLabel: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    price: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
    },
    addButton: {
        flex: 1,
        marginLeft: Spacing[4],
    },
});
