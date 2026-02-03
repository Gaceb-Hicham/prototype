/**
 * VELORA - Register Screen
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
import { api, mockRegister } from '@/services';

interface Styles {
    container: ViewStyle;
    content: ViewStyle;
    backButton: ViewStyle;
    logo: TextStyle;
    subtitle: TextStyle;
    form: ViewStyle;
    error: TextStyle;
    registerButton: ViewStyle;
    loginContainer: ViewStyle;
    loginText: TextStyle;
    loginLink: TextStyle;
}

export default function RegisterScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { login, setLoading, isLoading } = useAuthStore();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = async () => {
        if (!fullName || !email || !password || !confirmPassword) {
            setError('Veuillez remplir tous les champs');
            return;
        }

        if (password !== confirmPassword) {
            setError('Les mots de passe ne correspondent pas');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Try API first
            const response = await api.register({ email, password, fullName });
            if (response.success && response.data) {
                login(response.data.user, response.data.token);
                router.replace('/(tabs)');
                return;
            }
            throw new Error(response.message || "Erreur d'inscription");
        } catch (err: any) {
            // If API unavailable, use mock registration for demo
            console.warn('API unavailable, using mock registration:', err.message);

            await new Promise(resolve => setTimeout(resolve, 500));

            const mockResult = mockRegister({ email, fullName });
            login(mockResult.user, mockResult.token);
            router.replace('/(tabs)');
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
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color={Colors.primary.DEFAULT} />
                </TouchableOpacity>

                <Text style={styles.logo}>{APP_CONFIG.NAME}</Text>
                <Text style={styles.subtitle}>Créez votre compte</Text>

                <View style={styles.form}>
                    <Input
                        label="Nom complet"
                        value={fullName}
                        onChangeText={setFullName}
                        placeholder="Jean Dupont"
                    />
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
                    <Input
                        label="Confirmer le mot de passe"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        placeholder="••••••••"
                        secureTextEntry
                    />

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <Button
                        title={isLoading ? "Inscription..." : "S'inscrire"}
                        onPress={handleRegister}
                        variant="primary"
                        fullWidth
                        disabled={isLoading}
                        style={styles.registerButton}
                    />
                </View>

                <View style={styles.loginContainer}>
                    <Text style={styles.loginText}>Déjà un compte ?</Text>
                    <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                        <Text style={styles.loginLink}> Se connecter</Text>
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
    registerButton: {
        marginTop: Spacing[4],
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 'auto',
        paddingVertical: Spacing[6],
    },
    loginText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
    },
    loginLink: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.base,
        color: Colors.secondary.DEFAULT,
    },
});
