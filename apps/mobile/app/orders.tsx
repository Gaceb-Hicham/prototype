/**
 * VELORA - Orders Screen
 * Order history and tracking
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { useOrdersStore, type Order, type OrderStatus } from '@/stores';

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; icon: string }> = {
    pending: { label: 'En attente', color: '#FFC107', icon: 'time-outline' },
    confirmed: { label: 'Confirmée', color: '#2196F3', icon: 'checkmark-circle-outline' },
    preparing: { label: 'En préparation', color: '#9C27B0', icon: 'cube-outline' },
    shipped: { label: 'Expédiée', color: '#00BCD4', icon: 'airplane-outline' },
    delivered: { label: 'Livrée', color: '#4CAF50', icon: 'checkmark-done-outline' },
    cancelled: { label: 'Annulée', color: '#F44336', icon: 'close-circle-outline' },
};

type FilterType = 'all' | 'active' | 'delivered' | 'cancelled';

// Mock orders for demo
const DEMO_ORDERS: Order[] = [
    {
        id: 'order-1',
        orderNumber: 'VEL-260204-1234',
        shopId: 'shop-1',
        shopName: 'Boutique Élégance',
        items: [
            {
                id: 'item-1',
                productId: 'prod-1',
                productName: 'The Aurelia Blouse',
                productImage: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400',
                quantity: 1,
                unitPrice: 45000,
                totalPrice: 45000,
                selectedSize: 'M',
            },
        ],
        status: 'shipped',
        paymentMethod: 'cash_on_delivery',
        paymentStatus: 'pending',
        subtotal: 45000,
        deliveryFee: 500,
        total: 45500,
        addressId: 'addr-1',
        deliveryAddress: 'Rue Didouche Mourad, Alger Centre',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
        estimatedDelivery: new Date(Date.now() + 86400000 * 2).toISOString(),
        trackingNumber: 'YAL-123456789',
    },
    {
        id: 'order-2',
        orderNumber: 'VEL-260203-5678',
        shopId: 'shop-2',
        shopName: 'Mode Prestige',
        items: [
            {
                id: 'item-2',
                productId: 'prod-2',
                productName: 'The Céleste',
                productImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
                quantity: 1,
                unitPrice: 65000,
                totalPrice: 65000,
            },
            {
                id: 'item-3',
                productId: 'prod-3',
                productName: 'The Seraphina Tote',
                productImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
                quantity: 1,
                unitPrice: 120000,
                totalPrice: 120000,
            },
        ],
        status: 'delivered',
        paymentMethod: 'baridimob',
        paymentStatus: 'paid',
        subtotal: 185000,
        deliveryFee: 0,
        total: 185000,
        addressId: 'addr-1',
        deliveryAddress: 'Rue Didouche Mourad, Alger Centre',
        createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
];

export default function OrdersScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { orders: storeOrders } = useOrdersStore();
    const [filter, setFilter] = useState<FilterType>('all');
    const [refreshing, setRefreshing] = useState(false);

    // Combine store orders with demo orders for display
    const allOrders = [...storeOrders, ...DEMO_ORDERS];

    const filteredOrders = allOrders.filter(order => {
        switch (filter) {
            case 'active':
                return ['pending', 'confirmed', 'preparing', 'shipped'].includes(order.status);
            case 'delivered':
                return order.status === 'delivered';
            case 'cancelled':
                return order.status === 'cancelled';
            default:
                return true;
        }
    });

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const formatDate = (dateString: string): string => {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const onRefresh = async () => {
        setRefreshing(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRefreshing(false);
    };

    const renderStatusBadge = (status: OrderStatus) => {
        const config = STATUS_CONFIG[status];
        return (
            <View style={[styles.statusBadge, { backgroundColor: config.color + '20' }]}>
                <Ionicons name={config.icon as any} size={14} color={config.color} />
                <Text style={[styles.statusText, { color: config.color }]}>{config.label}</Text>
            </View>
        );
    };

    const renderOrderCard = (order: Order, index: number) => (
        <Animated.View
            key={order.id}
            entering={FadeInDown.delay(index * 50)}
        >
            <TouchableOpacity
                style={styles.orderCard}
                onPress={() => {
                    // Could navigate to order detail screen
                }}
            >
                {/* Order Header */}
                <View style={styles.orderHeader}>
                    <View>
                        <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                        <Text style={styles.orderDate}>{formatDate(order.createdAt)}</Text>
                    </View>
                    {renderStatusBadge(order.status)}
                </View>

                {/* Order Items Preview */}
                <View style={styles.itemsPreview}>
                    {order.items.slice(0, 3).map((item, i) => (
                        <View key={item.id} style={styles.itemPreview}>
                            <Image
                                source={{ uri: item.productImage }}
                                style={styles.itemImage}
                                contentFit="cover"
                            />
                            {i === 0 && (
                                <View style={styles.itemInfo}>
                                    <Text style={styles.itemName} numberOfLines={1}>
                                        {item.productName}
                                    </Text>
                                    {order.items.length > 1 && (
                                        <Text style={styles.moreItems}>
                                            +{order.items.length - 1} autre(s)
                                        </Text>
                                    )}
                                </View>
                            )}
                        </View>
                    ))}
                </View>

                {/* Order Footer */}
                <View style={styles.orderFooter}>
                    <View>
                        <Text style={styles.shopName}>{order.shopName}</Text>
                        <Text style={styles.totalAmount}>{formatPrice(order.total)}</Text>
                    </View>
                    {order.status === 'shipped' && order.estimatedDelivery && (
                        <View style={styles.deliveryInfo}>
                            <Ionicons name="time" size={14} color={Colors.text.secondary} />
                            <Text style={styles.deliveryText}>
                                Livraison: {formatDate(order.estimatedDelivery)}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Tracking */}
                {order.trackingNumber && order.status === 'shipped' && (
                    <View style={styles.trackingSection}>
                        <Ionicons name="navigate" size={16} color={Colors.secondary.DEFAULT} />
                        <Text style={styles.trackingText}>Suivi: {order.trackingNumber}</Text>
                        <Ionicons name="chevron-forward" size={16} color={Colors.text.tertiary} />
                    </View>
                )}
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
                <Text style={styles.headerTitle}>Mes Commandes</Text>
                <View style={{ width: 40 }} />
            </Animated.View>

            {/* Filter Tabs */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterContainer}
            >
                {(['all', 'active', 'delivered', 'cancelled'] as FilterType[]).map(f => (
                    <TouchableOpacity
                        key={f}
                        style={[styles.filterTab, filter === f && styles.filterTabActive]}
                        onPress={() => setFilter(f)}
                    >
                        <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
                            {f === 'all' ? 'Toutes' :
                                f === 'active' ? 'En cours' :
                                    f === 'delivered' ? 'Livrées' : 'Annulées'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[Colors.secondary.DEFAULT]}
                        tintColor={Colors.secondary.DEFAULT}
                    />
                }
            >
                {filteredOrders.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="bag-outline" size={80} color={Colors.text.tertiary} />
                        <Text style={styles.emptyTitle}>Aucune commande</Text>
                        <Text style={styles.emptySubtext}>
                            {filter === 'all'
                                ? 'Vous n\'avez pas encore passé de commande'
                                : 'Aucune commande dans cette catégorie'}
                        </Text>
                    </View>
                ) : (
                    <>
                        {filteredOrders.map((order, index) => renderOrderCard(order, index))}
                    </>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>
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
    filterContainer: {
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.md,
        gap: Spacing.sm,
    },
    filterTab: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.background.tertiary,
        marginRight: Spacing.sm,
    },
    filterTabActive: {
        backgroundColor: Colors.primary.DEFAULT,
    },
    filterText: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        fontWeight: '500',
    },
    filterTextActive: {
        color: Colors.white,
        fontWeight: '600',
    },
    scrollContent: {
        paddingHorizontal: Spacing.md,
    },
    orderCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.md,
        padding: Spacing.md,
        ...Shadows.card,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.md,
    },
    orderNumber: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
    },
    orderDate: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        marginTop: 2,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.sm,
        paddingVertical: 4,
        borderRadius: BorderRadius.full,
        gap: 4,
    },
    statusText: {
        fontSize: Typography.fontSize.xs,
        fontWeight: '600',
    },
    itemsPreview: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    itemPreview: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemImage: {
        width: 56,
        height: 56,
        borderRadius: BorderRadius.md,
        marginRight: -8,
        borderWidth: 2,
        borderColor: Colors.white,
    },
    itemInfo: {
        marginLeft: Spacing.md,
    },
    itemName: {
        fontSize: Typography.fontSize.base,
        fontWeight: '500',
        color: Colors.text.primary,
        maxWidth: 180,
    },
    moreItems: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: 2,
    },
    orderFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingTop: Spacing.sm,
        borderTopWidth: 1,
        borderTopColor: Colors.border.light,
    },
    shopName: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    totalAmount: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.text.primary,
        marginTop: 2,
    },
    deliveryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    deliveryText: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    trackingSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.md,
        paddingTop: Spacing.sm,
        borderTopWidth: 1,
        borderTopColor: Colors.border.light,
        gap: Spacing.sm,
    },
    trackingText: {
        flex: 1,
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
        fontWeight: '500',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.xxl * 2,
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
        paddingHorizontal: Spacing.lg,
    },
});
