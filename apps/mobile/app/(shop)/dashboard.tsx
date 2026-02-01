/**
 * VELORA - Shop Owner Dashboard
 * Main dashboard for shop owners to manage their store
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, FadeInRight } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { useAuthStore } from '@/stores';

const { width } = Dimensions.get('window');

interface StatCardProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    value: string;
    subtitle: string;
    trend?: { value: number; isPositive: boolean };
    color: string;
    delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, subtitle, trend, color, delay }) => (
    <Animated.View entering={FadeInDown.delay(delay)} style={styles.statCard}>
        <View style={[styles.statIconContainer, { backgroundColor: color + '20' }]}>
            <Ionicons name={icon} size={24} color={color} />
        </View>
        <Text style={styles.statTitle}>{title}</Text>
        <Text style={styles.statValue}>{value}</Text>
        <View style={styles.statFooter}>
            <Text style={styles.statSubtitle}>{subtitle}</Text>
            {trend && (
                <View style={[styles.trendBadge, { backgroundColor: trend.isPositive ? Colors.success.background : Colors.error.background }]}>
                    <Ionicons
                        name={trend.isPositive ? 'arrow-up' : 'arrow-down'}
                        size={12}
                        color={trend.isPositive ? Colors.success.DEFAULT : Colors.error.DEFAULT}
                    />
                    <Text style={[styles.trendText, { color: trend.isPositive ? Colors.success.DEFAULT : Colors.error.DEFAULT }]}>
                        {trend.value}%
                    </Text>
                </View>
            )}
        </View>
    </Animated.View>
);

interface MenuItemProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle: string;
    onPress: () => void;
    badge?: number;
    delay: number;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, title, subtitle, onPress, badge, delay }) => (
    <Animated.View entering={FadeInRight.delay(delay)}>
        <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.menuIconContainer}>
                <Ionicons name={icon} size={24} color={Colors.primary.DEFAULT} />
            </View>
            <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{title}</Text>
                <Text style={styles.menuSubtitle}>{subtitle}</Text>
            </View>
            {badge !== undefined && badge > 0 && (
                <View style={styles.menuBadge}>
                    <Text style={styles.menuBadgeText}>{badge}</Text>
                </View>
            )}
            <Ionicons name="chevron-forward" size={20} color={Colors.neutral[400]} />
        </TouchableOpacity>
    </Animated.View>
);

export default function ShopDashboardScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const user = useAuthStore((state) => state.user);

    const stats = [
        {
            icon: 'cart-outline' as const,
            title: 'Ventes',
            value: '127',
            subtitle: 'Ce mois',
            trend: { value: 12, isPositive: true },
            color: Colors.success.DEFAULT,
        },
        {
            icon: 'cash-outline' as const,
            title: 'Revenus',
            value: '856K DA',
            subtitle: 'Ce mois',
            trend: { value: 8, isPositive: true },
            color: Colors.secondary.DEFAULT,
        },
        {
            icon: 'bag-outline' as const,
            title: 'Produits',
            value: '48',
            subtitle: 'Actifs',
            color: Colors.primary.DEFAULT,
        },
        {
            icon: 'star-outline' as const,
            title: 'Note',
            value: '4.8',
            subtitle: '156 avis',
            color: '#F59E0B',
        },
    ];

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Welcome Header */}
                <Animated.View entering={FadeIn.delay(100)}>
                    <LinearGradient
                        colors={[Colors.primary.DEFAULT, Colors.primary.light]}
                        style={[styles.welcomeCard, { paddingTop: insets.top + Spacing[4] }]}
                    >
                        <View style={styles.welcomeContent}>
                            <View>
                                <Text style={styles.welcomeText}>Bonjour,</Text>
                                <Text style={styles.welcomeName}>{user?.fullName || 'Propriétaire'}</Text>
                            </View>
                            <View style={styles.shopBadge}>
                                <Ionicons name="storefront" size={18} color={Colors.primary.DEFAULT} />
                            </View>
                        </View>
                        <Text style={styles.shopName}>Boutique Élégance</Text>
                    </LinearGradient>
                </Animated.View>

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <StatCard key={stat.title} {...stat} delay={200 + index * 100} />
                    ))}
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Actions rapides</Text>

                    <View style={styles.quickActions}>
                        <TouchableOpacity style={styles.quickAction}>
                            <View style={[styles.quickActionIcon, { backgroundColor: Colors.secondary.DEFAULT + '20' }]}>
                                <Ionicons name="add-circle" size={28} color={Colors.secondary.DEFAULT} />
                            </View>
                            <Text style={styles.quickActionText}>Ajouter produit</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.quickAction}>
                            <View style={[styles.quickActionIcon, { backgroundColor: Colors.success.DEFAULT + '20' }]}>
                                <Ionicons name="pricetag" size={28} color={Colors.success.DEFAULT} />
                            </View>
                            <Text style={styles.quickActionText}>Modifier prix</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.quickAction}>
                            <View style={[styles.quickActionIcon, { backgroundColor: Colors.primary.DEFAULT + '20' }]}>
                                <Ionicons name="scan" size={28} color={Colors.primary.DEFAULT} />
                            </View>
                            <Text style={styles.quickActionText}>Scanner stock</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Menu */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Gestion</Text>

                    <View style={styles.menuCard}>
                        <MenuItem
                            icon="cube-outline"
                            title="Mes produits"
                            subtitle="Gérer votre catalogue"
                            onPress={() => router.push('/(shop)/products')}
                            badge={3}
                            delay={500}
                        />
                        <MenuItem
                            icon="receipt-outline"
                            title="Commandes"
                            subtitle="Voir les nouvelles commandes"
                            onPress={() => router.push('/(shop)/orders')}
                            badge={5}
                            delay={600}
                        />
                        <MenuItem
                            icon="stats-chart-outline"
                            title="Statistiques"
                            subtitle="Analyser vos performances"
                            onPress={() => router.push('/(shop)/analytics')}
                            delay={700}
                        />
                        <MenuItem
                            icon="settings-outline"
                            title="Paramètres boutique"
                            subtitle="Horaires, contact, infos"
                            onPress={() => { }}
                            delay={800}
                        />
                    </View>
                </View>

                {/* Recent Orders */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Commandes récentes</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAllText}>Voir tout</Text>
                        </TouchableOpacity>
                    </View>

                    <Animated.View entering={FadeInDown.delay(900)} style={styles.ordersCard}>
                        {[
                            { id: 'VL-2345', customer: 'Amira B.', items: 2, total: '15,200 DA', status: 'new' },
                            { id: 'VL-2344', customer: 'Sarah M.', items: 1, total: '8,900 DA', status: 'processing' },
                            { id: 'VL-2343', customer: 'Leila H.', items: 3, total: '23,400 DA', status: 'shipped' },
                        ].map((order, index) => (
                            <TouchableOpacity key={order.id} style={styles.orderItem}>
                                <View style={styles.orderInfo}>
                                    <Text style={styles.orderId}>#{order.id}</Text>
                                    <Text style={styles.orderCustomer}>{order.customer} • {order.items} article(s)</Text>
                                </View>
                                <View style={styles.orderRight}>
                                    <Text style={styles.orderTotal}>{order.total}</Text>
                                    <View style={[
                                        styles.orderStatus,
                                        order.status === 'new' && styles.orderStatusNew,
                                        order.status === 'processing' && styles.orderStatusProcessing,
                                        order.status === 'shipped' && styles.orderStatusShipped,
                                    ]}>
                                        <Text style={[
                                            styles.orderStatusText,
                                            order.status === 'new' && { color: Colors.secondary.DEFAULT },
                                            order.status === 'processing' && { color: Colors.primary.DEFAULT },
                                            order.status === 'shipped' && { color: Colors.success.DEFAULT },
                                        ]}>
                                            {order.status === 'new' ? 'Nouvelle' : order.status === 'processing' ? 'En cours' : 'Expédiée'}
                                        </Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </Animated.View>
                </View>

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
    welcomeCard: {
        paddingHorizontal: Spacing[6],
        paddingBottom: Spacing[6],
        borderBottomLeftRadius: BorderRadius['2xl'],
        borderBottomRightRadius: BorderRadius['2xl'],
    },
    welcomeContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    welcomeText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.accent.light,
    },
    welcomeName: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.white,
        marginTop: Spacing[1],
    },
    shopBadge: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.secondary.DEFAULT,
        alignItems: 'center',
        justifyContent: 'center',
    },
    shopName: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.base,
        color: Colors.secondary.DEFAULT,
        marginTop: Spacing[3],
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing[4],
        marginTop: -Spacing[8],
        gap: Spacing[3],
    },
    statCard: {
        width: (width - Spacing[4] * 2 - Spacing[3]) / 2,
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        padding: Spacing[4],
        ...Shadows.sm,
    },
    statIconContainer: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing[3],
    },
    statTitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    statValue: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
        marginTop: Spacing[1],
    },
    statFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Spacing[2],
    },
    statSubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.text.tertiary,
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: BorderRadius.sm,
        gap: 2,
    },
    trendText: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.xs,
    },
    section: {
        paddingHorizontal: Spacing[6],
        marginTop: Spacing[6],
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[4],
    },
    seeAllText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
        marginBottom: Spacing[4],
    },
    quickActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    quickAction: {
        alignItems: 'center',
        flex: 1,
    },
    quickActionIcon: {
        width: 56,
        height: 56,
        borderRadius: BorderRadius.xl,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing[2],
    },
    quickActionText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.xs,
        color: Colors.text.primary,
        textAlign: 'center',
    },
    menuCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.sm,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing[4],
        borderBottomWidth: 1,
        borderBottomColor: Colors.neutral[100],
    },
    menuIconContainer: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.lg,
        backgroundColor: Colors.accent.light,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuContent: {
        flex: 1,
        marginLeft: Spacing[3],
    },
    menuTitle: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
    },
    menuSubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    menuBadge: {
        minWidth: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.error.DEFAULT,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: Spacing[2],
        paddingHorizontal: Spacing[2],
    },
    menuBadgeText: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.xs,
        color: Colors.white,
    },
    ordersCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.sm,
    },
    orderItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing[4],
        borderBottomWidth: 1,
        borderBottomColor: Colors.neutral[100],
    },
    orderInfo: {},
    orderId: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
    },
    orderCustomer: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    orderRight: {
        alignItems: 'flex-end',
    },
    orderTotal: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
    },
    orderStatus: {
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: BorderRadius.sm,
        marginTop: Spacing[1],
    },
    orderStatusNew: {
        backgroundColor: Colors.secondary.DEFAULT + '20',
    },
    orderStatusProcessing: {
        backgroundColor: Colors.primary.DEFAULT + '20',
    },
    orderStatusShipped: {
        backgroundColor: Colors.success.DEFAULT + '20',
    },
    orderStatusText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.xs,
    },
});
