/**
 * VELORA - Categories Screen
 * Browse all product categories
 */

import React, { useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import { CategoryCard, ProductCard } from '@/components';
import { useProductsStore } from '@/stores';
import { apiService, mockCategories, getMockProductsByCategory } from '@/services';
import type { Category, Product } from '@/types';

const { width } = Dimensions.get('window');

export default function CategoriesScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { selectedCategory, setSelectedCategory } = useProductsStore();
    const [categories, setCategories] = useState<Category[]>(mockCategories);
    const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch categories from local service
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await apiService.getCategories();
                if (data && data.length > 0) {
                    setCategories(data);
                }
            } catch (error) {
                console.warn('Service unavailable, using mock categories');
            } finally {
                setIsLoading(false);
            }
        };
        fetchCategories();
    }, []);

    // Fetch products when category is selected
    useEffect(() => {
        if (selectedCategory) {
            const fetchProducts = async () => {
                try {
                    const data = await apiService.getProductsByCategory(selectedCategory.id);
                    if (data && data.length > 0) {
                        setCategoryProducts(data);
                    } else {
                        // Fallback to mock products for this category
                        setCategoryProducts(getMockProductsByCategory(selectedCategory.id));
                    }
                } catch (error) {
                    // Fallback to mock products for this category
                    setCategoryProducts(getMockProductsByCategory(selectedCategory.id));
                }
            };
            fetchProducts();
        } else {
            setCategoryProducts([]);
        }
    }, [selectedCategory]);

    const handleCategoryPress = (category: Category) => {
        if (selectedCategory?.id === category.id) {
            // Deselect if same category is pressed
            setSelectedCategory(null);
        } else {
            setSelectedCategory(category);
        }
        // FIX: No longer navigating to /product/1 - we show products inline
    };

    const handleProductPress = (product: Product) => {
        router.push(`/product/${product.id}`);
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
                    <TouchableOpacity
                        style={styles.selectedBanner}
                        onPress={() => setSelectedCategory(null)}
                    >
                        <Text style={styles.selectedText}>
                            {selectedCategory.name}
                        </Text>
                        <Ionicons name="close-circle" size={20} color={Colors.primary.DEFAULT} />
                    </TouchableOpacity>
                )}

                {/* Products of Selected Category */}
                {selectedCategory && categoryProducts.length > 0 && (
                    <View style={styles.productsSection}>
                        <Text style={styles.productsSectionTitle}>
                            Produits dans {selectedCategory.name}
                        </Text>
                        <View style={styles.productsGrid}>
                            {categoryProducts.map((product, index) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    showPrice={false}
                                    onPress={() => handleProductPress(product)}
                                    index={index}
                                />
                            ))}
                        </View>
                    </View>
                )}

                {/* Categories Grid */}
                <View style={styles.categoriesGrid}>
                    {categories.map((category, index) => (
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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
    productsSection: {
        paddingHorizontal: Spacing[6],
        marginBottom: Spacing[6],
    },
    productsSectionTitle: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.primary.DEFAULT,
        marginBottom: Spacing[4],
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing[6],
        justifyContent: 'space-between',
    },
});
