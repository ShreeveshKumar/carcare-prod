import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { tw } from '../lib/tailwind';
import React from 'react';

interface TextProps extends RNTextProps {
  variant?: 'default' | 'heading' | 'subheading' | 'caption';
}

export function Text({ style, variant = 'default', ...props }: TextProps) {
  const variantStyles = {
    default: tw`text-base text-gray-900 dark:text-white`,
    heading: tw`text-2xl font-bold text-gray-900 dark:text-white`,
    subheading: tw`text-xl font-semibold text-gray-900 dark:text-white`,
    caption: tw`text-sm text-gray-600 dark:text-gray-300`,
  };

  return (
    <RNText
      style={[variantStyles[variant], style]}
      {...props}
    />
  );
} 