/**
 * VELORA - Cart Screen
 * Shopping cart view
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';
import { useCartStore } from '@/stores';

export default function CartScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { items, getSubtotal, getTotal, removeItem, updateQuantity, clearCart } = useCartStore();

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    if (items.length === 0) {
        return (
            <View style={[styles.container, { paddingTop: insets.top }]}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Mon Panier</Text>
                </View>
                <View style={styles.emptyContainer}>
                    <Ionicons name="cart-outline" size={80} color={Colors.text.tertiary} />
                    <Text style={styles.emptyTitle}>Votre panier est vide</Text>
                    <Text style={styles.emptySubtitle}>
                        Découvrez nos produits et ajoutez vos favoris
                    </Text>
                    <Button
                        title="Explorer"
                        onPress={() => router.push('/')}
                        variant="primary"
                        style={styles.emptyButton}
                    />
                </View>
            </View>
        );
    }

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Mon Panier</Text>
                <TouchableOpacity onPress={clearCart}>
                    <Text style={styles.clearButton}>Vider</Text>
                </TouchableOpacity>
            </View>

            {/* Cart Items */}
            <ScrollView style={styles.itemsList}>
                {items.map((item) => (
                    <View key={item.id} style={styles.cartItem}>
                        <Image
                            source={{ uri: item.productImage }}
                            style={styles.itemImage}
                            contentFit="cover"
                        />
                        <View style={styles.itemDetails}>
                            <Text style={styles.itemName} numberOfLines={2}>
                                {item.productName}
                            </Text>
                            <Text style={styles.itemShop}>{item.shopName}</Text>
                            <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>

                            {/* Quantity Controls */}
                            <View style={styles.quantityContainer}>
                                <TouchableOpacity
                                    style={styles.quantityButton}
                                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                    <Ionicons name="remove" size={18} color={Colors.primary.DEFAULT} />
                                </TouchableOpacity>
                                <Text style={styles.quantityText}>{item.quantity}</Text>
                                <TouchableOpacity
                                    style={styles.quantityButton}
                                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                    <Ionicons name="add" size={18} color={Colors.primary.DEFAULT} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => removeItem(item.id)}
                        >
                            <Ionicons name="trash-outline" size={20} color={Colors.error.DEFAULT} />
                        </TouchableOpacity>
                    </View>
                ))}
                <View style={{ height: 200 }} />
            </ScrollView>

            {/* Bottom Summary */}
            <View style={[styles.bottomSummary, { paddingBottom: insets.bottom + Spacing[4] }]}>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Total</Text>
                    <Text style={styles.summaryTotal}>{formatPrice(getTotal())}</Text>
                </View>
                <Button
                    title="Passer la commande"
                    onPress={() => router.push('/checkout')}
                    variant="primary"
                    fullWidth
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing[6],
        paddingVertical: Spacing[4],
    },
    headerTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
    },
    clearButton: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.error.DEFAULT,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: Spacing[8],
    },
    emptyTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.text.primary,
        marginTop: Spacing[4],
    },
    emptySubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        textAlign: 'center',
        marginTop: Spacing[2],
    },
    emptyButton: {
        marginTop: Spacing[6],
    },
    itemsList: {
        flex: 1,
        paddingHorizontal: Spacing[6],
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        padding: Spacing[3],
        marginBottom: Spacing[3],
        ...Shadows.sm,
    },
    itemImage: {
        width: 80,
        height: 80,
        borderRadius: BorderRadius.lg,
    },
    itemDetails: {
        flex: 1,
        marginLeft: Spacing[3],
    },
    itemName: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    itemShop: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    itemPrice: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.md,
        color: Colors.secondary.DEFAULT,
        marginTop: Spacing[1],
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing[2],
    },
    quantityButton: {
        width: 28,
        height: 28,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.background.secondary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityText: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
        marginHorizontal: Spacing[3],
    },
    removeButton: {
        padding: Spacing[2],
    },
    bottomSummary: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing[6],
        paddingTop: Spacing[4],
        ...Shadows.lg,
        borderTopLeftRadius: BorderRadius['2xl'],
        borderTopRightRadius: BorderRadius['2xl'],
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing[4],
    },
    summaryLabel: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
    },
    summaryTotal: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
    },
});
