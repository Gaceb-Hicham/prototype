/**
 * VELORA - Payments Screen
 * Manage payment methods (Algerian-focused)
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Alert,
    Modal,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button } from '@/components';

// Payment method types for Algeria
type PaymentMethodType = 'cash' | 'ccp' | 'baridimob' | 'card' | 'edahabia';

interface PaymentMethod {
    id: string;
    type: PaymentMethodType;
    label: string;
    details?: string;
    isDefault: boolean;
    icon: string;
    color: string;
}

interface PaymentFormData {
    type: PaymentMethodType;
    accountNumber?: string;
    cardNumber?: string;
    expiryDate?: string;
    holderName?: string;
}

const PAYMENT_TYPES: { type: PaymentMethodType; label: string; icon: string; color: string; description: string }[] = [
    {
        type: 'cash',
        label: 'Paiement à la livraison',
        icon: 'cash-outline',
        color: '#2E7D32',
        description: 'Payez en espèces à la réception de votre commande'
    },
    {
        type: 'ccp',
        label: 'CCP / Compte postal',
        icon: 'business-outline',
        color: '#FFC107',
        description: 'Virement via compte postal algérien'
    },
    {
        type: 'baridimob',
        label: 'BaridiMob',
        icon: 'phone-portrait-outline',
        color: '#4CAF50',
        description: 'Paiement mobile via l\'application BaridiMob'
    },
    {
        type: 'edahabia',
        label: 'Carte Edahabia',
        icon: 'card-outline',
        color: '#FF9800',
        description: 'Carte prépayée d\'Algérie Poste'
    },
    {
        type: 'card',
        label: 'Carte bancaire',
        icon: 'card',
        color: '#1976D2',
        description: 'Visa, Mastercard (CIB compatible)'
    },
];

export default function PaymentsScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
        {
            id: 'cash-1',
            type: 'cash',
            label: 'Paiement à la livraison',
            details: 'Payez en espèces',
            isDefault: true,
            icon: 'cash-outline',
            color: '#2E7D32',
        }
    ]);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedType, setSelectedType] = useState<PaymentMethodType | null>(null);
    const [formData, setFormData] = useState<PaymentFormData>({ type: 'ccp' });

    const addPaymentMethod = (type: PaymentMethodType) => {
        const typeInfo = PAYMENT_TYPES.find(t => t.type === type);
        if (!typeInfo) return;

        // Check if already exists (except for cards)
        if (type !== 'card' && paymentMethods.some(m => m.type === type)) {
            Alert.alert('Déjà configuré', 'Ce mode de paiement est déjà ajouté.');
            return;
        }

        const newMethod: PaymentMethod = {
            id: `${type}-${Date.now()}`,
            type,
            label: typeInfo.label,
            details: formData.accountNumber || formData.cardNumber || typeInfo.description,
            isDefault: paymentMethods.length === 0,
            icon: typeInfo.icon,
            color: typeInfo.color,
        };

        setPaymentMethods(prev => [...prev, newMethod]);
        setModalVisible(false);
        setSelectedType(null);
        setFormData({ type: 'ccp' });
        Alert.alert('Succès', 'Mode de paiement ajouté');
    };

    const removePaymentMethod = (method: PaymentMethod) => {
        if (method.type === 'cash') {
            Alert.alert('Impossible', 'Le paiement à la livraison ne peut pas être supprimé.');
            return;
        }

        Alert.alert(
            'Supprimer',
            `Voulez-vous supprimer "${method.label}" ?`,
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Supprimer',
                    style: 'destructive',
                    onPress: () => {
                        setPaymentMethods(prev => {
                            const filtered = prev.filter(m => m.id !== method.id);
                            // If deleted was default, set first as default
                            if (method.isDefault && filtered.length > 0) {
                                filtered[0].isDefault = true;
                            }
                            return filtered;
                        });
                    },
                },
            ]
        );
    };

    const setDefaultPayment = (method: PaymentMethod) => {
        setPaymentMethods(prev => prev.map(m => ({
            ...m,
            isDefault: m.id === method.id,
        })));
    };

    const renderPaymentCard = (method: PaymentMethod, index: number) => (
        <Animated.View
            key={method.id}
            entering={FadeInDown.delay(index * 50)}
            style={[styles.paymentCard, method.isDefault && styles.defaultCard]}
        >
            <TouchableOpacity
                style={styles.cardContent}
                onPress={() => setDefaultPayment(method)}
            >
                <View style={[styles.iconContainer, { backgroundColor: method.color + '20' }]}>
                    <Ionicons name={method.icon as any} size={24} color={method.color} />
                </View>
                <View style={styles.cardInfo}>
                    <View style={styles.labelRow}>
                        <Text style={styles.methodLabel}>{method.label}</Text>
                        {method.isDefault && (
                            <View style={styles.defaultBadge}>
                                <Text style={styles.defaultBadgeText}>Par défaut</Text>
                            </View>
                        )}
                    </View>
                    {method.details && (
                        <Text style={styles.methodDetails} numberOfLines={1}>
                            {method.details}
                        </Text>
                    )}
                </View>
                {method.type !== 'cash' && (
                    <TouchableOpacity
                        onPress={() => removePaymentMethod(method)}
                        style={styles.deleteButton}
                    >
                        <Ionicons name="close-circle" size={22} color={Colors.error.DEFAULT} />
                    </TouchableOpacity>
                )}
            </TouchableOpacity>
        </Animated.View>
    );

    const renderTypeOption = (typeInfo: typeof PAYMENT_TYPES[0]) => {
        const isAdded = paymentMethods.some(m => m.type === typeInfo.type);

        return (
            <TouchableOpacity
                key={typeInfo.type}
                style={[styles.typeOption, isAdded && styles.typeOptionDisabled]}
                onPress={() => {
                    if (typeInfo.type === 'cash') {
                        addPaymentMethod('cash');
                    } else if (typeInfo.type === 'ccp' || typeInfo.type === 'baridimob') {
                        setSelectedType(typeInfo.type);
                    } else {
                        // For cards - simplified for demo
                        addPaymentMethod(typeInfo.type);
                    }
                }}
                disabled={isAdded && typeInfo.type !== 'card'}
            >
                <View style={[styles.typeIcon, { backgroundColor: typeInfo.color + '20' }]}>
                    <Ionicons name={typeInfo.icon as any} size={24} color={typeInfo.color} />
                </View>
                <View style={styles.typeInfo}>
                    <Text style={[styles.typeName, isAdded && styles.typeNameDisabled]}>
                        {typeInfo.label}
                    </Text>
                    <Text style={styles.typeDesc}>{typeInfo.description}</Text>
                </View>
                {isAdded && typeInfo.type !== 'card' ? (
                    <Ionicons name="checkmark-circle" size={22} color={Colors.success.DEFAULT} />
                ) : (
                    <Ionicons name="add-circle-outline" size={22} color={Colors.secondary.DEFAULT} />
                )}
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <Animated.View entering={FadeIn} style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.primary.DEFAULT} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Moyens de paiement</Text>
                <View style={{ width: 40 }} />
            </Animated.View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Info Banner */}
                <View style={styles.infoBanner}>
                    <Ionicons name="shield-checkmark" size={20} color={Colors.success.DEFAULT} />
                    <Text style={styles.infoText}>
                        Paiements sécurisés adaptés au marché algérien
                    </Text>
                </View>

                {/* Current Payment Methods */}
                <Text style={styles.sectionTitle}>Vos modes de paiement</Text>
                {paymentMethods.map((method, index) => renderPaymentCard(method, index))}

                {/* Add New */}
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => setModalVisible(true)}
                >
                    <Ionicons name="add-circle-outline" size={24} color={Colors.secondary.DEFAULT} />
                    <Text style={styles.addButtonText}>Ajouter un mode de paiement</Text>
                </TouchableOpacity>

                {/* Info Section */}
                <View style={styles.infoSection}>
                    <Text style={styles.infoTitle}>💡 Bon à savoir</Text>
                    <View style={styles.infoItem}>
                        <Ionicons name="cash-outline" size={18} color={Colors.text.secondary} />
                        <Text style={styles.infoItemText}>
                            Le paiement à la livraison est disponible partout en Algérie
                        </Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Ionicons name="phone-portrait-outline" size={18} color={Colors.text.secondary} />
                        <Text style={styles.infoItemText}>
                            BaridiMob: Téléchargez l'app et liez votre compte CCP
                        </Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Ionicons name="card-outline" size={18} color={Colors.text.secondary} />
                        <Text style={styles.infoItemText}>
                            Carte Edahabia: Rechargeable dans tous les bureaux de poste
                        </Text>
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Add Payment Modal */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={() => setModalVisible(false)}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalContainer}
                >
                    <View style={[styles.modalHeader, { paddingTop: insets.top || Spacing.md }]}>
                        <TouchableOpacity onPress={() => {
                            setModalVisible(false);
                            setSelectedType(null);
                        }}>
                            <Text style={styles.cancelText}>Annuler</Text>
                        </TouchableOpacity>
                        <Text style={styles.modalTitle}>Ajouter un paiement</Text>
                        <View style={{ width: 60 }} />
                    </View>

                    <ScrollView style={styles.modalContent}>
                        {!selectedType ? (
                            <>
                                <Text style={styles.modalSubtitle}>
                                    Choisissez votre mode de paiement préféré
                                </Text>
                                {PAYMENT_TYPES.map(renderTypeOption)}
                            </>
                        ) : (
                            <View style={styles.formContainer}>
                                <Text style={styles.formTitle}>
                                    {selectedType === 'ccp' ? 'Compte CCP' : 'BaridiMob'}
                                </Text>

                                <Text style={styles.inputLabel}>Numéro de compte</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Ex: 00799999999999"
                                    placeholderTextColor={Colors.text.tertiary}
                                    keyboardType="number-pad"
                                    value={formData.accountNumber}
                                    onChangeText={text => setFormData(prev => ({ ...prev, accountNumber: text }))}
                                />

                                <Text style={styles.inputLabel}>Nom du titulaire</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Nom complet"
                                    placeholderTextColor={Colors.text.tertiary}
                                    value={formData.holderName}
                                    onChangeText={text => setFormData(prev => ({ ...prev, holderName: text }))}
                                />

                                <Button
                                    title="Ajouter"
                                    onPress={() => addPaymentMethod(selectedType)}
                                    variant="gold"
                                    style={{ marginTop: Spacing.lg }}
                                />
                            </View>
                        )}
                    </ScrollView>
                </KeyboardAvoidingView>
            </Modal>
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
    scrollContent: {
        paddingHorizontal: Spacing.md,
    },
    infoBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.success.light,
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        gap: Spacing.sm,
    },
    infoText: {
        flex: 1,
        fontSize: Typography.fontSize.sm,
        color: Colors.success.DEFAULT,
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
        marginBottom: Spacing.sm,
        marginTop: Spacing.md,
    },
    paymentCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.sm,
        ...Shadows.card,
    },
    defaultCard: {
        borderWidth: 2,
        borderColor: Colors.secondary.DEFAULT,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        gap: Spacing.md,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardInfo: {
        flex: 1,
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    methodLabel: {
        fontSize: Typography.fontSize.base,
        fontWeight: '600',
        color: Colors.text.primary,
    },
    defaultBadge: {
        backgroundColor: Colors.secondary.DEFAULT,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
    },
    defaultBadgeText: {
        fontSize: 10,
        color: Colors.white,
        fontWeight: '700',
    },
    methodDetails: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: 2,
    },
    deleteButton: {
        padding: Spacing.xs,
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.lg,
        backgroundColor: Colors.background.tertiary,
        borderRadius: BorderRadius.xl,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: Colors.border.DEFAULT,
        gap: Spacing.sm,
        marginTop: Spacing.md,
    },
    addButtonText: {
        fontSize: Typography.fontSize.base,
        color: Colors.secondary.DEFAULT,
        fontWeight: '600',
    },
    infoSection: {
        backgroundColor: Colors.primary.light,
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        marginTop: Spacing.xl,
    },
    infoTitle: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing.sm,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: Spacing.sm,
        marginTop: Spacing.xs,
    },
    infoItemText: {
        flex: 1,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        lineHeight: 20,
    },
    // Modal Styles
    modalContainer: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.light,
    },
    modalTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
    },
    cancelText: {
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
    },
    modalContent: {
        flex: 1,
        padding: Spacing.md,
    },
    modalSubtitle: {
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        marginBottom: Spacing.lg,
    },
    typeOption: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        gap: Spacing.md,
        ...Shadows.sm,
    },
    typeOptionDisabled: {
        opacity: 0.7,
    },
    typeIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    typeInfo: {
        flex: 1,
    },
    typeName: {
        fontSize: Typography.fontSize.base,
        fontWeight: '600',
        color: Colors.text.primary,
    },
    typeNameDisabled: {
        color: Colors.text.secondary,
    },
    typeDesc: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        marginTop: 2,
    },
    formContainer: {
        paddingTop: Spacing.md,
    },
    formTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing.md,
    },
    inputLabel: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginBottom: Spacing.xs,
        marginTop: Spacing.md,
    },
    input: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.md,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
        borderWidth: 1,
        borderColor: Colors.border.light,
    },
});
