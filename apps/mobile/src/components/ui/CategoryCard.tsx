/**
 * VELORA - CategoryCard Component
 * Elegant category display with gradient overlay
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '@/constants';
import type { Category } from '@/types';

const { width } = Dimensions.get('window');

type CardSize = 'small' | 'medium' | 'large';

interface CategoryCardProps {
    category: Category;
    onPress: () => void;
    size?: CardSize;
    index?: number;
}

const getCardDimensions = (size: CardSize) => {
    switch (size) {
        case 'small':
            return { width: 100, height: 120 };
        case 'large':
            return { width: width - Spacing[6] * 2, height: 180 };
        default:
            return { width: (width - Spacing[6] * 3) / 2, height: 140 };
    }
};

export const CategoryCard: React.FC<CategoryCardProps> = ({
    category,
    onPress,
    size = 'medium',
    index = 0,
}) => {
    const dimensions = getCardDimensions(size);

    return (
        <Animated.View
            entering={FadeInRight.delay(index * 80).springify()}
            style={[styles.container, { width: dimensions.width }]}
        >
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.9}
                style={[styles.touchable, { height: dimensions.height }]}
            >
                <Image
                    source={{ uri: category.imageUrl }}
                    style={styles.image}
                    contentFit="cover"
                    transition={300}
                />

                <LinearGradient
                    colors={['transparent', 'rgba(26, 26, 46, 0.8)']}
                    style={styles.gradient}
                />

                <View style={styles.content}>
                    <Text style={[styles.name, size === 'small' && styles.nameSmall]}>
                        {category.name}
                    </Text>
                    {category.productCount !== undefined && size !== 'small' && (
                        <Text style={styles.count}>
                            {category.productCount} produits
                        </Text>
                    )}
                </View>

                {/* Gold accent line */}
                <View style={styles.accentLine} />
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginRight: Spacing[3],
        marginBottom: Spacing[3],
        ...Shadows.lg,
    },
    touchable: {
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        position: 'relative',
    },
    image: {
        ...StyleSheet.absoluteFillObject,
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
    },
    content: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: Spacing[4],
    },
    name: {
        fontFamily: Typography.fontFamily.serifBold,
        fontSize: Typography.fontSize.lg,
        color: Colors.white,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    nameSmall: {
        fontSize: Typography.fontSize.base,
    },
    count: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.accent.light,
        marginTop: Spacing[1],
    },
    accentLine: {
        position: 'absolute',
        bottom: 0,
        left: Spacing[4],
        right: Spacing[4],
        height: 2,
        backgroundColor: Colors.secondary.DEFAULT,
        borderRadius: BorderRadius.full,
    },
});
