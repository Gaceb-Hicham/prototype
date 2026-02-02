/**
 * VELORA - Root Layout
 * Minimal, stable entry point
 */

import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Text } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Prevent auto-hide - wrap in try-catch to prevent crash
try {
    SplashScreen.preventAutoHideAsync();
} catch (e) {
    console.warn('SplashScreen.preventAutoHideAsync failed:', e);
}

export default function RootLayout() {
    const [isReady, setIsReady] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const init = async () => {
            try {
                // Minimal initialization delay
                await new Promise(resolve => setTimeout(resolve, 100));

                if (isMounted) {
                    setIsReady(true);
                }
            } catch (e) {
                console.error('Init error:', e);
                if (isMounted) {
                    setError(String(e));
                    setIsReady(true); // Still set ready to hide splash
                }
            }
        };

        init();

        return () => {
            isMounted = false;
        };
    }, []);

    useEffect(() => {
        if (isReady) {
            // Hide splash screen
            SplashScreen.hideAsync().catch((e) => {
                console.warn('SplashScreen.hideAsync failed:', e);
            });
        }
    }, [isReady]);

    // Show nothing while loading - native splash is visible
    if (!isReady) {
        return null;
    }

    // Show error if something went wrong
    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Erreur: {error}</Text>
            </View>
        );
    }

    return (
        <SafeAreaProvider>
            <GestureHandlerRootView style={styles.container}>
                <StatusBar style="auto" />
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen name="(auth)" />
                    <Stack.Screen name="(shop)" />
                    <Stack.Screen name="product/[id]" />
                </Stack>
            </GestureHandlerRootView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1A1A2E',
        padding: 20,
    },
    errorText: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center',
    },
});
