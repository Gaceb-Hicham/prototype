/**
 * VELORA - Shop Layout
 * Shop owner dashboard navigation
 */

import { Stack } from 'expo-router';
import { Colors } from '@/constants';

export default function ShopLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    backgroundColor: Colors.background.primary,
                },
            }}
        >
            <Stack.Screen name="dashboard" />
        </Stack>
    );
}
