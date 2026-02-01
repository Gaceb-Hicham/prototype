/**
 * VELORA - ProductCard Component
 * Elegant product card with price-hidden mode for home feed
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '@/constants';
import type { Product, ShopProduct } from '@/types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing[6] * 3) / 2;
const CARD_HEIGHT = CARD_WIDTH * 1.4;

interface ProductCardProps {
    product: Product;
    shopProduct?: ShopProduct; // When showing price
    showPrice?: boolean;
    onPress: () => void;
    index?: number;
    isTrending?: boolean;
    isNew?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
    product,
    shopProduct,
    showPrice = false,
    onPress,
    index = 0,
    isTrending = false,
    isNew = false,
}) => {
    const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price);
    };

    return (
        <Animated.View
            entering={FadeInUp.delay(index * 100).springify()}
            style={styles.container}
        >
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.9}
                style={styles.touchable}
            >
                {/* Image Container */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: primaryImage?.url }}
                        style={styles.image}
                        contentFit="cover"
                        transition={300}
                    />

                    {/* Gradient Overlay */}
                    <LinearGradient
                        colors={['transparent', 'rgba(26, 26, 46, 0.3)']}
                        style={styles.imageOverlay}
                    />

                    {/* Badges */}
                    {(isTrending || isNew) && (
                        <View style={styles.badgeContainer}>
                            {isTrending && (
                                <View style={[styles.badge, styles.trendingBadge]}>
                                    <Text style={styles.badgeText}>TENDANCE</Text>
                                </View>
                            )}
                            {isNew && (
                                <View style={[styles.badge, styles.newBadge]}>
                                    <Text style={styles.badgeText}>NOUVEAU</Text>
                                </View>
                            )}
                        </View>
                    )}

                    {/* Favorite Button (placeholder) */}
                    <TouchableOpacity style={styles.favoriteButton}>
                        <Text style={styles.favoriteIcon}>♡</Text>
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    {/* Brand */}
                    {product.brand && (
                        <Text style={styles.brand}>{product.brand.toUpperCase()}</Text>
                    )}

                    {/* Name */}
                    <Text style={styles.name} numberOfLines={2}>
                        {product.name}
                    </Text>

                    {/* Price Section */}
                    {showPrice && shopProduct && (
                        <View style={styles.priceContainer}>
                            <Text style={styles.price}>{formatPrice(shopProduct.price)}</Text>
                            {shopProduct.originalPrice && shopProduct.originalPrice > shopProduct.price && (
                                <Text style={styles.originalPrice}>
                                    {formatPrice(shopProduct.originalPrice)}
                                </Text>
                            )}
                        </View>
                    )}

                    {/* Shop Distance - only when showing price */}
                    {showPrice && shopProduct?.distance && (
                        <Text style={styles.distance}>
                            à {shopProduct.distance.toFixed(1)} km
                        </Text>
                    )}
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: CARD_WIDTH,
        marginBottom: Spacing[4],
        ...Shadows.md,
    },
    touchable: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
    },
    imageContainer: {
        width: '100%',
        height: CARD_HEIGHT * 0.7,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    imageOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
    },
    badgeContainer: {
        position: 'absolute',
        top: Spacing[2],
        left: Spacing[2],
        flexDirection: 'column',
        gap: Spacing[1],
    },
    badge: {
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: BorderRadius.sm,
    },
    trendingBadge: {
        backgroundColor: Colors.secondary.DEFAULT,
    },
    newBadge: {
        backgroundColor: Colors.primary.DEFAULT,
    },
    badgeText: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.xs,
        color: Colors.white,
        letterSpacing: Typography.letterSpacing.wider,
    },
    favoriteButton: {
        position: 'absolute',
        top: Spacing[2],
        right: Spacing[2],
        width: 32,
        height: 32,
        borderRadius: BorderRadius.full,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    favoriteIcon: {
        fontSize: 18,
        color: Colors.primary.DEFAULT,
    },
    content: {
        padding: Spacing[3],
    },
    brand: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.secondary.DEFAULT,
        letterSpacing: Typography.letterSpacing.wider,
        marginBottom: Spacing[1],
    },
    name: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
        lineHeight: Typography.fontSize.base * Typography.lineHeight.tight,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing[2],
        gap: Spacing[2],
    },
    price: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
    },
    originalPrice: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        textDecorationLine: 'line-through',
    },
    distance: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
});
