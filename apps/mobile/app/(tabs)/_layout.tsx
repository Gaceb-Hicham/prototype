/**
 * VELORA - Tabs Layout
 * Luxurious bottom tab navigation matching the original mockup
 */

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Shadows } from '@/constants';
import { View, StyleSheet } from 'react-native';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: Colors.secondary.DEFAULT, // Or doré #D4AF37
                tabBarInactiveTintColor: Colors.text.tertiary,
                tabBarStyle: {
                    backgroundColor: Colors.white,
                    borderTopColor: Colors.border.light,
                    borderTopWidth: 1,
                    paddingTop: 8,
                    paddingBottom: 8,
                    height: 65,
                    ...Shadows.sm,
                },
                tabBarLabelStyle: {
                    fontFamily: Typography.fontFamily.sans,
                    fontSize: 10,
                    fontWeight: '500',
                    letterSpacing: 0.5,
                    marginTop: 2,
                },
                tabBarIconStyle: {
                    marginBottom: -2,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, focused }) => (
                        <View style={focused && styles.activeIconContainer}>
                            <Ionicons
                                name={focused ? "home" : "home-outline"}
                                size={24}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="categories"
                options={{
                    title: 'Categories',
                    tabBarIcon: ({ color, focused }) => (
                        <View style={focused && styles.activeIconContainer}>
                            <Ionicons
                                name={focused ? "grid" : "grid-outline"}
                                size={24}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: 'Cart',
                    tabBarIcon: ({ color, focused }) => (
                        <View style={focused && styles.activeIconContainer}>
                            <Ionicons
                                name={focused ? "bag" : "bag-outline"}
                                size={24}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color, focused }) => (
                        <View style={focused && styles.activeIconContainer}>
                            <Ionicons
                                name={focused ? "person" : "person-outline"}
                                size={24}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    activeIconContainer: {
        // Subtle gold glow effect for active tab
    },
});
