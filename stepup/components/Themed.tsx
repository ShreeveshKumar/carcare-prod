import { Text as DefaultText, View as DefaultView } from 'react-native';
import { tw } from '../lib/tailwind';
import React from 'react';

export type TextProps = DefaultText['props'];
export type ViewProps = DefaultView['props'];

export function Text(props: TextProps) {
  const { style, ...otherProps } = props;
  return (
    <DefaultText
      style={[tw`text-gray-900 dark:text-white`, style]}
      {...otherProps}
    />
  );
}

export function View(props: ViewProps) {
  const { style, ...otherProps } = props;
  return (
    <DefaultView
      style={[tw`bg-white dark:bg-gray-900`, style]}
      {...otherProps}
    />
  );
} 