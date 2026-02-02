/**
 * VELORA - Button Component
 */

import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '@/constants';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'gold' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
    disabled?: boolean;
    loading?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    loading = false,
    style,
    textStyle,
}) => {
    const getButtonStyle = (): ViewStyle => {
        const baseStyle: ViewStyle = {
            borderRadius: BorderRadius.xl,
            alignItems: 'center',
            justifyContent: 'center',
        };

        // Size styles
        switch (size) {
            case 'sm':
                baseStyle.paddingVertical = Spacing[2];
                baseStyle.paddingHorizontal = Spacing[4];
                break;
            case 'lg':
                baseStyle.paddingVertical = Spacing[5];
                baseStyle.paddingHorizontal = Spacing[8];
                break;
            default:
                baseStyle.paddingVertical = Spacing[4];
                baseStyle.paddingHorizontal = Spacing[6];
        }

        // Variant styles
        switch (variant) {
            case 'primary':
                baseStyle.backgroundColor = Colors.primary.DEFAULT;
                break;
            case 'secondary':
                baseStyle.backgroundColor = Colors.secondary.DEFAULT;
                break;
            case 'gold':
                baseStyle.backgroundColor = Colors.secondary.DEFAULT;
                Object.assign(baseStyle, Shadows.gold);
                break;
            case 'outline':
                baseStyle.backgroundColor = 'transparent';
                baseStyle.borderWidth = 1.5;
                baseStyle.borderColor = Colors.primary.DEFAULT;
                break;
            case 'ghost':
                baseStyle.backgroundColor = 'transparent';
                break;
        }

        if (disabled) {
            baseStyle.opacity = 0.5;
        }

        if (fullWidth) {
            baseStyle.width = '100%';
        }

        return baseStyle;
    };

    const getTextStyle = (): TextStyle => {
        const baseTextStyle: TextStyle = {
            fontFamily: Typography.fontFamily.sansSemiBold,
        };

        // Size styles
        switch (size) {
            case 'sm':
                baseTextStyle.fontSize = Typography.fontSize.sm;
                break;
            case 'lg':
                baseTextStyle.fontSize = Typography.fontSize.md;
                break;
            default:
                baseTextStyle.fontSize = Typography.fontSize.base;
        }

        // Variant text colors
        switch (variant) {
            case 'primary':
                baseTextStyle.color = Colors.white;
                break;
            case 'secondary':
            case 'gold':
                baseTextStyle.color = Colors.primary.DEFAULT;
                break;
            case 'outline':
            case 'ghost':
                baseTextStyle.color = Colors.primary.DEFAULT;
                break;
        }

        return baseTextStyle;
    };

    return (
        <TouchableOpacity
            style={[styles.button, getButtonStyle(), style]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.7}
        >
            {loading ? (
                <ActivityIndicator
                    color={variant === 'primary' ? Colors.white : Colors.primary.DEFAULT}
                    size="small"
                />
            ) : (
                <Text style={[getTextStyle(), textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
    },
});

export default Button;
