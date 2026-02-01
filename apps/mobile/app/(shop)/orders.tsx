/**
 * VELORA - Shop Orders Management
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors, Typography, Spacing } from '@/constants';

export default function ShopOrdersScreen() {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Commandes</Text>
                <Text style={styles.subtitle}>Gestion des commandes à venir...</Text>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background.primary },
    content: { padding: Spacing[6] },
    title: { fontFamily: Typography.fontFamily.serifBold, fontSize: Typography.fontSize['2xl'], color: Colors.primary.DEFAULT },
    subtitle: { fontFamily: Typography.fontFamily.sans, fontSize: Typography.fontSize.base, color: Colors.text.secondary, marginTop: Spacing[2] },
});
