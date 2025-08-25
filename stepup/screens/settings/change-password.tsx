import { useState } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  Keyboard,
} from 'react-native';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { twrnc } from './lib/twrnc';
import { z } from 'zod';
import { LoadingScreen } from './components/LoadingScreen';
import { Eye, EyeOff } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import axios from 'axios';
import api from 'lib/axios';
import React from 'react';


const changePasswordSchema = z.object({
  oldPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string()
    .min(8, 'New password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmNewPassword: z.string()
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "Passwords don't match",
  path: ["confirmNewPassword"],
});

export default function ChangePasswordScreen() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

 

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

  const handleChangePassword = async () => {
  if (isSubmitting) return;

  try {
    setIsSubmitting(true);
    Keyboard.dismiss();

    const validated = changePasswordSchema.parse({
      oldPassword,
      newPassword,
      confirmNewPassword
    });

    console.log(validated);
    
    const response = await api.post('/auth/update-password', {
      oldpassword: validated.oldPassword,
      newpassword: validated.newPassword,
      confirmnewpassword: validated.confirmNewPassword,
    });

    console.log(response);
    

    const data = response.data;

    if (!data.success) {
      showToast('error', data.message || 'Failed to change password');
      return;
    }

    showToast('success', 'Password changed successfully');
    router.back();
  } catch (err: any) {
  setIsSubmitting(false);

  if (err instanceof z.ZodError) {
    showToast('error', err.errors[0].message);
  } else if (axios.isAxiosError(err)) {
    const message =
      err.response?.data?.message ||
      (typeof err.response?.data === 'string' ? err.response.data : null) ||
      err.message;

    showToast('error', message || 'An error occurred while changing your password');
  } else {
    showToast('error', 'Unexpected error occurred');
    console.error(err);
  }
}finally {
    setIsSubmitting(false);
  }
};

 

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={twrnc`flex-1`}
    >
      <ScrollView 
        contentContainerStyle={twrnc`flex-grow justify-center`}
        style={twrnc`flex-1 bg-white dark:bg-black`}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={twrnc`px-8 py-16`}>
          <Text style={twrnc`text-4xl fo] mb-3 text-center text-black dark:text-white`}>
            Change Password
          </Text>
          
          <Text style={twrnc`text-base  mb-16 text-center text-gray-600 dark:text-gray-400`}>
            Enter your current password and choose a new one
          </Text>

          <View style={twrnc`space-y-8`}>
            <View>
              <Text style={twrnc`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Current Password
              </Text>
              <View style={twrnc`relative`}>
                <TextInput
                  placeholder="Enter your current password"
                  value={oldPassword}
                  onChangeText={setOldPassword}
                  secureTextEntry={!showCurrentPassword}
                  style={twrnc`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800 pr-12`}
                  placeholderTextColor={twrnc.color('gray-400')}
                />
                <TouchableOpacity 
                  style={twrnc`absolute right-4 top-4`}
                  onPress={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? (
                    <EyeOff size={20} color={twrnc.color('gray-400')} />
                  ) : (
                    <Eye size={20} color={twrnc.color('gray-400')} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <View>
              <Text style={twrnc`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                New Password
              </Text>
              <View style={twrnc`relative`}>
                <TextInput
                  placeholder="Choose a new password"
                  value={newPassword}
                  onChangeText={setNewPassword}
                  secureTextEntry={!showNewPassword}
                  style={twrnc`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800 pr-12`}
                  placeholderTextColor={twrnc.color('gray-400')}
                />
                <TouchableOpacity 
                  style={twrnc`absolute right-4 top-4`}
                  onPress={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? (
                    <EyeOff size={20} color={twrnc.color('gray-400')} />
                  ) : (
                    <Eye size={20} color={twrnc.color('gray-400')} />
                  )}
                </TouchableOpacity>
              </View>
              <Text style={twrnc`text-xs  mt-2 text-gray-500 dark:text-gray-400`}>
                Password must be at least 8 characters and include uppercase, lowercase, number, and special character
              </Text>
            </View>

            <View>
              <Text style={twrnc`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                Confirm New Password
              </Text>
              <View style={twrnc`relative`}>
                <TextInput
                  placeholder="Confirm your new password"
                  value={confirmNewPassword}
                  onChangeText={setConfirmNewPassword}
                  secureTextEntry={!showConfirmPassword}
                  style={twrnc`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border border-gray-200 dark:border-gray-800 pr-12`}
                  placeholderTextColor={twrnc.color('gray-400')}
                />
                <TouchableOpacity 
                  style={twrnc`absolute right-4 top-4`}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} color={twrnc.color('gray-400')} />
                  ) : (
                    <Eye size={20} color={twrnc.color('gray-400')} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleChangePassword}
              disabled={isSubmitting}
              style={twrnc`bg-black dark:bg-white p-4 rounded-lg mt-8 ${isSubmitting ? 'opacity-50' : ''}`}
            >
              <Text style={twrnc`text-white dark:text-black text-center fo]`}>
                {isSubmitting ? 'Changing Password...' : 'Change Password'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.back()}>
              <Text style={twrnc`text-gray-600 dark:text-gray-400 text-center `}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
} 