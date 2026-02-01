/**
 * VELORA - Input Component
 * Elegant text input with floating label
 */

import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInputProps,
    ViewStyle,
} from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    interpolate,
} from 'react-native-reanimated';
import { Colors, Typography, BorderRadius, Spacing } from '@/constants';

interface InputProps extends TextInputProps {
    label: string;
    error?: string;
    hint?: string;
    icon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    hint,
    icon,
    rightIcon,
    containerStyle,
    value,
    onFocus,
    onBlur,
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const labelPosition = useSharedValue(value ? 1 : 0);

    const handleFocus = (e: any) => {
        setIsFocused(true);
        labelPosition.value = withTiming(1, { duration: 200 });
        onFocus?.(e);
    };

    const handleBlur = (e: any) => {
        setIsFocused(false);
        if (!value) {
            labelPosition.value = withTiming(0, { duration: 200 });
        }
        onBlur?.(e);
    };

    const animatedLabelStyle = useAnimatedStyle(() => {
        const translateY = interpolate(labelPosition.value, [0, 1], [0, -24]);
        const scale = interpolate(labelPosition.value, [0, 1], [1, 0.85]);

        return {
            transform: [{ translateY }, { scale }],
        };
    });

    const getBorderColor = () => {
        if (error) return Colors.error.DEFAULT;
        if (isFocused) return Colors.secondary.DEFAULT;
        return Colors.neutral[300];
    };

    return (
        <View style={[styles.container, containerStyle]}>
            <View
                style={[
                    styles.inputContainer,
                    { borderColor: getBorderColor() },
                    isFocused && styles.inputContainerFocused,
                ]}
            >
                {icon && <View style={styles.iconLeft}>{icon}</View>}

                <View style={styles.inputWrapper}>
                    <Animated.Text
                        style={[
                            styles.label,
                            animatedLabelStyle,
                            { color: isFocused ? Colors.secondary.DEFAULT : Colors.text.secondary },
                        ]}
                    >
                        {label}
                    </Animated.Text>

                    <TextInput
                        style={[
                            styles.input,
                            icon && styles.inputWithIcon,
                            rightIcon && styles.inputWithRightIcon,
                        ]}
                        value={value}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        placeholderTextColor={Colors.text.tertiary}
                        cursorColor={Colors.secondary.DEFAULT}
                        {...props}
                    />
                </View>

                {rightIcon && (
                    <TouchableOpacity style={styles.iconRight}>
                        {rightIcon}
                    </TouchableOpacity>
                )}
            </View>

            {(error || hint) && (
                <Text style={[styles.helperText, error && styles.errorText]}>
                    {error || hint}
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: Spacing[4],
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderRadius: BorderRadius.lg,
        backgroundColor: Colors.white,
        minHeight: 56,
        paddingHorizontal: Spacing[4],
    },
    inputContainerFocused: {
        backgroundColor: Colors.background.tertiary,
    },
    inputWrapper: {
        flex: 1,
        justifyContent: 'center',
        paddingTop: Spacing[2],
    },
    label: {
        position: 'absolute',
        left: 0,
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        backgroundColor: 'transparent',
    },
    input: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.base,
        color: Colors.text.primary,
        paddingVertical: Spacing[2],
        paddingTop: Spacing[3],
    },
    inputWithIcon: {
        marginLeft: Spacing[2],
    },
    inputWithRightIcon: {
        marginRight: Spacing[2],
    },
    iconLeft: {
        marginRight: Spacing[2],
    },
    iconRight: {
        marginLeft: Spacing[2],
        padding: Spacing[1],
    },
    helperText: {
        fontFamily: Typography.fontFamily.sans,
        fontSize: Typography.fontSize.sm,
        color: Colors.text.secondary,
        marginTop: Spacing[1],
        marginLeft: Spacing[4],
    },
    errorText: {
        color: Colors.error.DEFAULT,
    },
});
