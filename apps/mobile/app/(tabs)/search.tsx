/**
 * VELORA - Search Screen
 * Product search with filters
 */

import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    Keyboard,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { ProductCard } from '@/components';
import type { Product } from '@/types';

const MOCK_RESULTS: Product[] = [
    { id: '1', name: 'Robe Soirée Élégante', slug: 'robe-soiree', description: '', categoryId: '1', brand: 'Zara', isActive: true, createdAt: '', images: [{ id: '1', url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400', isPrimary: true, sortOrder: 0 }] },
    { id: '2', name: 'Sac Cuir Premium', slug: 'sac-cuir', description: '', categoryId: '2', brand: 'Michael Kors', isActive: true, createdAt: '', images: [{ id: '2', url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', isPrimary: true, sortOrder: 0 }] },
    { id: '3', name: 'Parfum Rose Intense', slug: 'parfum-rose', description: '', categoryId: '3', brand: 'Dior', isActive: true, createdAt: '', images: [{ id: '3', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400', isPrimary: true, sortOrder: 0 }] },
    { id: '4', name: 'Collier Perles Fines', slug: 'collier-perles', description: '', categoryId: '4', brand: 'Swarovski', isActive: true, createdAt: '', images: [{ id: '4', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400', isPrimary: true, sortOrder: 0 }] },
];

const POPULAR_SEARCHES = ['Robes', 'Sacs', 'Parfums', 'Bijoux', 'Chaussures'];

export default function SearchScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { category } = useLocalSearchParams<{ category?: string }>();
    const [query, setQuery] = useState('');
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = () => {
        if (query.trim()) {
            Keyboard.dismiss();
            setHasSearched(true);
        }
    };

    const handleProductPress = (product: Product) => {
        router.push(`/product/${product.id}`);
    };

    const handlePopularSearch = (term: string) => {
        setQuery(term);
        setHasSearched(true);
    };

    const renderProduct = ({ item, index }: { item: Product; index: number }) => (
        <ProductCard
            product={item}
            showPrice={false}
            onPress={() => handleProductPress(item)}
            index={index}
        />
    );

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Search Header */}
            <Animated.View entering={FadeIn} style={styles.header}>
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color={Colors.text.secondary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher produits, marques..."
                        placeholderTextColor={Colors.text.tertiary}
                        value={query}
                        onChangeText={setQuery}
                        onSubmitEditing={handleSearch}
                        returnKeyType="search"
                        autoCapitalize="none"
                    />
                    {query.length > 0 && (
                        <TouchableOpacity onPress={() => { setQuery(''); setHasSearched(false); }}>
                            <Ionicons name="close-circle" size={20} color={Colors.text.tertiary} />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Filter Button */}
                <TouchableOpacity style={styles.filterButton}>
                    <Ionicons name="options-outline" size={22} color={Colors.primary.DEFAULT} />
                </TouchableOpacity>
            </Animated.View>

            {!hasSearched ? (
                /* Initial State - Popular Searches */
                <View style={styles.suggestionsContainer}>
                    <Text style={styles.suggestionsTitle}>Recherches populaires</Text>
                    <View style={styles.tagsContainer}>
                        {POPULAR_SEARCHES.map((term, index) => (
                            <TouchableOpacity
                                key={term}
                                style={styles.tag}
                                onPress={() => handlePopularSearch(term)}
                            >
                                <Text style={styles.tagText}>{term}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            ) : (
                /* Search Results */
                <FlatList
                    data={MOCK_RESULTS}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    columnWrapperStyle={styles.row}
                    contentContainerStyle={styles.resultsContainer}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderProduct}
                    ListHeaderComponent={
                        <Text style={styles.resultsCount}>
                            {MOCK_RESULTS.length} résultats pour "{query}"
                        </Text>
                    }
                    ListFooterComponent={<View style={{ height: 100 }} />}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing[6],
        paddingVertical: Spacing[3],
        gap: Spacing[3],
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.xl,
        paddingHorizontal: Spacing[4],
        height: 50,
        gap: Spacing[2],
        ...Shadows.sm,
    },
    searchInput: {
        flex: 1,
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
    },
    filterButton: {
        width: 50,
        height: 50,
        borderRadius: BorderRadius.xl,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadows.sm,
    },
    suggestionsContainer: {
        paddingHorizontal: Spacing[6],
        paddingTop: Spacing[4],
    },
    suggestionsTitle: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        fontSize: Typography.fontSize.md,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[4],
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing[2],
    },
    tag: {
        backgroundColor: Colors.accent.light,
        paddingHorizontal: Spacing[4],
        paddingVertical: Spacing[2],
        borderRadius: BorderRadius.full,
    },
    tagText: {
        fontFamily: Typography.fontFamily.sansMedium,
        fontSize: Typography.fontSize.sm,
        color: Colors.primary.DEFAULT,
    },
    resultsContainer: {
        paddingHorizontal: Spacing[6],
        paddingTop: Spacing[2],
    },
    resultsCount: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginBottom: Spacing[4],
    },
    row: {
        justifyContent: 'space-between',
    },
});
