import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from './Text';
import { tw } from '../lib/tailwind';
import { Link } from 'expo-router';

export default function EditScreenInfo({ path }: { path: string }) {
  return (
    <View>
      <View style={tw`items-center mx-4`}>
        <Text style={tw`text-center text-base leading-6 text-gray-600 dark:text-gray-300`}>
          Open up the code for this screen:
        </Text>

        <View style={tw`my-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg`}>
          <Text style={tw`font-mono text-sm text-gray-700 dark:text-gray-300`}>{path}</Text>
        </View>

        <Text style={tw`text-center text-base leading-6 text-gray-600 dark:text-gray-300`}>
          Change any of the text, save the file, and your app will automatically update.
        </Text>
      </View>

      <View style={tw`mt-8 mx-4`}>
        <Link href="https://docs.expo.dev/" asChild>
          <TouchableOpacity style={tw`py-3`}>
            <Text style={tw`text-center text-base font-semibold text-primary`}>
              Tap here if you need help
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
} 