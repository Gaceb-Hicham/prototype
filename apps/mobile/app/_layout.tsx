/**
 * VELORA - Root Layout
 * Robust splash screen handling with safety timeout
 */

import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Keep splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync().catch(() => {
    // Ignore - splash screen might already be hidden
});

export default function RootLayout() {
    const [appIsReady, setAppIsReady] = useState(false);

    // Prepare the app
    useEffect(() => {
        async function prepare() {
            try {
                // Small delay to ensure everything is loaded
                await new Promise(resolve => setTimeout(resolve, 500));
            } catch (e) {
                console.warn('Preparation failed:', e);
            } finally {
                // Tell the application to render
                setAppIsReady(true);
            }
        }

        prepare();
    }, []);

    // Hide splash screen when app is ready - NO dependency on onLayout
    useEffect(() => {
        if (appIsReady) {
            SplashScreen.hideAsync().catch((e) => {
                console.warn('Failed to hide splash screen:', e);
            });
        }
    }, [appIsReady]);

    // Safety timeout: force hide splash after 5 seconds no matter what
    useEffect(() => {
        const timeout = setTimeout(() => {
            SplashScreen.hideAsync().catch(() => { });
        }, 5000);
        return () => clearTimeout(timeout);
    }, []);

    if (!appIsReady) {
        return null;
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
                    <Stack.Screen name="checkout" />
                </Stack>
            </GestureHandlerRootView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
