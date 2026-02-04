/**
 * VELORA - Addresses Screen
 * Manage delivery addresses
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
import { useAddressesStore, type Address } from '@/stores';

// Algerian Wilayas
const WILAYAS = [
    'Alger', 'Oran', 'Constantine', 'Annaba', 'Blida', 'Batna', 'Sétif', 'Djelfa',
    'Biskra', 'Béjaïa', 'Tlemcen', 'Tiaret', 'Tizi Ouzou', 'Skikda', 'Sidi Bel Abbès',
    'Chlef', 'Médéa', 'Mostaganem', 'Mascara', 'M\'sila', 'Bordj Bou Arréridj', 'Boumerdès',
    'El Oued', 'Ouargla', 'Ghardaïa', 'Adrar', 'Béchar', 'Laghouat', 'Jijel', 'Bouira',
];

interface AddressFormData {
    label: string;
    fullName: string;
    phone: string;
    street: string;
    city: string;
    wilaya: string;
    postalCode: string;
    isDefault: boolean;
}

const initialFormData: AddressFormData = {
    label: 'Domicile',
    fullName: '',
    phone: '',
    street: '',
    city: '',
    wilaya: 'Alger',
    postalCode: '',
    isDefault: false,
};

export default function AddressesScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAddressesStore();

    const [modalVisible, setModalVisible] = useState(false);
    const [editingAddress, setEditingAddress] = useState<Address | null>(null);
    const [formData, setFormData] = useState<AddressFormData>(initialFormData);
    const [showWilayaPicker, setShowWilayaPicker] = useState(false);

    const handleOpenModal = (address?: Address) => {
        if (address) {
            setEditingAddress(address);
            setFormData({
                label: address.label,
                fullName: address.fullName,
                phone: address.phone,
                street: address.street,
                city: address.city,
                wilaya: address.wilaya,
                postalCode: address.postalCode,
                isDefault: address.isDefault,
            });
        } else {
            setEditingAddress(null);
            setFormData(initialFormData);
        }
        setModalVisible(true);
    };

    const handleCloseModal = () => {
        setModalVisible(false);
        setEditingAddress(null);
        setFormData(initialFormData);
    };

    const validateForm = (): boolean => {
        if (!formData.fullName.trim()) {
            Alert.alert('Erreur', 'Veuillez entrer le nom complet');
            return false;
        }
        if (!formData.phone.trim() || formData.phone.length < 9) {
            Alert.alert('Erreur', 'Veuillez entrer un numéro de téléphone valide');
            return false;
        }
        if (!formData.street.trim()) {
            Alert.alert('Erreur', 'Veuillez entrer l\'adresse');
            return false;
        }
        if (!formData.city.trim()) {
            Alert.alert('Erreur', 'Veuillez entrer la ville');
            return false;
        }
        return true;
    };

    const handleSave = () => {
        if (!validateForm()) return;

        if (editingAddress) {
            updateAddress(editingAddress.id, formData);
            Alert.alert('Succès', 'Adresse mise à jour');
        } else {
            addAddress(formData);
            Alert.alert('Succès', 'Nouvelle adresse ajoutée');
        }
        handleCloseModal();
    };

    const handleDelete = (address: Address) => {
        Alert.alert(
            'Supprimer l\'adresse',
            `Voulez-vous vraiment supprimer "${address.label}" ?`,
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Supprimer',
                    style: 'destructive',
                    onPress: () => {
                        deleteAddress(address.id);
                        Alert.alert('Succès', 'Adresse supprimée');
                    },
                },
            ]
        );
    };

    const renderAddressCard = (address: Address, index: number) => (
        <Animated.View
            key={address.id}
            entering={FadeInDown.delay(index * 50)}
            style={[styles.addressCard, address.isDefault && styles.defaultCard]}
        >
            <TouchableOpacity
                style={styles.cardContent}
                onPress={() => setDefaultAddress(address.id)}
            >
                <View style={styles.cardHeader}>
                    <View style={styles.labelContainer}>
                        <Ionicons
                            name={address.label === 'Domicile' ? 'home' : address.label === 'Bureau' ? 'briefcase' : 'location'}
                            size={18}
                            color={address.isDefault ? Colors.secondary.DEFAULT : Colors.text.secondary}
                        />
                        <Text style={[styles.label, address.isDefault && styles.defaultLabel]}>
                            {address.label}
                        </Text>
                        {address.isDefault && (
                            <View style={styles.defaultBadge}>
                                <Text style={styles.defaultBadgeText}>Par défaut</Text>
                            </View>
                        )}
                    </View>
                    <View style={styles.cardActions}>
                        <TouchableOpacity onPress={() => handleOpenModal(address)}>
                            <Ionicons name="pencil" size={18} color={Colors.text.secondary} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleDelete(address)} style={{ marginLeft: 12 }}>
                            <Ionicons name="trash-outline" size={18} color={Colors.error.DEFAULT} />
                        </TouchableOpacity>
                    </View>
                </View>

                <Text style={styles.name}>{address.fullName}</Text>
                <Text style={styles.phone}>{address.phone}</Text>
                <Text style={styles.street}>{address.street}</Text>
                <Text style={styles.cityWilaya}>{address.city}, {address.wilaya} {address.postalCode}</Text>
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
                <Text style={styles.headerTitle}>Mes Adresses</Text>
                <TouchableOpacity onPress={() => handleOpenModal()} style={styles.addButton}>
                    <Ionicons name="add" size={24} color={Colors.secondary.DEFAULT} />
                </TouchableOpacity>
            </Animated.View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {addresses.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="location-outline" size={80} color={Colors.text.tertiary} />
                        <Text style={styles.emptyTitle}>Aucune adresse</Text>
                        <Text style={styles.emptySubtext}>
                            Ajoutez une adresse de livraison pour faciliter vos commandes
                        </Text>
                        <Button
                            title="Ajouter une adresse"
                            onPress={() => handleOpenModal()}
                            variant="gold"
                            style={{ marginTop: Spacing.lg }}
                        />
                    </View>
                ) : (
                    <>
                        {addresses.map((addr, index) => renderAddressCard(addr, index))}
                        <TouchableOpacity
                            style={styles.addCardButton}
                            onPress={() => handleOpenModal()}
                        >
                            <Ionicons name="add-circle-outline" size={24} color={Colors.secondary.DEFAULT} />
                            <Text style={styles.addCardText}>Ajouter une nouvelle adresse</Text>
                        </TouchableOpacity>
                    </>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Add/Edit Modal */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={handleCloseModal}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalContainer}
                >
                    <View style={[styles.modalHeader, { paddingTop: insets.top || Spacing.md }]}>
                        <TouchableOpacity onPress={handleCloseModal}>
                            <Text style={styles.cancelText}>Annuler</Text>
                        </TouchableOpacity>
                        <Text style={styles.modalTitle}>
                            {editingAddress ? 'Modifier' : 'Nouvelle adresse'}
                        </Text>
                        <TouchableOpacity onPress={handleSave}>
                            <Text style={styles.saveText}>Enregistrer</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
                        {/* Label */}
                        <Text style={styles.inputLabel}>Type d'adresse</Text>
                        <View style={styles.labelPicker}>
                            {['Domicile', 'Bureau', 'Autre'].map(label => (
                                <TouchableOpacity
                                    key={label}
                                    style={[styles.labelOption, formData.label === label && styles.labelOptionActive]}
                                    onPress={() => setFormData(prev => ({ ...prev, label }))}
                                >
                                    <Text style={[styles.labelOptionText, formData.label === label && styles.labelOptionTextActive]}>
                                        {label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Full Name */}
                        <Text style={styles.inputLabel}>Nom complet *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ahmed Benali"
                            placeholderTextColor={Colors.text.tertiary}
                            value={formData.fullName}
                            onChangeText={text => setFormData(prev => ({ ...prev, fullName: text }))}
                        />

                        {/* Phone */}
                        <Text style={styles.inputLabel}>Téléphone *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="0555 12 34 56"
                            placeholderTextColor={Colors.text.tertiary}
                            keyboardType="phone-pad"
                            value={formData.phone}
                            onChangeText={text => setFormData(prev => ({ ...prev, phone: text }))}
                        />

                        {/* Street */}
                        <Text style={styles.inputLabel}>Adresse *</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Rue, numéro, bâtiment..."
                            placeholderTextColor={Colors.text.tertiary}
                            multiline
                            numberOfLines={2}
                            value={formData.street}
                            onChangeText={text => setFormData(prev => ({ ...prev, street: text }))}
                        />

                        {/* City */}
                        <Text style={styles.inputLabel}>Ville / Commune *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Bab El Oued"
                            placeholderTextColor={Colors.text.tertiary}
                            value={formData.city}
                            onChangeText={text => setFormData(prev => ({ ...prev, city: text }))}
                        />

                        {/* Wilaya Picker */}
                        <Text style={styles.inputLabel}>Wilaya *</Text>
                        <TouchableOpacity
                            style={styles.pickerButton}
                            onPress={() => setShowWilayaPicker(true)}
                        >
                            <Text style={styles.pickerText}>{formData.wilaya}</Text>
                            <Ionicons name="chevron-down" size={20} color={Colors.text.secondary} />
                        </TouchableOpacity>

                        {/* Postal Code */}
                        <Text style={styles.inputLabel}>Code postal</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="16000"
                            placeholderTextColor={Colors.text.tertiary}
                            keyboardType="number-pad"
                            value={formData.postalCode}
                            onChangeText={text => setFormData(prev => ({ ...prev, postalCode: text }))}
                        />

                        {/* Default Toggle */}
                        <TouchableOpacity
                            style={styles.defaultToggle}
                            onPress={() => setFormData(prev => ({ ...prev, isDefault: !prev.isDefault }))}
                        >
                            <View style={[styles.checkbox, formData.isDefault && styles.checkboxActive]}>
                                {formData.isDefault && <Ionicons name="checkmark" size={14} color={Colors.white} />}
                            </View>
                            <Text style={styles.defaultToggleText}>Définir comme adresse par défaut</Text>
                        </TouchableOpacity>

                        <View style={{ height: 50 }} />
                    </ScrollView>
                </KeyboardAvoidingView>

                {/* Wilaya Picker Modal */}
                <Modal
                    visible={showWilayaPicker}
                    animationType="slide"
                    transparent
                    onRequestClose={() => setShowWilayaPicker(false)}
                >
                    <View style={styles.pickerOverlay}>
                        <View style={styles.pickerModal}>
                            <View style={styles.pickerHeader}>
                                <Text style={styles.pickerTitle}>Choisir la Wilaya</Text>
                                <TouchableOpacity onPress={() => setShowWilayaPicker(false)}>
                                    <Ionicons name="close" size={24} color={Colors.text.primary} />
                                </TouchableOpacity>
                            </View>
                            <ScrollView style={styles.wilayaList}>
                                {WILAYAS.map(wilaya => (
                                    <TouchableOpacity
                                        key={wilaya}
                                        style={[styles.wilayaItem, formData.wilaya === wilaya && styles.wilayaItemActive]}
                                        onPress={() => {
                                            setFormData(prev => ({ ...prev, wilaya }));
                                            setShowWilayaPicker(false);
                                        }}
                                    >
                                        <Text style={[styles.wilayaText, formData.wilaya === wilaya && styles.wilayaTextActive]}>
                                            {wilaya}
                                        </Text>
                                        {formData.wilaya === wilaya && (
                                            <Ionicons name="checkmark" size={20} color={Colors.secondary.DEFAULT} />
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                </Modal>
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
    addButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingHorizontal: Spacing.md,
    },
    addressCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.md,
        ...Shadows.card,
    },
    defaultCard: {
        borderWidth: 2,
        borderColor: Colors.secondary.DEFAULT,
    },
    cardContent: {
        padding: Spacing.md,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    labelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    label: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    defaultLabel: {
        color: Colors.secondary.DEFAULT,
    },
    defaultBadge: {
        backgroundColor: Colors.secondary.DEFAULT,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
        marginLeft: Spacing.xs,
    },
    defaultBadgeText: {
        fontSize: 10,
        color: Colors.white,
        fontWeight: '700',
    },
    cardActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    name: {
        fontSize: Typography.fontSize.base,
        fontWeight: '600',
        color: Colors.text.primary,
    },
    phone: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: 2,
    },
    street: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing.xs,
    },
    cityWilaya: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        marginTop: 2,
    },
    addCardButton: {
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
    },
    addCardText: {
        fontSize: Typography.fontSize.base,
        color: Colors.secondary.DEFAULT,
        fontWeight: '600',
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
    saveText: {
        fontSize: Typography.fontSize.base,
        color: Colors.secondary.DEFAULT,
        fontWeight: '600',
    },
    modalContent: {
        flex: 1,
        padding: Spacing.md,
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
        paddingVertical: Spacing.sm,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
        borderWidth: 1,
        borderColor: Colors.border.light,
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    labelPicker: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    labelOption: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.background.tertiary,
    },
    labelOptionActive: {
        backgroundColor: Colors.secondary.DEFAULT,
    },
    labelOptionText: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
    },
    labelOptionTextActive: {
        color: Colors.white,
        fontWeight: '600',
    },
    pickerButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.md,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.border.light,
    },
    pickerText: {
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    defaultToggle: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.lg,
        gap: Spacing.sm,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: Colors.border.DEFAULT,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxActive: {
        backgroundColor: Colors.secondary.DEFAULT,
        borderColor: Colors.secondary.DEFAULT,
    },
    defaultToggleText: {
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    // Wilaya Picker
    pickerOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    pickerModal: {
        backgroundColor: Colors.white,
        borderTopLeftRadius: BorderRadius['2xl'],
        borderTopRightRadius: BorderRadius['2xl'],
        maxHeight: '70%',
    },
    pickerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.light,
    },
    pickerTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
    },
    wilayaList: {
        padding: Spacing.md,
    },
    wilayaItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.light,
    },
    wilayaItemActive: {
        backgroundColor: Colors.accent.light,
    },
    wilayaText: {
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    wilayaTextActive: {
        color: Colors.secondary.DEFAULT,
        fontWeight: '600',
    },
});
