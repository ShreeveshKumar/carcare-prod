import { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard
} from 'react-native';
import { Text } from '@/components/Text';
import { router, Link } from 'expo-router';
import { tw } from '../lib/tailwind';
import { useAuth } from '../../hooks/useAuth';
import { z } from 'zod';
import { LoadingScreen } from './components/LoadingScreen';
import { Eye, EyeOff, KeyRound } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import * as Location from "expo-location"
import axios from 'axios';
import React from 'react';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { CLIENT_ID } from "@env";
import { useGoogleAuth } from 'hooks/useGoogleAuth';
import * as AuthSession from 'expo-auth-session';
import { checkPermission } from '@/components/fileSave';
import {registerForPushNotificationsAsync} from "./components/sendNotifcation"

const redirectUri = AuthSession.makeRedirectUri({
  // @ts-ignore
  useProxy: true,                       // this is what enables the expo proxy
});
console.log(redirectUri); // Copy this and add it in Google Console


WebBrowser.maybeCompleteAuthSession();





type Coordinates = {
  latitude: number;
  longitude: number;
};

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signIn } = useAuth();


 function getRedirectUri() {
 let redirectUri;

  if (Platform.OS === 'web') {
    redirectUri = process.env.WEB_REDIRECT_URI;
  } else {
    redirectUri = AuthSession.makeRedirectUri({
      scheme: process.env.APP_SCHEME, // "stepup"
      ...( { useProxy: true } as any ) // bypass TS check
    });
  }

  console.log('Calculated Redirect URI:', redirectUri);
  return redirectUri;
}
getRedirectUri()

 


  const [location, setLocation] = useState<Coordinates>();
  const [errorMsg, setErrorMsg] = useState("");

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setErrorMsg('Permission to access location was denied');
      return;
    }

    let loc = await Location.getCurrentPositionAsync({});
    console.log(loc);

    setLocation(loc.coords);
  };

  const showToast = (type: 'success' | 'error', message: string) => {
    Toast.show({
      type,
      text1: type === 'success' ? 'Success' : 'Error',
      text2: message,
      position: 'top',
      visibilityTime: 4000,
      autoHide: true,
      topOffset: 50,
    });
  };

  const handleLogin = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      Keyboard.dismiss();

      const validated = loginSchema.parse({ email, password });
      const response = await signIn(validated);

      if (!response.success) {
        switch (response.code) {
          case 'USER_NOT_FOUND':
            showToast('error', 'No account found with this email. Please check your email or sign up.');
            break;
          case 'INVALID_PASSWORD':
            showToast('error', 'Incorrect password. Please try again.');
            break;
          case 'MISSING_FIELDS':
            showToast('error', 'Please fill in all fields');
            break;
          default:
            showToast('error', response.message || 'Failed to login. Please try again.');
        }
        return;
      }

      showToast('success', 'Login successful');
      await getLocation();
      await registerForPushNotificationsAsync();
      router.replace('/(tabs)/');

    } catch (err) {
      if (err instanceof z.ZodError) {
        showToast('error', err.errors[0].message);
      } else {
        showToast('error', 'An error occurred. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = ({ nativeEvent: { key } }: { nativeEvent: { key: string } }) => {
    if (key === 'Enter') {
      handleLogin();
    }
  };

  const {  promptAsync} = useGoogleAuth();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={tw`flex-1`}
    >
      <ScrollView
        contentContainerStyle={tw`flex-grow justify-center`}
        style={tw`flex-1 bg-white dark:bg-black`}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={tw`px-8 py-16`}>
          <Text style={tw`text-4xl  mb-3 text-center text-black dark:text-white`}>
            Welcome back
          </Text>

          <Text style={tw`text-base  mb-16 text-center text-gray-600 dark:text-gray-400`}>
            Sign in to continue your learning journey
          </Text>

          <View style={tw`space-y-8`}>
            <View>
              <Text style={tw`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Email
              </Text>
              <TextInput
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                onSubmitEditing={() => handleKeyPress({ nativeEvent: { key: 'Enter' } })}
                keyboardType="email-address"
                autoCapitalize="none"
                returnKeyType="next"
                blurOnSubmit={false}
                onKeyPress={handleKeyPress}
                style={tw`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800`}
                placeholderTextColor={tw.color('gray-400')}
              />
            </View>

            <View>
              <Text style={tw`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Password
              </Text>
              <View style={tw`relative`}>
                <TextInput
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  onSubmitEditing={() => handleKeyPress({ nativeEvent: { key: 'Enter' } })}
                  secureTextEntry={!showPassword}
                  returnKeyType="go"
                  onKeyPress={handleKeyPress}
                  style={tw`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800 pr-12`}
                  placeholderTextColor={tw.color('gray-400')}
                />
                <TouchableOpacity
                  style={tw`absolute right-4 top-4`}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff size={20} color={tw.color('gray-400')} />
                  ) : (
                    <Eye size={20} color={tw.color('gray-400')} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <Link href="/forgot-password" asChild>
              <TouchableOpacity>
                <Text style={tw`text-sm  text-right text-gray-600 dark:text-gray-400`}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </Link>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={isSubmitting}
              style={tw`bg-black dark:bg-white p-4 rounded-lg mt-8 ${isSubmitting ? 'opacity-50' : ''}`}
            >
              <Text style={tw`text-white dark:text-black text-center `}>
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => promptAsync()}
              // disabled={!request}
              style={tw`flex-row items-center justify-center bg-black p-4 rounded-lg gap-5 mt-4`}
            >
              <KeyRound size={24} color="white" />
              <Text style={tw`text-white text-center `}>
                Continue with Google
              </Text>
            </TouchableOpacity>
            <View style={tw`flex-row justify-center items-center mt-4`}>
              <Text style={tw`text-gray-600 dark:text-gray-400 `}>
                Don't have an account?{' '}
              </Text>
              <Link href="/signup" asChild>
                <TouchableOpacity>
                  <Text style={tw`text-black dark:text-white `}>
                    Sign Up
                  </Text>
                </TouchableOpacity>
              </Link>

            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}