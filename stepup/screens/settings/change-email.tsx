import React, { useEffect, useState, useRef } from 'react';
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
import { router } from 'expo-router';
import { twrnc } from './lib/twrnc';
import { z } from 'zod';

import { LoadingScreen } from './components/LoadingScreen';
import Toast from 'react-native-toast-message';
import api from 'lib/axios';
import AsyncStorage from '@react-native-async-storage/async-storage';


const emailChangeSchema = z.object({
  newEmail: z.string().email('Invalid email'),
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

export default function ChangeEmailScreen() {
  const [currentEmail, setCurrentEmail] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpTimer, setOtpTimer] = useState(600);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const otpInputRef = useRef<TextInput>(null);
  

 
  // Log otpSent when it changes
  useEffect(() => {
    console.log('otpSent changed:', otpSent);
  }, [otpSent]);

  const showToast = (type: 'success' | 'error', message: string) => {
    Toast.show({
      type,
      text1: type === 'success' ? 'Success' : 'Error',
      text2: message,
      position: 'top',
      visibilityTime: 4000,
      topOffset: 50,
    });
  };

  const fetchCurrentEmail = async () => {
    try {
      const token: any = await AsyncStorage.getItem('USER_KEY');
      const data = JSON.parse(token);
      setCurrentEmail(data.email);
    } catch (err) {
      showToast('error', 'Failed to load current email');
    }
  };

  const startOtpTimer = () => {
    setOtpTimer(600);
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setOtpTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          showToast('error', 'OTP expired. Please request a new one.');
          setOtpSent(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    fetchCurrentEmail();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleSendOtp = async () => {
    if (!newEmail) {
      showToast('error', 'Please enter a valid new email');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await api.post('/auth/request-email-change', { newemail: newEmail });
      if (res.data.success) {
        console.log('OTP sent. Setting otpSent = true');
        showToast('success', 'OTP sent to your new email');
        setOtpSent(true);
        startOtpTimer();
        setTimeout(() => otpInputRef.current?.focus(), 100);
      } else {
        showToast('error', res.data.message || 'Failed to send OTP');
      }
    } catch (err) {
      showToast('error', 'Error sending OTP');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyAndChangeEmail = async () => {
  try {
    console.log('🔐 Verifying OTP...');
    setIsSubmitting(true);
    Keyboard.dismiss();

    const validated = emailChangeSchema.parse({ newEmail, otp });
    console.log('✅ Validation passed:', validated);

    const res = await api.post('/auth/request-otp-verify', {
      newemail: validated.newEmail,
      otp: validated.otp,
    });

    console.log('🟢 Backend response:', res.data);

    if (res.status === 200 && res.data.message?.includes('OTP verified')) {
      showToast('success', 'Email changed successfully');
      router.replace('/');
    } else {
      showToast('error', res.data.error || res.data.message || 'OTP verification failed');
    }
  } catch (err: any) {
    console.log('❌ Error during verification:', err?.response?.data || err);
    if (err instanceof z.ZodError) {
      showToast('error', err.errors[0].message);
    } else {
      showToast('error', 'Error verifying OTP');
    }

    if(err.response.data.error === "OTP has expired"){
      router.replace("/settings")
    }
    
  } finally {
    setIsSubmitting(false);
  }
};


  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };


  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={twrnc`flex-1`}
    >
      <ScrollView
        contentContainerStyle={twrnc`flex-grow justify-center`}
        style={twrnc`flex-1 bg-white dark:bg-black`}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={twrnc`px-8 py-16`}>
          <Text style={twrnc`text-3xl  mb-4 text-center text-black dark:text-white`}>
            Change Email
          </Text>

          <Text style={twrnc`text-sm  mb-8 text-center text-gray-600 dark:text-gray-400`}>
            Your current email is <Text style={twrnc``}>{currentEmail}</Text>
          </Text>

          <View style={twrnc`space-y-6`} key={otpSent.toString()}>
            {/* New Email Input */}
            <View>
              <Text style={twrnc`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                New Email
              </Text>
              <TextInput
                placeholder="Enter new email"
                value={newEmail}
                onChangeText={setNewEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                editable={!otpSent}
                style={twrnc`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border ${otpSent ? 'border-yellow-400' : 'border-gray-300'} dark:border-gray-800 ${otpSent ? 'opacity-50' : ''}`}
                placeholderTextColor={twrnc.color('gray-400')}
              />
            </View>

            {/* OTP Input */}
            <View>
              <Text style={twrnc`text-sm  mb-2 text-gray-700 dark:text-gray-300`}>
                OTP
              </Text>
              <TextInput
                ref={otpInputRef}
                placeholder="6-digit OTP"
                value={otp}
                onChangeText={setOtp}
                keyboardType="numeric"
                maxLength={6}
                editable={otpSent}
                style={twrnc`bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-black dark:text-white  border ${otpSent ? 'border-green-400' : 'border-gray-300'} dark:border-gray-800 ${!otpSent ? 'opacity-50' : ''}`}
                placeholderTextColor={twrnc.color('gray-400')}
              />
            </View>

            {/* Action Button */}
            {!otpSent ? (
              <TouchableOpacity
                onPress={handleSendOtp}
                disabled={isSubmitting}
                style={twrnc`bg-black dark:bg-white p-4 rounded-lg mt-6 ${isSubmitting ? 'opacity-50' : ''}`}
              >
                <Text style={twrnc`text-white dark:text-black text-center `}>
                  {isSubmitting ? 'Sending OTP...' : 'Send OTP'}
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={handleVerifyAndChangeEmail}
                disabled={isSubmitting || otpTimer === 0}
                style={twrnc`bg-black dark:bg-white p-4 rounded-lg mt-6 ${isSubmitting || otpTimer === 0 ? 'opacity-50' : ''}`}
              >
                <Text style={twrnc`text-white dark:text-black text-center `}>
                  {isSubmitting
                    ? 'Verifying...'
                    : `Verify OTP (Expires in ${formatTimer(otpTimer)})`}
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity onPress={() => router.back()}>
              <Text style={twrnc`text-gray-600 dark:text-gray-400 text-center  mt-4`}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
