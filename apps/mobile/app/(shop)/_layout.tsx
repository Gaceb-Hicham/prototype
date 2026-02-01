/**
 * VELORA - Shop Dashboard Layout
 */

import { Stack } from 'expo-router';
import { Colors, Typography, Spacing } from '@/constants';

export default function ShopLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: Colors.primary.DEFAULT,
                },
                headerTintColor: Colors.white,
                headerTitleStyle: {
                    fontFamily: Typography.fontFamily.sansSemiBold,
                },
                contentStyle: {
                    backgroundColor: Colors.background.primary,
                },
            }}
        >
            <Stack.Screen
                name="dashboard"
                options={{ title: 'Tableau de bord' }}
            />
            <Stack.Screen
                name="products"
                options={{ title: 'Mes produits' }}
            />
            <Stack.Screen
                name="orders"
                options={{ title: 'Commandes' }}
            />
            <Stack.Screen
                name="analytics"
                options={{ title: 'Statistiques' }}
            />
        </Stack>
    );
}
