import { useState } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  Keyboard,
  NativeSyntheticEvent,
  TextInputKeyPressEventData 
} from 'react-native';
import { Text } from '@/components/Text';
import { router, Link } from 'expo-router';
import { tw } from '../lib/tailwind';
import { useAuth } from '../../hooks/useAuth';
import { z } from 'zod';
import { LoadingScreen } from './components/LoadingScreen';
import Toast from 'react-native-toast-message';
import React from 'react';

const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { resetPassword } = useAuth();

 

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

  const handleResetPassword = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError('');
      Keyboard.dismiss();

      const validated = forgotPasswordSchema.parse({ email });
      await resetPassword(validated.email);
      
      showToast('success', 'Password reset instructions sent to your email');
      setSuccess(true);
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.errors[0].message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to send reset instructions. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
    if (e.nativeEvent.key === 'Enter') {
      handleResetPassword();
    }
  };

 

  if (success) {
    return (
      <View style={tw`flex-1 justify-center px-8 py-16 bg-white dark:bg-black`}>
        <Text style={tw`text-3xl  text-center text-black dark:text-white mb-4`}>
          Check your email
        </Text>
        <Text style={tw`text-base  text-center text-gray-600 dark:text-gray-400 mb-12`}>
          We've sent password reset instructions to your email address.
        </Text>
        <Link href="/login" asChild>
          <TouchableOpacity style={tw`bg-black dark:bg-white p-4 rounded-lg`}>
            <Text style={tw`text-white dark:text-black text-center `}>
              Return to Sign In
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    );
  }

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
            Reset password
          </Text>
          
          <Text style={tw`text-base  mb-16 text-center text-gray-600 dark:text-gray-400`}>
            Enter your email and we'll send you instructions to reset your password
          </Text>

          {error ? (
            <Text style={tw`text-red-500 mb-8 text-center `}>{error}</Text>
          ) : null}

          <View style={tw`space-y-8`}>
            <View>
              <Text style={tw`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Email
              </Text>
              <TextInput
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                onSubmitEditing={handleResetPassword}
                keyboardType="email-address"
                autoCapitalize="none"
                returnKeyType="go"
                onKeyPress={handleKeyPress}
                style={tw`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800`}
                placeholderTextColor={tw.color('gray-400')}
              />
            </View>

            <TouchableOpacity
              onPress={handleResetPassword}
              disabled={isSubmitting}
              style={tw`bg-black dark:bg-white p-4 rounded-lg mt-8 ${isSubmitting ? 'opacity-50' : ''}`}
            >
              <Text style={tw`text-white dark:text-black text-center `}>
                {isSubmitting ? 'Sending Instructions...' : 'Send Reset Instructions'}
              </Text>
            </TouchableOpacity>

            <Link href="/login" asChild>
              <TouchableOpacity>
                <Text style={tw`text-gray-600 dark:text-gray-400 text-center `}>
                  Back to Sign In
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
} 