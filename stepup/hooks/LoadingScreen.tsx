import { ActivityIndicator, View } from 'react-native';
import { Text } from '../components/Text';
import { tw } from '../lib/tailwind';
import React from 'react';

export function LoadingScreen() {
  return (
    <View style={tw`flex-1 justify-center items-center bg-white dark:bg-gray-900`}>
      <ActivityIndicator size="large" color={tw.color('primary')} />
      <Text style={tw`mt-4 text-gray-600 dark:text-gray-300`}>Loading...</Text>
    </View>
  );
} 