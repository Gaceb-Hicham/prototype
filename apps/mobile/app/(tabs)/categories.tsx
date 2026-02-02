/**
 * VELORA - Categories Screen
 * Browse all product categories
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants';
import { CategoryCard } from '@/components';
import { useProductsStore } from '@/stores';
import type { Category } from '@/types';

const { width } = Dimensions.get('window');

// Mock data - same as home for consistency
const MOCK_CATEGORIES: Category[] = [
    { id: '1', name: 'Robes', slug: 'robes', sortOrder: 1, imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400', productCount: 128 },
    { id: '2', name: 'Sacs', slug: 'sacs', sortOrder: 2, imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', productCount: 85 },
    { id: '3', name: 'Parfums', slug: 'parfums', sortOrder: 3, imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400', productCount: 64 },
    { id: '4', name: 'Bijoux', slug: 'bijoux', sortOrder: 4, imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400', productCount: 156 },
    { id: '5', name: 'Chaussures', slug: 'chaussures', sortOrder: 5, imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400', productCount: 92 },
    { id: '6', name: 'Montres', slug: 'montres', sortOrder: 6, imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400', productCount: 48 },
    { id: '7', name: 'Lunettes', slug: 'lunettes', sortOrder: 7, imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400', productCount: 67 },
    { id: '8', name: 'Accessoires', slug: 'accessoires', sortOrder: 8, imageUrl: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400', productCount: 234 },
];

export default function CategoriesScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { selectedCategory, setSelectedCategory } = useProductsStore();

    const handleCategoryPress = (category: Category) => {
        setSelectedCategory(category);
        // Navigate to products filtered by category
        // For now, we'll show a filtered view or navigate to search
        router.push(`/product/1`); // Placeholder - would go to category products page
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Catégories</Text>
                    <Text style={styles.headerSubtitle}>
                        Explorez notre collection
                    </Text>
                </View>

                {/* Selected Category Indicator */}
                {selectedCategory && (
                    <View style={styles.selectedBanner}>
                        <Text style={styles.selectedText}>
                            Sélectionné: {selectedCategory.name}
                        </Text>
                    </View>
                )}

                {/* Categories Grid */}
                <View style={styles.categoriesGrid}>
                    {MOCK_CATEGORIES.map((category, index) => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                            onPress={() => handleCategoryPress(category)}
                            size="medium"
                            index={index}
                        />
                    ))}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    header: {
        paddingHorizontal: Spacing[6],
        paddingVertical: Spacing[4],
    },
    headerTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['2xl'],
        color: Colors.primary.DEFAULT,
    },
    headerSubtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    selectedBanner: {
        backgroundColor: Colors.secondary.light,
        paddingHorizontal: Spacing[6],
        paddingVertical: Spacing[3],
        marginBottom: Spacing[4],
    },
    selectedText: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.sm,
        color: Colors.primary.DEFAULT,
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing[6],
        justifyContent: 'space-between',
    },
});
