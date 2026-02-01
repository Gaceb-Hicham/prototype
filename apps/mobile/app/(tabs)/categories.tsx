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
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Colors, Typography, Spacing } from '@/constants';
import { CategoryCard } from '@/components';
import type { Category } from '@/types';

const CATEGORIES: Category[] = [
    { id: '1', name: 'Robes', nameAr: 'فساتين', slug: 'robes', sortOrder: 1, imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600', productCount: 245 },
    { id: '2', name: 'Tops & Blouses', nameAr: 'بلوزات', slug: 'tops', sortOrder: 2, imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600', productCount: 189 },
    { id: '3', name: 'Pantalons', nameAr: 'سراويل', slug: 'pantalons', sortOrder: 3, imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600', productCount: 156 },
    { id: '4', name: 'Jupes', nameAr: 'تنورات', slug: 'jupes', sortOrder: 4, imageUrl: 'https://images.unsplash.com/photo-1583496661160-fb5886a0edd5?w=600', productCount: 98 },
    { id: '5', name: 'Manteaux', nameAr: 'معاطف', slug: 'manteaux', sortOrder: 5, imageUrl: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600', productCount: 67 },
    { id: '6', name: 'Sacs à main', nameAr: 'حقائب', slug: 'sacs', sortOrder: 6, imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600', productCount: 134 },
    { id: '7', name: 'Bijoux', nameAr: 'مجوهرات', slug: 'bijoux', sortOrder: 7, imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600', productCount: 212 },
    { id: '8', name: 'Parfums', nameAr: 'عطور', slug: 'parfums', sortOrder: 8, imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600', productCount: 89 },
    { id: '9', name: 'Chaussures', nameAr: 'أحذية', slug: 'chaussures', sortOrder: 9, imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600', productCount: 178 },
    { id: '10', name: 'Accessoires', nameAr: 'إكسسوارات', slug: 'accessoires', sortOrder: 10, imageUrl: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600', productCount: 145 },
    { id: '11', name: 'Lingerie', nameAr: 'ملابس داخلية', slug: 'lingerie', sortOrder: 11, imageUrl: 'https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?w=600', productCount: 76 },
    { id: '12', name: 'Enfants', nameAr: 'أطفال', slug: 'enfants', sortOrder: 12, imageUrl: 'https://images.unsplash.com/photo-1522771930-78b353175655?w=600', productCount: 198 },
];

export default function CategoriesScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const handleCategoryPress = (category: Category) => {
        router.push(`/search?category=${category.id}`);
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <Animated.View entering={FadeIn.delay(100)} style={styles.header}>
                <Text style={styles.title}>Catégories</Text>
                <Text style={styles.subtitle}>Explorez notre collection</Text>
            </Animated.View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
            >
                {/* Featured Category */}
                <Animated.View entering={FadeInDown.delay(200)}>
                    <CategoryCard
                        category={CATEGORIES[0]}
                        onPress={() => handleCategoryPress(CATEGORIES[0])}
                        size="large"
                        index={0}
                    />
                </Animated.View>

                {/* Grid of Categories */}
                <View style={styles.grid}>
                    {CATEGORIES.slice(1).map((category, index) => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                            onPress={() => handleCategoryPress(category)}
                            size="medium"
                            index={index + 1}
                        />
                    ))}
                </View>

                {/* Bottom Spacing */}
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
    title: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize['3xl'],
        color: Colors.primary.DEFAULT,
    },
    subtitle: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
    },
    content: {
        paddingHorizontal: Spacing[6],
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: Spacing[3],
    },
});
