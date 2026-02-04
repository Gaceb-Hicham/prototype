/**
 * VELORA - CategoryCard Component
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';
import type { Category } from '@/types';

const { width } = Dimensions.get('window');

interface CategoryCardProps {
    category: Category;
    onPress: () => void;
    size?: 'small' | 'medium' | 'large';
    index?: number;
    style?: ViewStyle | ViewStyle[];
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
    category,
    onPress,
    size = 'medium',
    index = 0,
    style,
}) => {
    const getCardDimensions = () => {
        switch (size) {
            case 'small':
                return { width: 100, height: 120 };
            case 'large':
                return { width: width - Spacing[6] * 2, height: 180 };
            default:
                return { width: (width - Spacing[6] * 3) / 2, height: 140 };
        }
    };

    const dimensions = getCardDimensions();
    const imageUrl = category.imageUrl || 'https://via.placeholder.com/300';

    return (
        <Animated.View entering={FadeInRight.delay(index * 100).springify()}>
            <TouchableOpacity
                style={[styles.container, { width: dimensions.width, height: dimensions.height }]}
                onPress={onPress}
                activeOpacity={0.9}
            >
                <Image
                    source={{ uri: imageUrl }}
                    style={styles.image}
                    contentFit="cover"
                    transition={200}
                />
                <LinearGradient
                    colors={['transparent', 'rgba(26, 26, 46, 0.8)']}
                    style={styles.gradient}
                />

                {/* Accent Line */}
                <View style={styles.accentLine} />

                {/* Content */}
                <View style={styles.content}>
                    <Text style={[styles.name, size === 'small' && styles.nameSmall]}>
                        {category.name}
                    </Text>
                    {category.productCount !== undefined && size !== 'small' && (
                        <Text style={styles.count}>
                            {category.productCount} articles
                        </Text>
                    )}
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        marginRight: Spacing[3],
        ...Shadows.md,
    },
    image: {
        ...StyleSheet.absoluteFillObject,
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
    },
    accentLine: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 3,
        backgroundColor: Colors.secondary.DEFAULT,
    },
    content: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: Spacing[3],
    },
    name: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.white,
    },
    nameSmall: {
        fontSize: Typography.fontSize.sm,
    },
    count: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.xs,
        color: Colors.accent.light,
        marginTop: Spacing[1],
    },
});

export default CategoryCard;
