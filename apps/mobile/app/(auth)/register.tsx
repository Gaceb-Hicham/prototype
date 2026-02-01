/**
 * VELORA - Register Screen
 * User registration
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button, Input } from '@/components';
import { useAuthStore } from '@/stores';
import { api } from '@/services';

export default function RegisterScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const setAuth = useAuthStore((state) => state.setAuth);

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!fullName.trim()) {
            newErrors.fullName = 'Nom complet requis';
        } else if (fullName.trim().length < 2) {
            newErrors.fullName = 'Minimum 2 caractères';
        }

        if (!email.trim()) {
            newErrors.email = 'Email requis';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Email invalide';
        }

        if (!password) {
            newErrors.password = 'Mot de passe requis';
        } else if (password.length < 6) {
            newErrors.password = 'Minimum 6 caractères';
        }

        if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async () => {
        if (!validate()) return;

        setLoading(true);
        try {
            const response = await api.register({
                email: email.trim().toLowerCase(),
                password,
                fullName: fullName.trim(),
                phone: phone.trim() || undefined,
            });

            if (response.success && response.data) {
                setAuth(response.data.user, response.data.token);
                Alert.alert(
                    'Bienvenue !',
                    'Votre compte a été créé avec succès.',
                    [{ text: 'Continuer', onPress: () => router.replace('/(tabs)') }]
                );
            }
        } catch (error: any) {
            const message = error.response?.data?.error?.message || 'Erreur lors de l\'inscription';
            Alert.alert('Erreur', message);
        } finally {
            setLoading(false);
        }
    };

    const clearError = (field: string) => {
        if (errors[field]) {
            setErrors({ ...errors, [field]: undefined });
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.primary.DEFAULT, Colors.primary.light]}
                style={styles.headerGradient}
            >
                <Animated.View
                    entering={FadeInUp.delay(100)}
                    style={[styles.header, { paddingTop: insets.top + Spacing[4] }]}
                >
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={24} color={Colors.white} />
                    </TouchableOpacity>
                    <Text style={styles.logo}>VELORA</Text>
                    <View style={styles.backButton} />
                </Animated.View>
            </LinearGradient>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <Animated.View entering={FadeInDown.delay(200)} style={styles.formCard}>
                        <Text style={styles.title}>Créer un compte</Text>
                        <Text style={styles.subtitle}>
                            Rejoignez VELORA et découvrez la mode
                        </Text>

                        <View style={styles.form}>
                            <Input
                                label="Nom complet"
                                value={fullName}
                                onChangeText={(text) => {
                                    setFullName(text);
                                    clearError('fullName');
                                }}
                                autoCapitalize="words"
                                error={errors.fullName}
                                leftIcon="person-outline"
                            />

                            <Input
                                label="Email"
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text);
                                    clearError('email');
                                }}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                error={errors.email}
                                leftIcon="mail-outline"
                            />

                            <Input
                                label="Téléphone (optionnel)"
                                value={phone}
                                onChangeText={setPhone}
                                keyboardType="phone-pad"
                                placeholder="+213 5XX XXX XXX"
                                leftIcon="call-outline"
                            />

                            <Input
                                label="Mot de passe"
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text);
                                    clearError('password');
                                }}
                                secureTextEntry
                                error={errors.password}
                                leftIcon="lock-closed-outline"
                            />

                            <Input
                                label="Confirmer le mot de passe"
                                value={confirmPassword}
                                onChangeText={(text) => {
                                    setConfirmPassword(text);
                                    clearError('confirmPassword');
                                }}
                                secureTextEntry
                                error={errors.confirmPassword}
                                leftIcon="lock-closed-outline"
                            />

                            <Button
                                title="S'inscrire"
                                onPress={handleRegister}
                                loading={loading}
                                variant="gold"
                                size="lg"
                                fullWidth
                                style={styles.registerButton}
                            />
                        </View>

                        <Text style={styles.termsText}>
                            En vous inscrivant, vous acceptez nos{' '}
                            <Text style={styles.termsLink}>Conditions d'utilisation</Text>
                            {' '}et notre{' '}
                            <Text style={styles.termsLink}>Politique de confidentialité</Text>
                        </Text>
                    </Animated.View>

                    <Animated.View entering={FadeIn.delay(400)} style={styles.footer}>
                        <Text style={styles.footerText}>Déjà un compte ?</Text>
                        <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                            <Text style={styles.footerLink}>Se connecter</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    headerGradient: {
        height: 140,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing[4],
    },
    backButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: 28,
        color: Colors.secondary.DEFAULT,
        letterSpacing: Typography.letterSpacing.widest,
    },
    keyboardView: {
        flex: 1,
        marginTop: -Spacing[6],
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: Spacing[6],
    },
    formCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius['2xl'],
        padding: Spacing[6],
        ...Shadows.lg,
    },
    title: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        textAlign: 'center',
        marginTop: Spacing[2],
        marginBottom: Spacing[5],
    },
    form: {
        gap: Spacing[1],
    },
    registerButton: {
        marginTop: Spacing[4],
    },
    termsText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        textAlign: 'center',
        marginTop: Spacing[4],
        lineHeight: Typography.fontSize.sm * Typography.lineHeight.relaxed,
    },
    termsLink: {
        color: Colors.secondary.DEFAULT,
        fontFamily: Typography.fontFamily.sansMedium,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: Spacing[6],
        gap: Spacing[1],
    },
    footerText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
    },
    footerLink: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: Typography.fontSize.base,
        color: Colors.secondary.DEFAULT,
    },
});
