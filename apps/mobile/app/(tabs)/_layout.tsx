/**
 * VELORA - Tabs Layout
 * Bottom tab navigation with elegant icons
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '@/constants';
import { useCartStore } from '@/stores';

type IconName = keyof typeof Ionicons.glyphMap;

interface TabBarIconProps {
    focused: boolean;
    iconName: IconName;
    iconNameFocused: IconName;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ focused, iconName, iconNameFocused }) => (
    <Ionicons
        name={focused ? iconNameFocused : iconName}
        size={24}
        color={focused ? Colors.secondary.DEFAULT : Colors.text.secondary}
    />
);

export default function TabsLayout() {
    const cartItemCount = useCartStore((state) => state.itemCount);

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: Colors.secondary.DEFAULT,
                tabBarInactiveTintColor: Colors.text.secondary,
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarItemStyle: styles.tabBarItem,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Accueil',
                    tabBarIcon: ({ focused }) => (
                        <TabBarIcon
                            focused={focused}
                            iconName="home-outline"
                            iconNameFocused="home"
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="categories"
                options={{
                    title: 'Catégories',
                    tabBarIcon: ({ focused }) => (
                        <TabBarIcon
                            focused={focused}
                            iconName="grid-outline"
                            iconNameFocused="grid"
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Recherche',
                    tabBarIcon: ({ focused }) => (
                        <TabBarIcon
                            focused={focused}
                            iconName="search-outline"
                            iconNameFocused="search"
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: 'Panier',
                    tabBarIcon: ({ focused }) => (
                        <View>
                            <TabBarIcon
                                focused={focused}
                                iconName="bag-outline"
                                iconNameFocused="bag"
                            />
                            {cartItemCount > 0 && (
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>
                                        {cartItemCount > 9 ? '9+' : cartItemCount}
                                    </Text>
                                </View>
                            )}
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profil',
                    tabBarIcon: ({ focused }) => (
                        <TabBarIcon
                            focused={focused}
                            iconName="person-outline"
                            iconNameFocused="person"
                        />
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: Colors.white,
        borderTopWidth: 0,
        elevation: 20,
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        height: 85,
        paddingBottom: Spacing[6],
        paddingTop: Spacing[2],
    },
    tabBarLabel: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.xs,
        marginTop: Spacing[1],
    },
    tabBarItem: {
        paddingTop: Spacing[1],
    },
    badge: {
        position: 'absolute',
        top: -4,
        right: -8,
        backgroundColor: Colors.secondary.DEFAULT,
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },
    badgeText: {
        fontFamily: Typography.fontFamily.sansBold,
        fontSize: 10,
        color: Colors.primary.DEFAULT,
    },
});
