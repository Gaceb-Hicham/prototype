/**
 * VELORA - Shop Dashboard
 * Shop owner dashboard with back navigation
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';

export default function ShopDashboardScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();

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
                <Text style={styles.title}>Ma Boutique</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Content */}
            <View style={styles.content}>
                <View style={styles.card}>
                    <Ionicons name="storefront-outline" size={48} color={Colors.secondary.DEFAULT} />
                    <Text style={styles.cardTitle}>Tableau de bord</Text>
                    <Text style={styles.cardText}>
                        Cette section sera disponible prochainement.{'\n'}
                        Vous pourrez gérer vos produits, commandes et statistiques.
                    </Text>
                </View>

                {/* Coming Soon Features */}
                <View style={styles.featuresList}>
                    <FeatureItem icon="cube-outline" title="Gestion des produits" />
                    <FeatureItem icon="receipt-outline" title="Suivi des commandes" />
                    <FeatureItem icon="bar-chart-outline" title="Statistiques de vente" />
                    <FeatureItem icon="people-outline" title="Gestion des clients" />
                </View>
            </View>
        </View>
    );
}

interface FeatureItemProps {
    icon: string;
    title: string;
}

const FeatureItem = ({ icon, title }: FeatureItemProps) => (
    <View style={styles.featureItem}>
        <Ionicons name={icon as any} size={24} color={Colors.text.secondary} />
        <Text style={styles.featureText}>{title}</Text>
        <View style={styles.comingSoonBadge}>
            <Text style={styles.comingSoonText}>Bientôt</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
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
    title: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
    },
    content: {
        flex: 1,
        padding: Spacing[6],
    },
    card: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius['2xl'],
        padding: Spacing[6],
        alignItems: 'center',
        ...Shadows.md,
    },
    cardTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
        marginTop: Spacing[4],
    },
    cardText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        textAlign: 'center',
        marginTop: Spacing[2],
        lineHeight: 22,
    },
    featuresList: {
        marginTop: Spacing[6],
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        padding: Spacing[4],
        marginBottom: Spacing[3],
        ...Shadows.sm,
    },
    featureText: {
        flex: 1,
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
        marginLeft: Spacing[3],
    },
    comingSoonBadge: {
        backgroundColor: Colors.accent.light,
        paddingHorizontal: Spacing[2],
        paddingVertical: Spacing[1],
        borderRadius: BorderRadius.md,
    },
    comingSoonText: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.xs,
        color: Colors.secondary.dark,
    },
});
