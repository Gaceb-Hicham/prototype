/**
 * VELORA - Button Component
 * Elegant, luxurious button styles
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
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '@/constants';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    fullWidth = false,
    icon,
    iconPosition = 'left',
    style,
    textStyle,
}) => {
    const isDisabled = disabled || loading;

    const getButtonStyle = (): ViewStyle[] => {
        const base: ViewStyle[] = [
            styles.base,
            styles[`size_${size}`],
            fullWidth && styles.fullWidth,
        ];

        if (variant === 'outline') {
            base.push(styles.outline);
        } else if (variant === 'ghost') {
            base.push(styles.ghost);
        }

        if (isDisabled) {
            base.push(styles.disabled);
        }

        return base.filter(Boolean) as ViewStyle[];
    };

    const getTextColor = (): string => {
        if (isDisabled) return Colors.neutral[400];
        switch (variant) {
            case 'outline':
            case 'ghost':
                return Colors.primary.DEFAULT;
            case 'gold':
                return Colors.primary.DEFAULT;
            default:
                return Colors.white;
        }
    };

    const renderContent = () => (
        <>
            {loading ? (
                <ActivityIndicator color={getTextColor()} size="small" />
            ) : (
                <>
                    {icon && iconPosition === 'left' && icon}
                    <Text
                        style={[
                            styles.text,
                            styles[`text_${size}`],
                            { color: getTextColor() },
                            icon && iconPosition === 'left' && styles.textWithIconLeft,
                            icon && iconPosition === 'right' && styles.textWithIconRight,
                            textStyle,
                        ]}
                    >
                        {title}
                    </Text>
                    {icon && iconPosition === 'right' && icon}
                </>
            )}
        </>
    );

    // Gold variant uses gradient
    if (variant === 'gold' && !isDisabled) {
        return (
            <TouchableOpacity
                onPress={onPress}
                disabled={isDisabled}
                activeOpacity={0.8}
                style={[...getButtonStyle(), style]}
            >
                <LinearGradient
                    colors={[Colors.secondary.light, Colors.secondary.DEFAULT, Colors.secondary.dark]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.gradient, styles[`size_${size}`]]}
                >
                    {renderContent()}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    // Primary variant uses gradient
    if (variant === 'primary' && !isDisabled) {
        return (
            <TouchableOpacity
                onPress={onPress}
                disabled={isDisabled}
                activeOpacity={0.8}
                style={[...getButtonStyle(), Shadows.md, style]}
            >
                <LinearGradient
                    colors={[Colors.primary.light, Colors.primary.DEFAULT]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[styles.gradient, styles[`size_${size}`]]}
                >
                    {renderContent()}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isDisabled}
            activeOpacity={0.7}
            style={[
                ...getButtonStyle(),
                variant === 'secondary' && styles.secondary,
                style,
            ]}
        >
            {renderContent()}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    base: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
    },
    gradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    fullWidth: {
        width: '100%',
    },

    // Sizes
    size_sm: {
        height: 36,
        paddingHorizontal: Spacing[4],
    },
    size_md: {
        height: 48,
        paddingHorizontal: Spacing[6],
    },
    size_lg: {
        height: 56,
        paddingHorizontal: Spacing[8],
    },

    // Variants
    secondary: {
        backgroundColor: Colors.accent.DEFAULT,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: Colors.primary.DEFAULT,
    },
    ghost: {
        backgroundColor: 'transparent',
    },
    disabled: {
        backgroundColor: Colors.neutral[200],
        borderColor: Colors.neutral[200],
    },

    // Text
    text: {
        fontFamily: Typography.fontFamily.sansSemiBold,
        letterSpacing: Typography.letterSpacing.wide,
    },
    text_sm: {
        fontSize: Typography.fontSize.sm,
    },
    text_md: {
        fontSize: Typography.fontSize.base,
    },
    text_lg: {
        fontSize: Typography.fontSize.md,
    },
    textWithIconLeft: {
        marginLeft: Spacing[2],
    },
    textWithIconRight: {
        marginRight: Spacing[2],
    },
});
