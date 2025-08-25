// app/(legal)/terms.tsx

import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, TouchableOpacity, Alert, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckBox } from 'react-native-elements';
import tw from 'twrnc';
import api from 'lib/axios';
import Toast from 'react-native-toast-message';
import showToast from '../../hooks/useToast';

export default function TermsScreen() {
    const router = useRouter();
    const currentDate = new Date().toDateString();
    const [isChecked, setIsChecked] = useState(false);

    const handleAgree = async () => {
        if (!isChecked) return;

        const response = await api.post("/user/notification-preference", { isChecked });
        showToast("success", response.data.message);

        Alert.alert('Terms Agreed', 'You have agreed to the Terms of Service.');

        router.replace("/")
    };




    return (
        <SafeAreaView style={tw`flex-1 bg-gray-50`}>
            <ScrollView contentContainerStyle={tw`px-6 pt-16 pb-10`}>
                <View style={tw`border-b border-gray-300 pb-5 mb-5`}>
                    <Text style={tw`text-3xl font-semibold text-gray-900 mb-2`}>📄 Terms of Service</Text>
                    <Text style={tw`text-sm text-gray-500`}>Effective Date: {currentDate}</Text>
                </View>

                {[
                    ['1. Acceptance', 'By accessing or using our services, you agree to be bound by these Terms. If you do not agree, please do not use the app.'],
                    ['2. Use of the App', 'You may use the app only for educational and lawful purposes. You must be at least 13 years old to use the app.'],
                    ['3. User Accounts', 'You are responsible for your account and its activity. Do not impersonate others or provide false information.'],
                    ['4. Prohibited Conduct', 'You agree not to use abusive or inappropriate language, harass others, post harmful content, or attempt to hack/disrupt the app.'],
                    ['5. Masterclass & Chat Features', 'Teachers are responsible for their content. Students must behave respectfully. We may moderate content.'],
                    ['6. Intellectual Property', 'All content, logos, and materials are owned by us or our partners and may not be copied without permission.'],
                    ['7. Termination', 'We may suspend or delete your account if you violate these terms.'],
                    ['8. Disclaimers', 'We do not guarantee uninterrupted service. Learning results may vary.'],
                    ['9. Limitation of Liability', 'We are not liable for any indirect or incidental damages.'],
                    ['10. Changes to These Terms', 'We may update these Terms at any time. Continued use means you accept them.'],
                ].map(([title, body], index) => (
                    <View key={index} style={tw`mb-6`}>
                        <Text style={tw`text-lg font-semibold text-gray-800 mb-1`}>{title}</Text>
                        <Text style={tw`text-base text-gray-700 leading-relaxed`}>{body}</Text>
                    </View>
                ))}

                <CheckBox
                    title="I have read and agree to the Terms of Service"
                    checked={isChecked}
                    onPress={() => setIsChecked(!isChecked)}
                    containerStyle={tw`bg-transparent border-0 p-0 mb-4`}
                    textStyle={tw`text-gray-700 text-sm`}
                />

                <TouchableOpacity
                    style={tw`py-3 rounded-lg items-center ${isChecked ? 'bg-blue-600' : 'bg-gray-400'
                        }`}
                    onPress={handleAgree}
                    disabled={!isChecked}
                >
                    <Text style={tw`text-white font-semibold text-base`}>Submit</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
