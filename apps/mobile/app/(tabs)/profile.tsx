/**
 * VELORA - Profile Screen
 * User account and settings
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows, APP_CONFIG } from '@/constants';
import { Button } from '@/components';
import { useAuthStore } from '@/stores';

interface MenuItemProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle?: string;
    onPress: () => void;
    showBadge?: boolean;
    danger?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, title, subtitle, onPress, showBadge, danger }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
        <View style={[styles.menuIconContainer, danger && styles.menuIconDanger]}>
            <Ionicons name={icon} size={22} color={danger ? Colors.error.DEFAULT : Colors.primary.DEFAULT} />
        </View>
        <View style={styles.menuContent}>
            <Text style={[styles.menuTitle, danger && styles.menuTitleDanger]}>{title}</Text>
            {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
        </View>
        <View style={styles.menuRight}>
            {showBadge && <View style={styles.badge} />}
            <Ionicons name="chevron-forward" size={20} color={Colors.neutral[400]} />
        </View>
    </TouchableOpacity>
);

export default function ProfileScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { user, isAuthenticated, logout } = useAuthStore();

    const handleLogin = () => {
        router.push('/(auth)/login');
    };

    const handleLogout = () => {
        logout();
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Profil</Text>
                </View>

                {/* Profile Card */}
                <Animated.View entering={FadeIn.delay(100)} style={styles.profileCard}>
                    <LinearGradient
                        colors={[Colors.primary.light, Colors.primary.DEFAULT]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.profileGradient}
                    >
                        {isAuthenticated && user ? (
                            <>
                                <View style={styles.avatar}>
                                    <Text style={styles.avatarText}>
                                        {user.fullName.charAt(0).toUpperCase()}
                                    </Text>
                                </View>
                                <View style={styles.profileInfo}>
                                    <Text style={styles.profileName}>{user.fullName}</Text>
                                    <Text style={styles.profileEmail}>{user.email}</Text>
                                </View>
                                <TouchableOpacity style={styles.editButton}>
                                    <Ionicons name="pencil" size={18} color={Colors.white} />
                                </TouchableOpacity>
                            </>
                        ) : (
                            <>
                                <View style={styles.guestAvatar}>
                                    <Ionicons name="person-outline" size={32} color={Colors.white} />
                                </View>
                                <View style={styles.profileInfo}>
                                    <Text style={styles.profileName}>Bienvenue</Text>
                                    <Text style={styles.profileEmail}>Connectez-vous pour profiter de toutes les fonctionnalités</Text>
                                </View>
                                <Button
                                    title="Se connecter"
                                    onPress={handleLogin}
                                    variant="gold"
                                    size="sm"
                                    style={styles.loginButton}
                                />
                            </>
                        )}
                    </LinearGradient>
                </Animated.View>

                {/* Quick Stats */}
                {isAuthenticated && (
                    <Animated.View entering={FadeInDown.delay(200)} style={styles.statsContainer}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>12</Text>
                            <Text style={styles.statLabel}>Commandes</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>5</Text>
                            <Text style={styles.statLabel}>Favoris</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>3</Text>
                            <Text style={styles.statLabel}>Avis</Text>
                        </View>
                    </Animated.View>
                )}

                {/* Menu Sections */}
                <Animated.View entering={FadeInDown.delay(300)}>
                    {/* Orders Section */}
                    <View style={styles.menuSection}>
                        <Text style={styles.menuSectionTitle}>Mes achats</Text>
                        <View style={styles.menuCard}>
                            <MenuItem
                                icon="receipt-outline"
                                title="Mes commandes"
                                subtitle="Suivre et gérer vos commandes"
                                onPress={() => { }}
                            />
                            <MenuItem
                                icon="heart-outline"
                                title="Favoris"
                                subtitle="Produits enregistrés"
                                onPress={() => { }}
                            />
                            <MenuItem
                                icon="star-outline"
                                title="Mes avis"
                                onPress={() => { }}
                            />
                        </View>
                    </View>

                    {/* Account Section */}
                    <View style={styles.menuSection}>
                        <Text style={styles.menuSectionTitle}>Mon compte</Text>
                        <View style={styles.menuCard}>
                            <MenuItem
                                icon="location-outline"
                                title="Adresses"
                                subtitle="Gérer vos adresses de livraison"
                                onPress={() => { }}
                            />
                            <MenuItem
                                icon="card-outline"
                                title="Moyens de paiement"
                                onPress={() => { }}
                            />
                            <MenuItem
                                icon="notifications-outline"
                                title="Notifications"
                                showBadge
                                onPress={() => { }}
                            />
                        </View>
                    </View>

                    {/* Support Section */}
                    <View style={styles.menuSection}>
                        <Text style={styles.menuSectionTitle}>Aide & Support</Text>
                        <View style={styles.menuCard}>
                            <MenuItem
                                icon="help-circle-outline"
                                title="Centre d'aide"
                                onPress={() => { }}
                            />
                            <MenuItem
                                icon="chatbubble-outline"
                                title="Nous contacter"
                                onPress={() => { }}
                            />
                            <MenuItem
                                icon="document-text-outline"
                                title="Conditions d'utilisation"
                                onPress={() => { }}
                            />
                            <MenuItem
                                icon="shield-outline"
                                title="Politique de confidentialité"
                                onPress={() => { }}
                            />
                        </View>
                    </View>

                    {/* Logout */}
                    {isAuthenticated && (
                        <View style={styles.menuSection}>
                            <View style={styles.menuCard}>
                                <MenuItem
                                    icon="log-out-outline"
                                    title="Se déconnecter"
                                    onPress={handleLogout}
                                    danger
                                />
                            </View>
                        </View>
                    )}

                    {/* App Version */}
                    <View style={styles.versionContainer}>
                        <Text style={styles.versionText}>
                            {APP_CONFIG.NAME} v{APP_CONFIG.VERSION}
                        </Text>
                        <Text style={styles.copyrightText}>
                            © 2026 {APP_CONFIG.NAME}. Tous droits réservés.
                        </Text>
                    </View>
                </Animated.View>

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
    title: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['3xl'],
        color: Colors.primary.DEFAULT,
    },
    profileCard: {
        marginHorizontal: Spacing[6],
        borderRadius: BorderRadius['2xl'],
        overflow: 'hidden',
        marginBottom: Spacing[5],
        ...Shadows.lg,
    },
    profileGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing[5],
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.secondary.DEFAULT,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
    },
    guestAvatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileInfo: {
        flex: 1,
        marginLeft: Spacing[4],
    },
    profileName: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.white,
    },
    profileEmail: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.accent.light,
        marginTop: Spacing[1],
    },
    editButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginButton: {
        marginLeft: 'auto',
    },
    statsContainer: {
        flexDirection: 'row',
        marginHorizontal: Spacing[6],
        marginBottom: Spacing[5],
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        padding: Spacing[4],
        ...Shadows.sm,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.xl,
        color: Colors.primary.DEFAULT,
    },
    statLabel: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    statDivider: {
        width: 1,
        height: '100%',
        backgroundColor: Colors.neutral[200],
    },
    menuSection: {
        marginBottom: Spacing[5],
        paddingHorizontal: Spacing[6],
    },
    menuSectionTitle: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        textTransform: 'uppercase',
        letterSpacing: Typography.letterSpacing.wider,
        marginBottom: Spacing[3],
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
        width: 40,
        height: 40,
        borderRadius: BorderRadius.lg,
        backgroundColor: Colors.accent.light,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuIconDanger: {
        backgroundColor: Colors.error.background,
    },
    menuContent: {
        flex: 1,
        marginLeft: Spacing[3],
    },
    menuTitle: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.base,
        color: Colors.primary.DEFAULT,
    },
    menuTitleDanger: {
        color: Colors.error.DEFAULT,
    },
    menuSubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    menuRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing[2],
    },
    badge: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.secondary.DEFAULT,
    },
    versionContainer: {
        alignItems: 'center',
        paddingVertical: Spacing[6],
    },
    versionText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
    },
    copyrightText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.text.tertiary,
        marginTop: Spacing[1],
    },
});
