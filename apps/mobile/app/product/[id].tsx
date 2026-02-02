/**
 * VELORA - Product Detail Screen
 */

import React, { useState } from 'react';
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
import { useCartStore } from '@/stores';
import type { Product, ShopProduct } from '@/types';

const { width, height } = Dimensions.get('window');

// Mock product data
const MOCK_PRODUCT: Product = {
    id: '1',
    name: 'Robe Soirée Élégante',
    slug: 'robe-soiree',
    description: 'Une robe élégante parfaite pour les occasions spéciales. Tissu de haute qualité avec une coupe flatteuse.',
    categoryId: '1',
    brand: 'Zara',
    isActive: true,
    createdAt: '',
    images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800', isPrimary: true, sortOrder: 0 },
        { id: '2', url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800', isPrimary: false, sortOrder: 1 },
    ],
};

const MOCK_OFFERS: ShopProduct[] = [
    { id: '1', shopId: '1', productId: '1', price: 12500, stock: 10, isAvailable: true, createdAt: '', product: MOCK_PRODUCT, shop: { id: '1', name: 'Boutique Mode', slug: 'boutique-mode', isActive: true, rating: 4.8, reviewCount: 124, createdAt: '' } },
    { id: '2', shopId: '2', productId: '1', price: 13200, stock: 5, isAvailable: true, createdAt: '', product: MOCK_PRODUCT, shop: { id: '2', name: 'Élégance Store', slug: 'elegance-store', isActive: true, rating: 4.5, reviewCount: 89, createdAt: '' } },
];

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [selectedOffer, setSelectedOffer] = useState<ShopProduct | null>(MOCK_OFFERS[0]);

    // Cart store
    const { addItem, getItemCount } = useCartStore();

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const handleAddToCart = () => {
        if (!selectedOffer) return;

        addItem(selectedOffer);
        Alert.alert(
            'Ajouté au panier',
            `${MOCK_PRODUCT.name} a été ajouté à votre panier.`,
            [
                { text: 'Continuer', style: 'cancel' },
                { text: 'Voir le panier', onPress: () => router.push('/(tabs)/cart') },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Image Gallery */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: MOCK_PRODUCT.images[0]?.url }}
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
                    <Text style={styles.brand}>{MOCK_PRODUCT.brand}</Text>
                    <Text style={styles.name}>{MOCK_PRODUCT.name}</Text>
                    <Text style={styles.description}>{MOCK_PRODUCT.description}</Text>

                    {/* Offers Section */}
                    <View style={styles.offersSection}>
                        <Text style={styles.sectionTitle}>Disponible chez</Text>
                        {MOCK_OFFERS.map((offer) => (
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
