/**
 * VELORA - Cart Screen
 * Shopping cart with items from selected shop
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInRight, Layout } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';
import { useCartStore } from '@/stores';
import type { CartItem } from '@/types';

export default function CartScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { items, shop, subtotal, deliveryFee, total, itemCount, updateQuantity, removeItem, clearCart } = useCartStore();

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price) + ' DA';
    };

    const handleCheckout = () => {
        if (items.length === 0) return;
        router.push('/checkout');
    };

    const handleRemoveItem = (item: CartItem) => {
        Alert.alert(
            'Supprimer',
            `Voulez-vous supprimer "${item.shopProduct.product?.name}" du panier ?`,
            [
                { text: 'Annuler', style: 'cancel' },
                { text: 'Supprimer', style: 'destructive', onPress: () => removeItem(item.shopProductId) },
            ]
        );
    };

    const renderCartItem = (item: CartItem, index: number) => {
        const product = item.shopProduct.product;
        const image = product?.images?.[0];

        return (
            <Animated.View
                key={item.shopProductId}
                entering={FadeInRight.delay(index * 100)}
                layout={Layout.springify()}
                style={styles.cartItem}
            >
                <Image
                    source={{ uri: image?.url }}
                    style={styles.itemImage}
                    contentFit="cover"
                />

                <View style={styles.itemContent}>
                    <View style={styles.itemHeader}>
                        <View style={styles.itemInfo}>
                            {product?.brand && (
                                <Text style={styles.itemBrand}>{product.brand}</Text>
                            )}
                            <Text style={styles.itemName} numberOfLines={2}>
                                {product?.name}
                            </Text>
                        </View>
                        <TouchableOpacity
                            onPress={() => handleRemoveItem(item)}
                            style={styles.removeButton}
                        >
                            <Ionicons name="trash-outline" size={18} color={Colors.error.DEFAULT} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.itemFooter}>
                        <Text style={styles.itemPrice}>{formatPrice(item.shopProduct.price)}</Text>

                        <View style={styles.quantityContainer}>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={() => updateQuantity(item.shopProductId, item.quantity - 1)}
                            >
                                <Ionicons name="remove" size={18} color={Colors.primary.DEFAULT} />
                            </TouchableOpacity>
                            <Text style={styles.quantityText}>{item.quantity}</Text>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={() => updateQuantity(item.shopProductId, item.quantity + 1)}
                            >
                                <Ionicons name="add" size={18} color={Colors.primary.DEFAULT} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Animated.View>
        );
    };

    if (items.length === 0) {
        return (
            <View style={[styles.container, styles.emptyContainer, { paddingTop: insets.top }]}>
                <Animated.View entering={FadeIn} style={styles.emptyContent}>
                    <View style={styles.emptyIconContainer}>
                        <Ionicons name="bag-outline" size={64} color={Colors.neutral[300]} />
                    </View>
                    <Text style={styles.emptyTitle}>Votre panier est vide</Text>
                    <Text style={styles.emptySubtitle}>
                        Découvrez nos produits et ajoutez vos favoris
                    </Text>
                    <Button
                        title="Explorer"
                        onPress={() => router.push('/(tabs)')}
                        variant="gold"
                        size="lg"
                        style={styles.emptyButton}
                    />
                </Animated.View>
            </View>
        );
    }

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Panier</Text>
                <TouchableOpacity onPress={clearCart}>
                    <Text style={styles.clearText}>Vider</Text>
                </TouchableOpacity>
            </View>

            {/* Shop Info */}
            {shop && (
                <Animated.View entering={FadeIn} style={styles.shopBanner}>
                    <Ionicons name="storefront-outline" size={20} color={Colors.secondary.DEFAULT} />
                    <Text style={styles.shopName}>{shop.name}</Text>
                    <Ionicons name="chevron-forward" size={16} color={Colors.text.secondary} />
                </Animated.View>
            )}

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Cart Items */}
                {items.map((item, index) => renderCartItem(item, index))}

                {/* Order Summary */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryTitle}>Récapitulatif</Text>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Sous-total ({itemCount} articles)</Text>
                        <Text style={styles.summaryValue}>{formatPrice(subtotal)}</Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Livraison</Text>
                        <Text style={styles.summaryValue}>{formatPrice(deliveryFee)}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.summaryRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>{formatPrice(total)}</Text>
                    </View>
                </View>

                {/* Payment Info */}
                <View style={styles.paymentInfo}>
                    <Ionicons name="shield-checkmark-outline" size={20} color={Colors.success.DEFAULT} />
                    <Text style={styles.paymentInfoText}>
                        Paiement sécurisé par carte, Apple Pay ou à la livraison
                    </Text>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Bottom Action */}
            <View style={[styles.bottomBar, { paddingBottom: insets.bottom || Spacing[4] }]}>
                <View style={styles.bottomContent}>
                    <View style={styles.totalContainer}>
                        <Text style={styles.bottomLabel}>Total</Text>
                        <Text style={styles.bottomTotal}>{formatPrice(total)}</Text>
                    </View>
                    <Button
                        title="Commander"
                        onPress={handleCheckout}
                        variant="gold"
                        size="lg"
                        style={styles.checkoutButton}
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
    emptyContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing[6],
        paddingVertical: Spacing[4],
    },
    title: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['3xl'],
        color: Colors.primary.DEFAULT,
    },
    clearText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.sm,
        color: Colors.error.DEFAULT,
    },
    shopBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: Spacing[6],
        marginBottom: Spacing[4],
        padding: Spacing[3],
        backgroundColor: Colors.accent.light,
        borderRadius: BorderRadius.lg,
        gap: Spacing[2],
    },
    shopName: {
        flex: 1,
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.primary.DEFAULT,
    },
    scrollContent: {
        paddingHorizontal: Spacing[6],
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing[3],
        overflow: 'hidden',
        ...Shadows.sm,
    },
    itemImage: {
        width: 100,
        height: 120,
    },
    itemContent: {
        flex: 1,
        padding: Spacing[3],
        justifyContent: 'space-between',
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    itemInfo: {
        flex: 1,
        marginRight: Spacing[2],
    },
    itemBrand: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.secondary.DEFAULT,
        letterSpacing: Typography.letterSpacing.wide,
        marginBottom: Spacing[1],
    },
    itemName: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
        lineHeight: Typography.fontSize.base * Typography.lineHeight.tight,
    },
    removeButton: {
        padding: Spacing[1],
    },
    itemFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Spacing[2],
    },
    itemPrice: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background.tertiary,
        borderRadius: BorderRadius.lg,
        padding: Spacing[1],
    },
    quantityButton: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityText: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
        minWidth: 24,
        textAlign: 'center',
    },
    summaryCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        padding: Spacing[5],
        marginTop: Spacing[4],
        ...Shadows.sm,
    },
    summaryTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[4],
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Spacing[2],
    },
    summaryLabel: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
    },
    summaryValue: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.neutral[200],
        marginVertical: Spacing[3],
    },
    totalLabel: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
    },
    totalValue: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
    },
    paymentInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing[4],
        padding: Spacing[4],
        backgroundColor: Colors.success.background,
        borderRadius: BorderRadius.lg,
        gap: Spacing[3],
    },
    paymentInfoText: {
        flex: 1,
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.success.DEFAULT,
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
    bottomContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    totalContainer: {},
    bottomLabel: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    bottomTotal: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
    },
    checkoutButton: {
        flex: 0,
    },
    emptyContent: {
        alignItems: 'center',
        paddingHorizontal: Spacing[8],
    },
    emptyIconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: Colors.background.tertiary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing[6],
    },
    emptyTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[2],
        textAlign: 'center',
    },
    emptySubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        textAlign: 'center',
        marginBottom: Spacing[6],
    },
    emptyButton: {},
});
