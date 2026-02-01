/**
 * VELORA - Login Screen
 * User authentication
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
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { Button, Input } from '@/components';
import { useAuthStore } from '@/stores';
import { api } from '@/services';

export default function LoginScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const setAuth = useAuthStore((state) => state.setAuth);

    const validate = (): boolean => {
        const newErrors: typeof errors = {};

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

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
        if (!validate()) return;

        setLoading(true);
        try {
            const response = await api.login(email.trim().toLowerCase(), password);

            if (response.success && response.data) {
                setAuth(response.data.user, response.data.token);
                router.replace('/(tabs)');
            }
        } catch (error: any) {
            const message = error.response?.data?.error?.message || 'Erreur de connexion';
            Alert.alert('Erreur', message);
        } finally {
            setLoading(false);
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
                    style={[styles.logoContainer, { paddingTop: insets.top + Spacing[8] }]}
                >
                    <Text style={styles.logo}>VELORA</Text>
                    <Text style={styles.tagline}>Mode & Élégance</Text>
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
                        <Text style={styles.title}>Connexion</Text>
                        <Text style={styles.subtitle}>
                            Bienvenue ! Connectez-vous pour continuer
                        </Text>

                        <View style={styles.form}>
                            <Input
                                label="Email"
                                value={email}
                                onChangeText={(text) => {
                                    setEmail(text);
                                    if (errors.email) setErrors({ ...errors, email: undefined });
                                }}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                error={errors.email}
                                leftIcon="mail-outline"
                            />

                            <Input
                                label="Mot de passe"
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text);
                                    if (errors.password) setErrors({ ...errors, password: undefined });
                                }}
                                secureTextEntry
                                error={errors.password}
                                leftIcon="lock-closed-outline"
                            />

                            <TouchableOpacity style={styles.forgotPassword}>
                                <Text style={styles.forgotPasswordText}>Mot de passe oublié ?</Text>
                            </TouchableOpacity>

                            <Button
                                title="Se connecter"
                                onPress={handleLogin}
                                loading={loading}
                                variant="gold"
                                size="lg"
                                fullWidth
                                style={styles.loginButton}
                            />
                        </View>

                        <View style={styles.divider}>
                            <View style={styles.dividerLine} />
                            <Text style={styles.dividerText}>ou</Text>
                            <View style={styles.dividerLine} />
                        </View>

                        <View style={styles.socialButtons}>
                            <TouchableOpacity style={styles.socialButton}>
                                <Image
                                    source={{ uri: 'https://www.google.com/favicon.ico' }}
                                    style={styles.socialIcon}
                                />
                                <Text style={styles.socialButtonText}>Google</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.socialButton}>
                                <Image
                                    source={{ uri: 'https://www.apple.com/favicon.ico' }}
                                    style={styles.socialIcon}
                                />
                                <Text style={styles.socialButtonText}>Apple</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>

                    <Animated.View entering={FadeIn.delay(400)} style={styles.footer}>
                        <Text style={styles.footerText}>Pas encore de compte ?</Text>
                        <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                            <Text style={styles.footerLink}>S'inscrire</Text>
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
        height: 220,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logo: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: 42,
        color: Colors.secondary.DEFAULT,
        letterSpacing: Typography.letterSpacing.widest,
    },
    tagline: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.accent.light,
        marginTop: Spacing[1],
        letterSpacing: Typography.letterSpacing.wide,
    },
    keyboardView: {
        flex: 1,
        marginTop: -Spacing[10],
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
        marginBottom: Spacing[6],
    },
    form: {
        gap: Spacing[1],
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginTop: Spacing[1],
        marginBottom: Spacing[4],
    },
    forgotPasswordText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
    },
    loginButton: {
        marginTop: Spacing[2],
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: Spacing[5],
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.neutral[200],
    },
    dividerText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.tertiary,
        marginHorizontal: Spacing[4],
    },
    socialButtons: {
        flexDirection: 'row',
        gap: Spacing[3],
    },
    socialButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing[3],
        borderRadius: BorderRadius.xl,
        borderWidth: 1,
        borderColor: Colors.neutral[300],
        gap: Spacing[2],
    },
    socialIcon: {
        width: 20,
        height: 20,
    },
    socialButtonText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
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
