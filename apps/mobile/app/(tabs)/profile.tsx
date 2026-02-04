/**
 * VELORA - Profile Screen
 * User profile and settings with working navigation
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows, APP_CONFIG } from '@/constants';
import { Button } from '@/components';
import { useAuthStore, useCartStore } from '@/stores';

interface MenuItemProps {
    icon: string;
    title: string;
    subtitle?: string;
    onPress: () => void;
    showArrow?: boolean;
    badge?: number;
}

const MenuItem = ({ icon, title, subtitle, onPress, showArrow = true, badge }: MenuItemProps) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
        <View style={styles.menuIconContainer}>
            <Ionicons name={icon as any} size={22} color={Colors.primary.DEFAULT} />
        </View>
        <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>{title}</Text>
            {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
        </View>
        {badge !== undefined && badge > 0 && (
            <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
            </View>
        )}
        {showArrow && (
            <Ionicons name="chevron-forward" size={20} color={Colors.text.tertiary} />
        )}
    </TouchableOpacity>
);

export default function ProfileScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { user, isAuthenticated, logout } = useAuthStore();
    const { getItemCount, clearCart } = useCartStore();

    const handleLogin = () => {
        router.push('/(auth)/login');
    };

    const handleLogout = () => {
        Alert.alert(
            'Déconnexion',
            'Êtes-vous sûr de vouloir vous déconnecter ?',
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Déconnecter',
                    style: 'destructive',
                    onPress: () => {
                        logout();
                        clearCart();
                        Alert.alert('Déconnecté', 'Vous avez été déconnecté avec succès.');
                    },
                },
            ]
        );
    };

    const showComingSoon = (feature: string) => {
        Alert.alert(
            'Bientôt disponible',
            `La fonctionnalité "${feature}" sera disponible prochainement.`,
            [{ text: 'OK' }]
        );
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Mon Profil</Text>
                </View>

                {/* User Info */}
                <View style={styles.userSection}>
                    <View style={styles.avatar}>
                        <Ionicons name="person" size={40} color={Colors.white} />
                    </View>
                    {isAuthenticated && user ? (
                        <>
                            <Text style={styles.userName}>{user.firstName} {user.lastName}</Text>
                            <Text style={styles.userEmail}>{user.email}</Text>
                            <Text style={styles.userRole}>
                                {user.role === 'shop_owner' ? '👑 Propriétaire boutique' : '🛍️ Client'}
                            </Text>
                        </>
                    ) : (
                        <>
                            <Text style={styles.userName}>Invité</Text>
                            <Text style={styles.guestText}>
                                Connectez-vous pour accéder à toutes les fonctionnalités
                            </Text>
                            <Button
                                title="Se connecter"
                                onPress={handleLogin}
                                variant="gold"
                                size="sm"
                                style={styles.loginButton}
                            />
                        </>
                    )}
                </View>

                {/* Shopping Menu */}
                <View style={styles.menuSection}>
                    <Text style={styles.sectionTitle}>Mes achats</Text>
                    <MenuItem
                        icon="cart-outline"
                        title="Mon panier"
                        subtitle={getItemCount() > 0 ? `${getItemCount()} article(s)` : 'Panier vide'}
                        onPress={() => router.push('/(tabs)/cart')}
                        badge={getItemCount()}
                    />
                    <MenuItem
                        icon="bag-outline"
                        title="Mes commandes"
                        subtitle="Voir l'historique"
                        onPress={() => showComingSoon('Mes commandes')}
                    />
                    <MenuItem
                        icon="heart-outline"
                        title="Favoris"
                        subtitle="Produits sauvegardés"
                        onPress={() => showComingSoon('Favoris')}
                    />
                </View>

                {/* Account Menu */}
                <View style={styles.menuSection}>
                    <Text style={styles.sectionTitle}>Mon compte</Text>
                    <MenuItem
                        icon="location-outline"
                        title="Adresses"
                        subtitle="Gérer mes adresses"
                        onPress={() => showComingSoon('Adresses')}
                    />
                    <MenuItem
                        icon="card-outline"
                        title="Paiements"
                        subtitle="Moyens de paiement"
                        onPress={() => showComingSoon('Paiements')}
                    />
                    {isAuthenticated && user?.role === 'shop_owner' && (
                        <MenuItem
                            icon="storefront-outline"
                            title="Ma boutique"
                            subtitle="Gérer ma boutique"
                            onPress={() => router.push('/(shop)/dashboard')}
                        />
                    )}
                </View>

                {/* Settings Menu */}
                <View style={styles.menuSection}>
                    <Text style={styles.sectionTitle}>Paramètres</Text>
                    <MenuItem
                        icon="settings-outline"
                        title="Paramètres"
                        onPress={() => showComingSoon('Paramètres')}
                    />
                    <MenuItem
                        icon="notifications-outline"
                        title="Notifications"
                        onPress={() => showComingSoon('Notifications')}
                    />
                    <MenuItem
                        icon="help-circle-outline"
                        title="Aide"
                        onPress={() => showComingSoon('Aide')}
                    />
                    <MenuItem
                        icon="information-circle-outline"
                        title="À propos"
                        subtitle={`${APP_CONFIG.NAME} v${APP_CONFIG.VERSION}`}
                        onPress={() => showComingSoon('À propos')}
                    />
                </View>

                {isAuthenticated && (
                    <View style={styles.logoutSection}>
                        <Button
                            title="Se déconnecter"
                            onPress={handleLogout}
                            variant="outline"
                            fullWidth
                        />
                    </View>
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
        paddingHorizontal: Spacing[6],
        paddingVertical: Spacing[4],
    },
    headerTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
    },
    userSection: {
        alignItems: 'center',
        paddingVertical: Spacing[6],
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.secondary.DEFAULT,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing[3],
    },
    userName: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.text.primary,
    },
    userEmail: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    userRole: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
        marginTop: Spacing[2],
    },
    guestText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
        textAlign: 'center',
        paddingHorizontal: Spacing[8],
    },
    loginButton: {
        marginTop: Spacing[3],
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.xs,
        color: Colors.text.tertiary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        paddingHorizontal: Spacing[4],
        paddingTop: Spacing[3],
        paddingBottom: Spacing[2],
    },
    menuSection: {
        backgroundColor: Colors.white,
        marginHorizontal: Spacing[6],
        marginBottom: Spacing[4],
        borderRadius: BorderRadius.xl,
        ...Shadows.sm,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing[4],
        paddingVertical: Spacing[4],
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.light,
    },
    menuIconContainer: {
        width: 40,
        height: 40,
        borderRadius: BorderRadius.lg,
        backgroundColor: Colors.background.secondary,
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
        color: Colors.text.primary,
    },
    menuSubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: 2,
    },
    badge: {
        backgroundColor: Colors.secondary.DEFAULT,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: Spacing[2],
    },
    badgeText: {
        color: Colors.white,
        fontSize: 11,
        fontWeight: 'bold',
    },
    logoutSection: {
        paddingHorizontal: Spacing[6],
        marginTop: Spacing[4],
    },
});
