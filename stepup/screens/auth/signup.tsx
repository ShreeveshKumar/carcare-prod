import { useState, useRef } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  Keyboard,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
  Modal
} from 'react-native';
import { Text } from '@/components/Text';
import { router, Link } from 'expo-router';
import { tw } from '../lib/tailwind';
import { useAuth } from '../../hooks/useAuth';
import { z } from 'zod';
import { LoadingScreen } from './components/LoadingScreen';
import { Eye, EyeOff, ChevronDown, Check } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import React from 'react';

const ROLES = [
  { label: 'Student', value: 'student' },
  { label: 'Teacher', value: 'teacher' }
] as const;

const createSignupSchema = (email: string, name: string) => {
  return z.object({
    name: z.string()
      .min(2, 'Name must be at least 2 characters')
      .refine((val) => !val.toLowerCase().includes(email.toLowerCase()), 
        'Name should not contain your email'),
    email: z.string().email('Invalid email address'),
    password: z.string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character')
      .refine((val) => !val.toLowerCase().includes(email.toLowerCase()),
        'Password should not contain your email'),
    confirmPassword: z.string(),
    role: z.enum(['student', 'teacher'])
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });
};

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signUp } = useAuth();

  const emailInput = useRef<TextInput>(null);
  const passwordInput = useRef<TextInput>(null);
  const confirmPasswordInput = useRef<TextInput>(null);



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

  const handleSignup = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      Keyboard.dismiss();

      const schema = createSignupSchema(email, name);
      const validated = schema.parse({ name, email, password, confirmPassword, role });
      const response = await signUp(validated);

      if (!response.success) {
        switch (response.code) {
          case 'USER_EXISTS':
            showToast('error', 'This email is already registered. Please sign in instead.');
            break;
          case 'MISSING_FIELDS':
            showToast('error', 'Please fill in all required fields');
            break;
          case 'WEAK_PASSWORD':
            showToast('error', response.message || 'Password does not meet security requirements');
            break;
          default:
            showToast('error', response.message || 'Failed to create account');
        }
        return;
      }

      showToast('success', 'Account created successfully');
      router.replace('/login');
    } catch (err) {
      if (err instanceof z.ZodError) {
        showToast('error', err.errors[0].message);
      } else {
        showToast('error', 'An error occurred while creating your account');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    nextInput?: TextInput | null
  ) => {
    if (e.nativeEvent.key === 'Enter') {
      if (nextInput) {
        nextInput.focus();
      } else {
        handleSignup();
      }
    }
  };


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
            Create account
          </Text>
          
          <Text style={tw`text-base  mb-16 text-center text-gray-600 dark:text-gray-400`}>
            Join our community of language learners
          </Text>

          <View style={tw`space-y-8`}>
            <View>
              <Text style={tw`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Full Name
              </Text>
              <TextInput
                placeholder="Enter your full name"
                value={name}
                onChangeText={setName}
                onSubmitEditing={() => emailInput.current?.focus()}
                autoCapitalize="words"
                returnKeyType="next"
                blurOnSubmit={false}
                onKeyPress={(e) => handleKeyPress(e, emailInput.current)}
                style={tw`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800`}
                placeholderTextColor={tw.color('gray-400')}
              />
            </View>

            <View>
              <Text style={tw`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Email
              </Text>
              <TextInput
                ref={emailInput}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                onSubmitEditing={() => passwordInput.current?.focus()}
                keyboardType="email-address"
                autoCapitalize="none"
                returnKeyType="next"
                blurOnSubmit={false}
                onKeyPress={(e) => handleKeyPress(e, passwordInput.current)}
                style={tw`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800`}
                placeholderTextColor={tw.color('gray-400')}
              />
            </View>

            <View>
              <Text style={tw`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Role
              </Text>
              <TouchableOpacity
                onPress={() => setShowRoleModal(true)}
                style={tw`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-800 flex-row justify-between items-center`}
              >
                <Text style={tw`text-black dark:text-white `}>
                  {ROLES.find(r => r.value === role)?.label || 'Select your role'}
                </Text>
                <ChevronDown size={20} color={tw.color('gray-400')} />
              </TouchableOpacity>
            </View>

            <View>
              <Text style={tw`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Password
              </Text>
              <View style={tw`relative`}>
                <TextInput
                  ref={passwordInput}
                  placeholder="Choose a password"
                  value={password}
                  onChangeText={setPassword}
                  onSubmitEditing={() => confirmPasswordInput.current?.focus()}
                  secureTextEntry={!showPassword}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onKeyPress={(e) => handleKeyPress(e, confirmPasswordInput.current)}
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
              <Text style={tw`text-xs  mt-2 text-gray-500 dark:text-gray-400`}>
                Password must be at least 8 characters and include uppercase, lowercase, number, and special character
              </Text>
            </View>

            <View>
              <Text style={tw`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Confirm Password
              </Text>
              <View style={tw`relative`}>
                <TextInput
                  ref={confirmPasswordInput}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  onSubmitEditing={handleSignup}
                  secureTextEntry={!showConfirmPassword}
                  returnKeyType="go"
                  onKeyPress={(e) => handleKeyPress(e)}
                  style={tw`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800 pr-12`}
                  placeholderTextColor={tw.color('gray-400')}
                />
                <TouchableOpacity 
                  style={tw`absolute right-4 top-4`}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} color={tw.color('gray-400')} />
                  ) : (
                    <Eye size={20} color={tw.color('gray-400')} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleSignup}
              disabled={isSubmitting}
              style={tw`bg-black dark:bg-white p-4 rounded-lg mt-8 ${isSubmitting ? 'opacity-50' : ''}`}
            >
              <Text style={tw`text-white dark:text-black text-center `}>
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </Text>
            </TouchableOpacity>

            <View style={tw`flex-row justify-center items-center mt-4`}>
              <Text style={tw`text-gray-600 dark:text-gray-400 `}>
                Already have an account?{' '}
              </Text>
              <Link href="/login" asChild>
                <TouchableOpacity>
                  <Text style={tw`text-black dark:text-white `}>
                    Sign In
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Role Selection Modal */}
      <Modal
        visible={showRoleModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowRoleModal(false)}
      >
        <TouchableOpacity
          style={tw`flex-1 justify-center items-center bg-black/50`}
          activeOpacity={1}
          onPress={() => setShowRoleModal(false)}
        >
          <View style={tw`w-11/12 max-w-sm rounded-lg bg-white dark:bg-gray-800 shadow-xl`}>
            <View style={tw`p-4 border-b border-gray-200 dark:border-gray-700`}>
              <Text style={tw`text-lg  text-black dark:text-white`}>
                Select Role
              </Text>
            </View>
            {ROLES.map((roleOption) => (
              <TouchableOpacity
                key={roleOption.value}
                style={tw`p-4 flex-row items-center justify-between ${
                  role === roleOption.value ? 'bg-gray-100 dark:bg-gray-700' : ''
                }`}
                onPress={() => {
                  setRole(roleOption.value);
                  setShowRoleModal(false);
                }}
              >
                <Text style={tw`text-black dark:text-white `}>
                  {roleOption.label}
                </Text>
                {role === roleOption.value && (
                  <Check size={20} color={tw.color('blue-500')} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </KeyboardAvoidingView>
  );
} 