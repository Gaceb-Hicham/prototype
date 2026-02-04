/**
 * VELORA - ProductCard Component
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import type { Product, ShopProduct } from '@/types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing[6] * 3) / 2;

interface ProductCardProps {
    product: Product;
    shopProduct?: ShopProduct;
    showPrice?: boolean;
    onPress: () => void;
    index?: number;
    isTrending?: boolean;
    isNew?: boolean;
    style?: ViewStyle | ViewStyle[];
}

export const ProductCard: React.FC<ProductCardProps> = ({
    product,
    shopProduct,
    showPrice = true,
    onPress,
    index = 0,
    isTrending = false,
    isNew = false,
    style,
}) => {
    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const imageUrl = product.images?.[0]?.url || 'https://via.placeholder.com/300';

    return (
        <Animated.View entering={FadeInDown.delay(index * 100).springify()}>
            <TouchableOpacity
                style={styles.container}
                onPress={onPress}
                activeOpacity={0.9}
            >
                {/* Image Container */}
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: imageUrl }}
                        style={styles.image}
                        contentFit="cover"
                        transition={200}
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(26, 26, 46, 0.4)']}
                        style={styles.imageGradient}
                    />

                    {/* Badges */}
                    <View style={styles.badgeContainer}>
                        {isTrending && (
                            <View style={[styles.badge, styles.trendingBadge]}>
                                <Text style={styles.badgeText}>Tendance</Text>
                            </View>
                        )}
                        {isNew && (
                            <View style={[styles.badge, styles.newBadge]}>
                                <Text style={styles.badgeText}>Nouveau</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    {product.brand && (
                        <Text style={styles.brand} numberOfLines={1}>
                            {product.brand}
                        </Text>
                    )}
                    <Text style={styles.name} numberOfLines={2}>
                        {product.name}
                    </Text>

                    {showPrice && shopProduct && (
                        <View style={styles.priceContainer}>
                            <Text style={styles.price}>
                                {formatPrice(shopProduct.price)}
                            </Text>
                            {shopProduct.compareAtPrice && shopProduct.compareAtPrice > shopProduct.price && (
                                <Text style={styles.comparePrice}>
                                    {formatPrice(shopProduct.compareAtPrice)}
                                </Text>
                            )}
                        </View>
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
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.sm,
    },
    imageContainer: {
        width: '100%',
        height: CARD_WIDTH * 1.3,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    imageGradient: {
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
        flexDirection: 'row',
        gap: Spacing[1],
    },
    badge: {
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: BorderRadius.md,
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
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    content: {
        padding: Spacing[3],
    },
    brand: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.secondary.DEFAULT,
        textTransform: 'uppercase',
        letterSpacing: Typography.letterSpacing.wider,
        marginBottom: Spacing[1],
    },
    name: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.primary,
        lineHeight: Typography.fontSize.sm * Typography.lineHeight.normal,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing[2],
        gap: Spacing[2],
    },
    price: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
    },
    comparePrice: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        textDecorationLine: 'line-through',
    },
});

export default ProductCard;
