/**
 * VELORA - Product Detail Screen
 * Shows product with best price and alternative shops
 */

import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    TouchableOpacity,
    FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInUp, SlideInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';
import { useCartStore } from '@/stores';
import type { Product, ShopProduct, Shop } from '@/types';

const { width, height } = Dimensions.get('window');
const IMAGE_HEIGHT = height * 0.5;

// Mock data
const MOCK_PRODUCT: Product = {
    id: '1',
    name: 'Robe de Soirée Élégante',
    slug: 'robe-soiree-elegante',
    description: 'Une robe de soirée sophistiquée, parfaite pour les occasions spéciales. Tissu de haute qualité avec une coupe flatteuse qui sublime votre silhouette.',
    categoryId: '1',
    brand: 'ZARA',
    isActive: true,
    createdAt: '',
    attributes: {
        colors: ['Noir', 'Bordeaux', 'Bleu Marine'],
        sizes: ['S', 'M', 'L', 'XL'],
        material: 'Polyester, Élasthanne',
    },
    images: [
        { id: '1', url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800', isPrimary: true, sortOrder: 0 },
        { id: '2', url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800', isPrimary: false, sortOrder: 1 },
        { id: '3', url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800', isPrimary: false, sortOrder: 2 },
    ],
};

const MOCK_SHOPS: ShopProduct[] = [
    {
        id: 'sp1',
        shopId: 's1',
        shop: { id: 's1', name: 'Boutique Élégance', slug: 'elegance', location: { latitude: 36.75, longitude: 3.06 }, address: 'Rue Didouche Mourad, Alger', city: 'Alger', wilaya: 'Alger', isActive: true, createdAt: '', rating: 4.8, totalReviews: 156 },
        productId: '1',
        price: 12500,
        originalPrice: 15000,
        stockQuantity: 5,
        availability: 'in_stock',
        isFeatured: true,
        distance: 1.2,
        createdAt: '',
    },
    {
        id: 'sp2',
        shopId: 's2',
        shop: { id: 's2', name: 'Mode Chic', slug: 'mode-chic', location: { latitude: 36.76, longitude: 3.05 }, address: 'Centre Commercial Bab Ezzouar', city: 'Alger', wilaya: 'Alger', isActive: true, createdAt: '', rating: 4.5, totalReviews: 89 },
        productId: '1',
        price: 13200,
        stockQuantity: 3,
        availability: 'in_stock',
        isFeatured: false,
        distance: 3.5,
        createdAt: '',
    },
    {
        id: 'sp3',
        shopId: 's3',
        shop: { id: 's3', name: 'Fashion Store', slug: 'fashion-store', location: { latitude: 36.74, longitude: 3.07 }, address: 'Rue Ben M\'hidi, Alger', city: 'Alger', wilaya: 'Alger', isActive: true, createdAt: '', rating: 4.2, totalReviews: 67 },
        productId: '1',
        price: 14000,
        stockQuantity: 8,
        availability: 'in_stock',
        isFeatured: false,
        distance: 5.8,
        createdAt: '',
    },
];

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [selectedShopProduct, setSelectedShopProduct] = useState<ShopProduct>(MOCK_SHOPS[0]);
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);

    const addItem = useCartStore((state) => state.addItem);

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price) + ' DA';
    };

    const handleAddToCart = () => {
        if (!selectedSize || !selectedColor) {
            // Show error
            return;
        }
        addItem(selectedShopProduct!);
        router.push('/(tabs)/cart');
    };

    const renderImageDot = (index: number) => (
        <View
            key={index}
            style={[
                styles.imageDot,
                index === activeImageIndex && styles.imageDotActive,
            ]}
        />
    );

    const renderShopOffer = ({ item, index }: { item: ShopProduct; index: number }) => {
        const isSelected = selectedShopProduct?.id === item.id;
        const isBestPrice = index === 0;

        return (
            <Animated.View entering={SlideInRight.delay(index * 100)}>
                <TouchableOpacity
                    style={[styles.shopCard, isSelected && styles.shopCardSelected]}
                    onPress={() => setSelectedShopProduct(item)}
                    activeOpacity={0.8}
                >
                    {isBestPrice && (
                        <View style={styles.bestPriceBadge}>
                            <Text style={styles.bestPriceText}>MEILLEUR PRIX</Text>
                        </View>
                    )}

                    <View style={styles.shopInfo}>
                        <Text style={styles.shopName}>{item.shop.name}</Text>
                        <View style={styles.shopMeta}>
                            <Ionicons name="location-outline" size={14} color={Colors.text.secondary} />
                            <Text style={styles.shopDistance}>{item.distance?.toFixed(1)} km</Text>
                            <Ionicons name="star" size={14} color={Colors.secondary.DEFAULT} style={{ marginLeft: Spacing[3] }} />
                            <Text style={styles.shopRating}>{item.shop.rating}</Text>
                        </View>
                    </View>

                    <View style={styles.shopPriceContainer}>
                        <Text style={styles.shopPrice}>{formatPrice(item.price)}</Text>
                        {item.originalPrice && item.originalPrice > item.price && (
                            <Text style={styles.shopOriginalPrice}>{formatPrice(item.originalPrice)}</Text>
                        )}
                    </View>

                    {isSelected && (
                        <View style={styles.selectedIndicator}>
                            <Ionicons name="checkmark-circle" size={24} color={Colors.secondary.DEFAULT} />
                        </View>
                    )}
                </TouchableOpacity>
            </Animated.View>
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                {/* Image Gallery */}
                <View style={styles.imageContainer}>
                    <FlatList
                        data={MOCK_PRODUCT.images}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={(e) => {
                            const index = Math.round(e.nativeEvent.contentOffset.x / width);
                            setActiveImageIndex(index);
                        }}
                        renderItem={({ item }) => (
                            <Image
                                source={{ uri: item.url }}
                                style={styles.productImage}
                                contentFit="cover"
                            />
                        )}
                        keyExtractor={(item) => item.id}
                    />

                    {/* Image Indicators */}
                    <View style={styles.imageIndicators}>
                        {MOCK_PRODUCT.images.map((_, index) => renderImageDot(index))}
                    </View>

                    {/* Back Button */}
                    <TouchableOpacity
                        style={[styles.backButton, { top: insets.top + Spacing[2] }]}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={24} color={Colors.primary.DEFAULT} />
                    </TouchableOpacity>

                    {/* Action Buttons */}
                    <View style={[styles.actionButtons, { top: insets.top + Spacing[2] }]}>
                        <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="heart-outline" size={24} color={Colors.primary.DEFAULT} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="share-outline" size={24} color={Colors.primary.DEFAULT} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Product Info */}
                <Animated.View entering={FadeInUp.delay(200)} style={styles.contentContainer}>
                    {/* Brand & Name */}
                    <View style={styles.header}>
                        <Text style={styles.brand}>{MOCK_PRODUCT.brand}</Text>
                        <Text style={styles.name}>{MOCK_PRODUCT.name}</Text>
                    </View>

                    {/* Price (from selected shop) */}
                    <View style={styles.priceSection}>
                        <Text style={styles.currentPrice}>{formatPrice(selectedShopProduct.price)}</Text>
                        {selectedShopProduct.originalPrice && (
                            <>
                                <Text style={styles.originalPrice}>{formatPrice(selectedShopProduct.originalPrice)}</Text>
                                <View style={styles.discountBadge}>
                                    <Text style={styles.discountText}>
                                        -{Math.round((1 - selectedShopProduct.price / selectedShopProduct.originalPrice) * 100)}%
                                    </Text>
                                </View>
                            </>
                        )}
                    </View>

                    {/* Description */}
                    <Text style={styles.description}>{MOCK_PRODUCT.description}</Text>

                    {/* Size Selection */}
                    <View style={styles.optionSection}>
                        <Text style={styles.optionTitle}>Taille</Text>
                        <View style={styles.optionRow}>
                            {MOCK_PRODUCT.attributes?.sizes?.map((size) => (
                                <TouchableOpacity
                                    key={size}
                                    style={[
                                        styles.sizeButton,
                                        selectedSize === size && styles.sizeButtonSelected,
                                    ]}
                                    onPress={() => setSelectedSize(size)}
                                >
                                    <Text
                                        style={[
                                            styles.sizeText,
                                            selectedSize === size && styles.sizeTextSelected,
                                        ]}
                                    >
                                        {size}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Color Selection */}
                    <View style={styles.optionSection}>
                        <Text style={styles.optionTitle}>Couleur</Text>
                        <View style={styles.optionRow}>
                            {MOCK_PRODUCT.attributes?.colors?.map((color) => (
                                <TouchableOpacity
                                    key={color}
                                    style={[
                                        styles.colorButton,
                                        selectedColor === color && styles.colorButtonSelected,
                                    ]}
                                    onPress={() => setSelectedColor(color)}
                                >
                                    <Text
                                        style={[
                                            styles.colorText,
                                            selectedColor === color && styles.colorTextSelected,
                                        ]}
                                    >
                                        {color}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Available Shops */}
                    <View style={styles.shopsSection}>
                        <Text style={styles.shopsTitle}>Disponible dans {MOCK_SHOPS.length} boutiques</Text>
                        <Text style={styles.shopsSubtitle}>Trié par prix et distance</Text>

                        {MOCK_SHOPS.map((item, index) => (
                            <View key={item.id}>
                                {renderShopOffer({ item, index })}
                            </View>
                        ))}
                    </View>

                    {/* Bottom Spacing */}
                    <View style={{ height: 120 }} />
                </Animated.View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <View style={[styles.bottomBar, { paddingBottom: insets.bottom || Spacing[4] }]}>
                <View style={styles.bottomBarContent}>
                    <View style={styles.selectedShopInfo}>
                        <Text style={styles.selectedShopName}>{selectedShopProduct.shop.name}</Text>
                        <Text style={styles.selectedShopPrice}>{formatPrice(selectedShopProduct.price)}</Text>
                    </View>
                    <Button
                        title="Ajouter au panier"
                        onPress={handleAddToCart}
                        variant="gold"
                        size="lg"
                        style={styles.addToCartButton}
                        disabled={!selectedSize || !selectedColor}
                    />
                </View>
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
        height: IMAGE_HEIGHT,
        position: 'relative',
    },
    productImage: {
        width,
        height: IMAGE_HEIGHT,
    },
    imageIndicators: {
        position: 'absolute',
        bottom: Spacing[6],
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: Spacing[2],
    },
    imageDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
    },
    imageDotActive: {
        width: 24,
        backgroundColor: Colors.white,
    },
    backButton: {
        position: 'absolute',
        left: Spacing[4],
        width: 44,
        height: 44,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadows.md,
    },
    actionButtons: {
        position: 'absolute',
        right: Spacing[4],
        flexDirection: 'row',
        gap: Spacing[2],
    },
    actionButton: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadows.md,
    },
    contentContainer: {
        backgroundColor: Colors.background.primary,
        borderTopLeftRadius: BorderRadius['2xl'],
        borderTopRightRadius: BorderRadius['2xl'],
        marginTop: -Spacing[6],
        paddingHorizontal: Spacing[6],
        paddingTop: Spacing[6],
    },
    header: {
        marginBottom: Spacing[4],
    },
    brand: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
        letterSpacing: Typography.letterSpacing.wider,
        marginBottom: Spacing[1],
    },
    name: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
        lineHeight: Typography.fontSize['2xl'] * Typography.lineHeight.tight,
    },
    priceSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing[3],
        marginBottom: Spacing[4],
    },
    currentPrice: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
    },
    originalPrice: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.md,
        color: Colors.text.tertiary,
        textDecorationLine: 'line-through',
    },
    discountBadge: {
        backgroundColor: Colors.error.background,
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: BorderRadius.sm,
    },
    discountText: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.error.DEFAULT,
    },
    description: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        lineHeight: Typography.fontSize.base * Typography.lineHeight.relaxed,
        marginBottom: Spacing[6],
    },
    optionSection: {
        marginBottom: Spacing[5],
    },
    optionTitle: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[3],
    },
    optionRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing[2],
    },
    sizeButton: {
        minWidth: 48,
        height: 48,
        paddingHorizontal: Spacing[4],
        borderRadius: BorderRadius.lg,
        borderWidth: 1.5,
        borderColor: Colors.neutral[300],
        alignItems: 'center',
        justifyContent: 'center',
    },
    sizeButtonSelected: {
        borderColor: Colors.secondary.DEFAULT,
        backgroundColor: Colors.secondary.DEFAULT,
    },
    sizeText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    sizeTextSelected: {
        color: Colors.primary.DEFAULT,
    },
    colorButton: {
        paddingHorizontal: Spacing[4],
        height: 40,
        borderRadius: BorderRadius.lg,
        borderWidth: 1.5,
        borderColor: Colors.neutral[300],
        alignItems: 'center',
        justifyContent: 'center',
    },
    colorButtonSelected: {
        borderColor: Colors.secondary.DEFAULT,
        backgroundColor: Colors.accent.light,
    },
    colorText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.primary,
    },
    colorTextSelected: {
        color: Colors.primary.DEFAULT,
    },
    shopsSection: {
        marginTop: Spacing[4],
    },
    shopsTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[1],
    },
    shopsSubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginBottom: Spacing[4],
    },
    shopCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        padding: Spacing[4],
        marginBottom: Spacing[3],
        borderWidth: 2,
        borderColor: 'transparent',
        ...Shadows.sm,
    },
    shopCardSelected: {
        borderColor: Colors.secondary.DEFAULT,
    },
    bestPriceBadge: {
        position: 'absolute',
        top: -1,
        right: Spacing[4],
        backgroundColor: Colors.secondary.DEFAULT,
        paddingHorizontal: Spacing[3],
        paddingVertical: Spacing[1],
        borderBottomLeftRadius: BorderRadius.md,
        borderBottomRightRadius: BorderRadius.md,
    },
    bestPriceText: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.xs,
        color: Colors.primary.DEFAULT,
        letterSpacing: Typography.letterSpacing.wide,
    },
    shopInfo: {
        flex: 1,
        marginBottom: Spacing[2],
    },
    shopName: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[1],
    },
    shopMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    shopDistance: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginLeft: Spacing[1],
    },
    shopRating: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.primary,
        marginLeft: Spacing[1],
    },
    shopPriceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing[2],
    },
    shopPrice: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
    },
    shopOriginalPrice: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        textDecorationLine: 'line-through',
    },
    selectedIndicator: {
        position: 'absolute',
        bottom: Spacing[4],
        right: Spacing[4],
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing[6],
        paddingTop: Spacing[4],
        ...Shadows.xl,
    },
    bottomBarContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    selectedShopInfo: {
        flex: 1,
    },
    selectedShopName: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    selectedShopPrice: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
    },
    addToCartButton: {
        marginLeft: Spacing[4],
        flex: 0,
    },
});
