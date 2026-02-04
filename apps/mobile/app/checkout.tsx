/**
 * VELORA - Checkout Screen
 * Placeholder checkout flow with address and payment selection
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';
import { useCartStore, useAuthStore } from '@/stores';

export default function CheckoutScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { items, getTotal, clearCart } = useCartStore();
    const { isAuthenticated, user } = useAuthStore();
    const [selectedPayment, setSelectedPayment] = useState('cash');

    const formatPrice = (price: number): string => {
        return new Intl.NumberFormat('fr-DZ', {
            style: 'currency',
            currency: 'DZD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const handlePlaceOrder = () => {
        if (!isAuthenticated) {
            Alert.alert(
                'Connexion requise',
                'Veuillez vous connecter pour passer une commande.',
                [
                    { text: 'Annuler', style: 'cancel' },
                    { text: 'Se connecter', onPress: () => router.push('/(auth)/login') },
                ]
            );
            return;
        }

        // Simulate order placement
        Alert.alert(
            'Commande confirmée! 🎉',
            `Merci ${user?.firstName || 'cher client'}!\n\nVotre commande de ${formatPrice(getTotal() + 500)} a été enregistrée.\n\nVous recevrez une confirmation par email et SMS.`,
            [
                {
                    text: 'OK',
                    onPress: () => {
                        clearCart();
                        router.replace('/(tabs)');
                    },
                },
            ]
        );
    };

    if (items.length === 0) {
        return (
            <View style={[styles.container, styles.emptyContainer, { paddingTop: insets.top }]}>
                <Ionicons name="cart-outline" size={80} color={Colors.text.tertiary} />
                <Text style={styles.emptyTitle}>Panier vide</Text>
                <Text style={styles.emptyText}>Ajoutez des articles pour passer commande</Text>
                <Button
                    title="Continuer vos achats"
                    onPress={() => router.replace('/(tabs)')}
                    variant="primary"
                    style={{ marginTop: Spacing[6] }}
                />
            </View>
        );
    }

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color={Colors.primary.DEFAULT} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Passer commande</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Delivery Address Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Adresse de livraison</Text>
                    <TouchableOpacity style={styles.addressCard}>
                        <Ionicons name="location" size={24} color={Colors.secondary.DEFAULT} />
                        <View style={styles.addressInfo}>
                            <Text style={styles.addressLabel}>Domicile</Text>
                            <Text style={styles.addressText}>
                                {user?.firstName || 'Utilisateur'} {user?.lastName || ''}{'\n'}
                                123 Rue des Oliviers{'\n'}
                                Alger, 16000
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={Colors.text.tertiary} />
                    </TouchableOpacity>
                </View>

                {/* Order Summary Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Résumé de la commande</Text>
                    {items.map((item) => (
                        <View key={item.id} style={styles.orderItem}>
                            <View style={styles.orderItemInfo}>
                                <Text style={styles.orderItemName} numberOfLines={1}>
                                    {item.productName || 'Produit'}
                                </Text>
                                <Text style={styles.orderItemQty}>x{item.quantity}</Text>
                            </View>
                            <Text style={styles.orderItemPrice}>
                                {formatPrice(item.price * item.quantity)}
                            </Text>
                        </View>
                    ))}
                    <View style={styles.divider} />
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Sous-total</Text>
                        <Text style={styles.summaryValue}>{formatPrice(getTotal())}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Frais de livraison</Text>
                        <Text style={styles.summaryValue}>{formatPrice(500)}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.summaryRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>{formatPrice(getTotal() + 500)}</Text>
                    </View>
                </View>

                {/* Payment Method Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Moyen de paiement</Text>

                    <TouchableOpacity
                        style={[styles.paymentOption, selectedPayment === 'cash' && styles.paymentOptionSelected]}
                        onPress={() => setSelectedPayment('cash')}
                    >
                        <Ionicons name="cash-outline" size={24} color={selectedPayment === 'cash' ? Colors.secondary.DEFAULT : Colors.text.secondary} />
                        <Text style={[styles.paymentText, selectedPayment === 'cash' && styles.paymentTextSelected]}>
                            Paiement à la livraison
                        </Text>
                        {selectedPayment === 'cash' && (
                            <Ionicons name="checkmark-circle" size={24} color={Colors.secondary.DEFAULT} />
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.paymentOption, selectedPayment === 'card' && styles.paymentOptionSelected]}
                        onPress={() => setSelectedPayment('card')}
                    >
                        <Ionicons name="card-outline" size={24} color={selectedPayment === 'card' ? Colors.secondary.DEFAULT : Colors.text.secondary} />
                        <Text style={[styles.paymentText, selectedPayment === 'card' && styles.paymentTextSelected]}>
                            Carte bancaire
                        </Text>
                        <Text style={styles.comingSoon}>Bientôt</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Bottom Action */}
            <View style={[styles.bottomAction, { paddingBottom: insets.bottom + Spacing[4] }]}>
                <View style={styles.totalContainer}>
                    <Text style={styles.totalLabelBottom}>Total</Text>
                    <Text style={styles.totalValueBottom}>{formatPrice(getTotal() + 500)}</Text>
                </View>
                <Button
                    title="Confirmer la commande"
                    onPress={handlePlaceOrder}
                    variant="primary"
                    style={styles.confirmButton}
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
    emptyContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing[6],
    },
    emptyTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
        marginTop: Spacing[4],
    },
    emptyText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        marginTop: Spacing[2],
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing[4],
        paddingVertical: Spacing[3],
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadows.sm,
    },
    headerTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
    },
    section: {
        backgroundColor: Colors.white,
        marginHorizontal: Spacing[4],
        marginTop: Spacing[4],
        borderRadius: BorderRadius['2xl'],
        padding: Spacing[4],
        ...Shadows.sm,
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[4],
    },
    addressCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing[3],
        backgroundColor: Colors.background.secondary,
        borderRadius: BorderRadius.xl,
    },
    addressInfo: {
        flex: 1,
        marginLeft: Spacing[3],
    },
    addressLabel: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.primary.DEFAULT,
    },
    addressText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
        lineHeight: 20,
    },
    orderItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: Spacing[2],
    },
    orderItemInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    orderItemName: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.primary,
        flex: 1,
    },
    orderItemQty: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginLeft: Spacing[2],
    },
    orderItemPrice: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.primary.DEFAULT,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border.light,
        marginVertical: Spacing[3],
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: Spacing[1],
    },
    summaryLabel: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    summaryValue: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.primary,
    },
    totalLabel: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
    },
    totalValue: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.secondary.DEFAULT,
    },
    paymentOption: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing[4],
        backgroundColor: Colors.background.secondary,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing[2],
        borderWidth: 2,
        borderColor: 'transparent',
    },
    paymentOptionSelected: {
        borderColor: Colors.secondary.DEFAULT,
        backgroundColor: Colors.secondary.light,
    },
    paymentText: {
        flex: 1,
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        marginLeft: Spacing[3],
    },
    paymentTextSelected: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        color: Colors.primary.DEFAULT,
    },
    comingSoon: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.xs,
        color: Colors.text.tertiary,
        backgroundColor: Colors.background.tertiary,
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: BorderRadius.sm,
    },
    bottomAction: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingHorizontal: Spacing[4],
        paddingTop: Spacing[4],
        borderTopWidth: 1,
        borderTopColor: Colors.border.light,
        ...Shadows.lg,
    },
    totalContainer: {
        flex: 1,
    },
    totalLabelBottom: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    totalValueBottom: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
    },
    confirmButton: {
        flex: 1.5,
    },
});
