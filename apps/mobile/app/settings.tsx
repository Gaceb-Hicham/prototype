/**
 * VELORA - Settings Screen
 * App settings with theme toggle
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
    Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { useSettingsStore, useAuthStore, type ThemeMode, type Language } from '@/stores';

interface SettingSectionProps {
    title: string;
    children: React.ReactNode;
}

const SettingSection = ({ title, children }: SettingSectionProps) => (
    <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.sectionContent}>
            {children}
        </View>
    </View>
);

interface SettingRowProps {
    icon: string;
    iconColor?: string;
    title: string;
    subtitle?: string;
    right?: React.ReactNode;
    onPress?: () => void;
}

const SettingRow = ({ icon, iconColor, title, subtitle, right, onPress }: SettingRowProps) => (
    <TouchableOpacity
        style={styles.settingRow}
        onPress={onPress}
        disabled={!onPress && !right}
    >
        <View style={[styles.iconBox, { backgroundColor: (iconColor || Colors.primary.DEFAULT) + '15' }]}>
            <Ionicons name={icon as any} size={20} color={iconColor || Colors.primary.DEFAULT} />
        </View>
        <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>{title}</Text>
            {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
        {right || (onPress && <Ionicons name="chevron-forward" size={20} color={Colors.text.tertiary} />)}
    </TouchableOpacity>
);

export default function SettingsScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { logout } = useAuthStore();
    const {
        theme,
        language,
        notificationsEnabled,
        orderUpdatesEnabled,
        promotionsEnabled,
        locationEnabled,
        setTheme,
        setLanguage,
        toggleNotifications,
        toggleOrderUpdates,
        togglePromotions,
        toggleLocation,
    } = useSettingsStore();

    const LANGUAGES: { value: Language; label: string; flag: string }[] = [
        { value: 'fr', label: 'Français', flag: '🇫🇷' },
        { value: 'ar', label: 'العربية', flag: '🇩🇿' },
        { value: 'en', label: 'English', flag: '🇬🇧' },
    ];

    const THEMES: { value: ThemeMode; label: string; description: string; colors: string[] }[] = [
        {
            value: 'velora',
            label: 'VELORA Classic',
            description: 'Or élégant & crème sophistiqué',
            colors: ['#D4AF37', '#1A1A2E', '#FDFBF7']
        },
        {
            value: 'classic',
            label: 'Navy Luxe',
            description: 'Bleu nuit & beige royal',
            colors: ['#1A1A2E', '#D4AF37', '#F5F0E8']
        },
    ];

    const handleLanguageChange = () => {
        Alert.alert(
            'Langue / اللغة',
            'Choisissez votre langue',
            LANGUAGES.map(lang => ({
                text: `${lang.flag} ${lang.label}`,
                onPress: () => setLanguage(lang.value),
                style: language === lang.value ? 'default' : 'default',
            }))
        );
    };

    const handleThemeChange = (newTheme: ThemeMode) => {
        setTheme(newTheme);
        // In a real app, this would trigger a theme context update
        Alert.alert(
            'Thème appliqué',
            'Le nouveau thème sera visible au prochain démarrage de l\'application.',
            [{ text: 'OK' }]
        );
    };

    const handleDeleteAccount = () => {
        Alert.alert(
            'Supprimer le compte',
            'Cette action est irréversible. Toutes vos données seront supprimées.',
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Supprimer',
                    style: 'destructive',
                    onPress: () => {
                        logout();
                        router.replace('/(tabs)');
                    },
                },
            ]
        );
    };

    const handleAbout = () => {
        Alert.alert(
            'VELORA',
            'Version 1.0.0\n\n© 2026 VELORA - Mode Féminine\nAlger, Algérie\n\nDéveloppé avec ❤️',
            [{ text: 'OK' }]
        );
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <Animated.View entering={FadeIn} style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={Colors.primary.DEFAULT} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Paramètres</Text>
                <View style={{ width: 40 }} />
            </Animated.View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Appearance */}
                <Animated.View entering={FadeInDown.delay(50)}>
                    <SettingSection title="Apparence">
                        <View style={styles.themeContainer}>
                            {THEMES.map(t => (
                                <TouchableOpacity
                                    key={t.value}
                                    style={[
                                        styles.themeCard,
                                        theme === t.value && styles.themeCardActive
                                    ]}
                                    onPress={() => handleThemeChange(t.value)}
                                >
                                    <View style={styles.themeColors}>
                                        {t.colors.map((color, i) => (
                                            <View
                                                key={i}
                                                style={[styles.colorDot, { backgroundColor: color }]}
                                            />
                                        ))}
                                    </View>
                                    <Text style={[styles.themeName, theme === t.value && styles.themeNameActive]}>
                                        {t.label}
                                    </Text>
                                    <Text style={styles.themeDesc}>{t.description}</Text>
                                    {theme === t.value && (
                                        <View style={styles.checkBadge}>
                                            <Ionicons name="checkmark" size={14} color={Colors.white} />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>

                        <SettingRow
                            icon="language"
                            title="Langue"
                            subtitle={LANGUAGES.find(l => l.value === language)?.label}
                            onPress={handleLanguageChange}
                        />
                    </SettingSection>
                </Animated.View>

                {/* Notifications */}
                <Animated.View entering={FadeInDown.delay(100)}>
                    <SettingSection title="Notifications">
                        <SettingRow
                            icon="notifications"
                            iconColor="#9C27B0"
                            title="Notifications"
                            subtitle="Activer les notifications push"
                            right={
                                <Switch
                                    value={notificationsEnabled}
                                    onValueChange={toggleNotifications}
                                    trackColor={{ false: Colors.border.DEFAULT, true: Colors.secondary.DEFAULT }}
                                    thumbColor={Colors.white}
                                />
                            }
                        />
                        <SettingRow
                            icon="bag-check"
                            iconColor="#2196F3"
                            title="Mises à jour commandes"
                            subtitle="Statut de vos commandes"
                            right={
                                <Switch
                                    value={orderUpdatesEnabled}
                                    onValueChange={toggleOrderUpdates}
                                    trackColor={{ false: Colors.border.DEFAULT, true: Colors.secondary.DEFAULT }}
                                    thumbColor={Colors.white}
                                />
                            }
                        />
                        <SettingRow
                            icon="pricetag"
                            iconColor="#FF9800"
                            title="Promotions"
                            subtitle="Offres spéciales et nouveautés"
                            right={
                                <Switch
                                    value={promotionsEnabled}
                                    onValueChange={togglePromotions}
                                    trackColor={{ false: Colors.border.DEFAULT, true: Colors.secondary.DEFAULT }}
                                    thumbColor={Colors.white}
                                />
                            }
                        />
                    </SettingSection>
                </Animated.View>

                {/* Privacy */}
                <Animated.View entering={FadeInDown.delay(150)}>
                    <SettingSection title="Confidentialité">
                        <SettingRow
                            icon="location"
                            iconColor="#4CAF50"
                            title="Localisation"
                            subtitle="Trouver les boutiques proches"
                            right={
                                <Switch
                                    value={locationEnabled}
                                    onValueChange={toggleLocation}
                                    trackColor={{ false: Colors.border.DEFAULT, true: Colors.secondary.DEFAULT }}
                                    thumbColor={Colors.white}
                                />
                            }
                        />
                        <SettingRow
                            icon="shield-checkmark"
                            iconColor="#00BCD4"
                            title="Politique de confidentialité"
                            onPress={() => Alert.alert('Confidentialité', 'Page en construction')}
                        />
                        <SettingRow
                            icon="document-text"
                            iconColor="#607D8B"
                            title="Conditions d'utilisation"
                            onPress={() => Alert.alert('CGU', 'Page en construction')}
                        />
                    </SettingSection>
                </Animated.View>

                {/* Support */}
                <Animated.View entering={FadeInDown.delay(200)}>
                    <SettingSection title="Aide & Support">
                        <SettingRow
                            icon="help-circle"
                            iconColor="#FFC107"
                            title="Centre d'aide"
                            onPress={() => Alert.alert('Aide', 'FAQ et guides en construction')}
                        />
                        <SettingRow
                            icon="chatbubbles"
                            iconColor="#4CAF50"
                            title="Contacter le support"
                            subtitle="support@velora.dz"
                            onPress={() => { }}
                        />
                        <SettingRow
                            icon="information-circle"
                            iconColor={Colors.primary.DEFAULT}
                            title="À propos"
                            subtitle="Version 1.0.0"
                            onPress={handleAbout}
                        />
                    </SettingSection>
                </Animated.View>

                {/* Danger Zone */}
                <Animated.View entering={FadeInDown.delay(250)}>
                    <SettingSection title="Zone dangereuse">
                        <SettingRow
                            icon="trash"
                            iconColor={Colors.error.DEFAULT}
                            title="Supprimer mon compte"
                            subtitle="Action irréversible"
                            onPress={handleDeleteAccount}
                        />
                    </SettingSection>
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
    section: {
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: Spacing.sm,
    },
    sectionContent: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        ...Shadows.card,
        overflow: 'hidden',
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.light,
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: BorderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    settingInfo: {
        flex: 1,
    },
    settingTitle: {
        fontSize: Typography.fontSize.base,
        fontWeight: '500',
        color: Colors.text.primary,
    },
    settingSubtitle: {
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: 2,
    },
    // Theme Picker
    themeContainer: {
        flexDirection: 'row',
        padding: Spacing.md,
        gap: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.light,
    },
    themeCard: {
        flex: 1,
        backgroundColor: Colors.background.tertiary,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        borderWidth: 2,
        borderColor: 'transparent',
        position: 'relative',
    },
    themeCardActive: {
        borderColor: Colors.secondary.DEFAULT,
        backgroundColor: Colors.accent.light,
    },
    themeColors: {
        flexDirection: 'row',
        marginBottom: Spacing.sm,
        gap: 6,
    },
    colorDot: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Colors.border.light,
    },
    themeName: {
        fontSize: Typography.fontSize.sm,
        fontWeight: '600',
        color: Colors.text.primary,
    },
    themeNameActive: {
        color: Colors.secondary.DEFAULT,
    },
    themeDesc: {
        fontSize: Typography.fontSize.xs,
        color: Colors.text.tertiary,
        marginTop: 2,
    },
    checkBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Colors.secondary.DEFAULT,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
