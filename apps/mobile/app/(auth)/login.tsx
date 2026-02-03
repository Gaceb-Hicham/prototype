/**
 * VELORA - Login Screen
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, APP_CONFIG } from '@/constants';
import { Input, Button } from '@/components';
import { useAuthStore } from '@/stores';
import { api, mockLogin } from '@/services';

interface Styles {
    container: ViewStyle;
    content: ViewStyle;
    backButton: ViewStyle;
    logo: TextStyle;
    subtitle: TextStyle;
    form: ViewStyle;
    error: TextStyle;
    loginButton: ViewStyle;
    forgotPassword: ViewStyle;
    forgotPasswordText: TextStyle;
    registerContainer: ViewStyle;
    registerText: TextStyle;
    registerLink: TextStyle;
}

export default function LoginScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { login, setLoading, isLoading } = useAuthStore();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        if (!email || !password) {
            setError('Veuillez remplir tous les champs');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Try API first
            const response = await api.login(email, password);
            if (response.success && response.data) {
                login(response.data.user, response.data.token);
                router.replace('/(tabs)');
                return;
            }
            throw new Error(response.message || 'Erreur de connexion');
        } catch (err: any) {
            // If API is unavailable, use mock login for demo
            console.warn('API unavailable, using mock login:', err.message);

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 500));

            const mockResult = mockLogin(email, password);
            if (mockResult) {
                login(mockResult.user, mockResult.token);
                router.replace('/(tabs)');
            } else {
                setError('Email ou mot de passe incorrect');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing[8] }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Back Button */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color={Colors.primary.DEFAULT} />
                </TouchableOpacity>

                {/* Logo */}
                <Text style={styles.logo}>{APP_CONFIG.NAME}</Text>
                <Text style={styles.subtitle}>Connectez-vous à votre compte</Text>

                {/* Form */}
                <View style={styles.form}>
                    <Input
                        label="Email"
                        value={email}
                        onChangeText={setEmail}
                        placeholder="votre@email.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <Input
                        label="Mot de passe"
                        value={password}
                        onChangeText={setPassword}
                        placeholder="••••••••"
                        secureTextEntry
                    />

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <Button
                        title={isLoading ? "Connexion..." : "Se connecter"}
                        onPress={handleLogin}
                        variant="primary"
                        fullWidth
                        disabled={isLoading}
                        style={styles.loginButton}
                    />

                    <TouchableOpacity style={styles.forgotPassword}>
                        <Text style={styles.forgotPasswordText}>Mot de passe oublié ?</Text>
                    </TouchableOpacity>
                </View>

                {/* Register Link */}
                <View style={styles.registerContainer}>
                    <Text style={styles.registerText}>Pas encore de compte ?</Text>
                    <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                        <Text style={styles.registerLink}> S'inscrire</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create<Styles>({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: Spacing[6],
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Spacing[8],
    },
    logo: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['4xl'],
        color: Colors.primary.DEFAULT,
        letterSpacing: Typography.letterSpacing.wider,
    },
    subtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        marginTop: Spacing[2],
        marginBottom: Spacing[8],
    },
    form: {
        gap: Spacing[4],
    },
    error: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.error.DEFAULT,
        textAlign: 'center',
    },
    loginButton: {
        marginTop: Spacing[4],
    },
    forgotPassword: {
        alignItems: 'center',
        marginTop: Spacing[2],
    },
    forgotPasswordText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.secondary.DEFAULT,
    },
    registerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 'auto',
        paddingVertical: Spacing[6],
    },
    registerText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
    },
    registerLink: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.secondary.DEFAULT,
    },
});
