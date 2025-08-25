import React from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import tw from 'twrnc';

export default function PrivacyPolicyScreen() {
  const currentDate = new Date().toDateString();

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`}>
      <ScrollView contentContainerStyle={tw`px-6 pt-16 pb-10`}>
        <View style={tw`border-b border-gray-300 pb-5 mb-5`}>
          <Text style={tw`text-3xl font-semibold text-gray-900 mb-2`}>Privacy Policy</Text>
          <Text style={tw`text-sm text-gray-500`}>Effective Date: {currentDate}</Text>
        </View>

        {[
          [
            '1. Information We Collect',
            'Account Info: Name, email, profile photo (optional).\nUsage Data: App usage, chats, course participation.\nDevice Info: Model, OS version, IP, language, time zone.\nLocation: Only if required for audio rooms (with permission).',
          ],
          [
            '2. How We Use Your Information',
            '- Manage accounts and deliver features like chat, calls, classes.\n- Personalize and improve your experience.\n- Ensure safety and fix bugs.',
          ],
          [
            '3. Sharing Your Information',
            '- No selling of data.\n- Shared with trusted service providers or legal authorities if required.',
          ],
          [
            '4. Your Choices',
            '- Request to view/edit/delete data.\n- Manage permissions (mic, location) in device settings.',
          ],
          [
            "5. Children's Privacy",
            'Not for users under 13. If we collect such data, it will be deleted.',
          ],
          [
            '6. Data Retention',
            'We retain data while your account is active or needed to provide services.',
          ],
          [
            '7. Security',
            'Industry-standard protections are used but no system is 100% secure.',
          ],
          [
            '8. Changes to This Policy',
            'Updates may happen. You’ll be notified before major changes.',
          ],
        ].map(([title, body], index) => (
          <View key={index} style={tw`mb-6`}>
            <Text style={tw`text-lg font-semibold text-gray-800 mb-1`}>{title}</Text>
            <Text style={tw`text-base text-gray-700 leading-relaxed`}>{body}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
