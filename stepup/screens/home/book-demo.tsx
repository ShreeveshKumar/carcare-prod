import { useState } from 'react';
import { 
  View, 
  TouchableOpacity, 
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Text } from '@/components/Text';
import { router } from 'expo-router';
import { twrnc } from './lib/twrnc';
import { LoadingScreen } from './components/LoadingScreen';
import Toast from 'react-native-toast-message';
import axios from 'axios';
import React from 'react';
import api from 'lib/axios';

// Mock API URL from your existing code

// --- Options for the questions ---
const DESCRIPTION_OPTIONS = ['Student', 'Working Professional', 'Home Maker', 'Other'];
const FOCUS_OPTIONS = ['Advance Fluency', 'Business English', 'Socialization'];
const TIME_OPTIONS = ['Morning', 'Afternoon', 'Evening'];
const LANGUAGE_OPTIONS = ['English', 'Hindi', 'Bengali', 'Telugu'];
const CHALLENGE_OPTIONS = ['Grammar and Vocabulary', 'Pronunciation', 'Speaking Hesitation', 'Lack of Confidence', 'Other'];

export default function ScheduleDemoScreen() {
  const [description, setDescription] = useState('');
  const [learningFocus, setLearningFocus] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [homeLanguage, setHomeLanguage] = useState('');
  const [challenges, setChallenges] = useState<string[]>([]);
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

  const handleToggleChallenge = (challenge: string) => {
    setChallenges(prev => 
      prev.includes(challenge) 
        ? prev.filter(c => c !== challenge)
        : [...prev, challenge]
    );
  };

  const handleScheduleDemo = async () => {
    if (!description || !learningFocus || !preferredTime || !homeLanguage || challenges.length === 0) {
      showToast('error', 'Please answer all questions before submitting.');
      return;
    }
    
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      
      const demoData = {
        description,
        learningFocus,
        preferredTime,
        homeLanguage,
        challenges,
      };

      console.log('Sending data to API:', JSON.stringify(demoData, null, 2));

      const response = await api.post(`/book-demo`, demoData);

      if (response.status >= 200 && response.status < 300) {
        showToast('success', 'Your demo request has been scheduled!');
        router.replace("/(tabs)")
      } else {
        throw new Error('Failed to schedule demo. Please try again.');
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      showToast('error', errorMessage);
      console.error('API Error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  
  
  // --- Reusable Option Components ---
  const SingleSelectOption = ({ option, selected, onSelect }: { option: string, selected: boolean, onSelect: () => void }) => (
    <TouchableOpacity
      onPress={onSelect}
      style={twrnc`
        p-3 border rounded-lg items-center
        w-[48%] /* Set width to slightly less than 50% */
        mb-3   /* MODIFIED: Added bottom margin for vertical spacing between rows */
        ${selected ? 'bg-black dark:bg-white border-black dark:border-white' : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700'}
      `}
    >
      <Text style={twrnc` text-center ${selected ? 'text-white dark:text-black' : 'text-gray-700 dark:text-gray-300'}`}>{option}</Text>
    </TouchableOpacity>
  );

  const MultiSelectOption = ({ option, selected, onSelect }: { option: string, selected: boolean, onSelect: () => void }) => (
    <TouchableOpacity
      onPress={onSelect}
      style={twrnc`
        p-3 border rounded-lg mb-3
        /* MODIFIED: Removed 'items-center' to left-align the text */
        ${selected ? 'bg-black dark:bg-white border-black dark:border-white' : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700'}
      `}
    >
      <Text style={twrnc` ${selected ? 'text-white dark:text-black' : 'text-gray-700 dark:text-gray-300'}`}>{option}</Text>
    </TouchableOpacity>
  );


  return (
    <ScrollView 
      contentContainerStyle={twrnc`flex-grow`}
      style={twrnc`flex-1 bg-white dark:bg-black`}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={twrnc`px-6 py-12`}>
        <Text style={twrnc`text-3xl  mb-3 text-black dark:text-white`}>
          Tell Us About Yourself
        </Text>
        
        <Text style={twrnc`text-base  mb-10 text-gray-600 dark:text-gray-400`}>
          This will help us tailor the best learning experience for you.
        </Text>

        <View style={twrnc`space-y-8`}>
          {/* --- Question 1 --- */}
          <View>
            <Text style={twrnc`text-lg  mb-4 text-gray-800 dark:text-gray-200`}>1. What describes you best?</Text>
            {/* MODIFIED: Use justify-between for robust spacing */}
            <View style={twrnc`flex-row flex-wrap justify-between`}>
              {DESCRIPTION_OPTIONS.map(opt => (
                <SingleSelectOption key={opt} option={opt} selected={description === opt} onSelect={() => setDescription(opt)} />
              ))}
            </View>
          </View>

          {/* --- Question 2 --- */}
          <View>
            <Text style={twrnc`text-lg  mb-4 text-gray-800 dark:text-gray-200`}>2. What is your learning focus?</Text>
            <View style={twrnc`flex-row flex-wrap justify-between`}>
              {FOCUS_OPTIONS.map(opt => (
                <SingleSelectOption key={opt} option={opt} selected={learningFocus === opt} onSelect={() => setLearningFocus(opt)} />
              ))}
            </View>
          </View>

          {/* --- Question 3 --- */}
          <View>
            <Text style={twrnc`text-lg  mb-4 text-gray-800 dark:text-gray-200`}>3. What is your preferred time for a class?</Text>
             <View style={twrnc`flex-row flex-wrap justify-between`}>
              {TIME_OPTIONS.map(opt => (
                <SingleSelectOption key={opt} option={opt} selected={preferredTime === opt} onSelect={() => setPreferredTime(opt)} />
              ))}
            </View>
          </View>

          {/* --- Question 4 --- */}
          <View>
            <Text style={twrnc`text-lg  mb-4 text-gray-800 dark:text-gray-200`}>4. What languages do you speak at home?</Text>
            <View style={twrnc`flex-row flex-wrap justify-between`}>
              {LANGUAGE_OPTIONS.map(opt => (
                <SingleSelectOption key={opt} option={opt} selected={homeLanguage === opt} onSelect={() => setHomeLanguage(opt)} />
              ))}
            </View>
          </View>

          {/* --- Question 5 (Multi-select) --- */}
          <View>
            <Text style={twrnc`text-lg  mb-2 text-gray-800 dark:text-gray-200`}>5. What challenges are you currently facing?</Text>
            <Text style={twrnc`text-sm  mb-4 text-gray-500 dark:text-gray-400`}>(Select all that apply)</Text>
            <View>
              {CHALLENGE_OPTIONS.map(opt => (
                <MultiSelectOption key={opt} option={opt} selected={challenges.includes(opt)} onSelect={() => handleToggleChallenge(opt)} />
              ))}
            </View>
          </View>

          <TouchableOpacity
            onPress={handleScheduleDemo}
            disabled={isSubmitting}
            style={twrnc`bg-black dark:bg-white p-4 rounded-lg mt-8 ${isSubmitting ? 'opacity-50' : ''}`}
          >
            {isSubmitting ? (
              <ActivityIndicator color={twrnc.color('white dark:black')} />
            ) : (
              <Text style={twrnc`text-white dark:text-black text-center text-lg `}>
                Schedule a Demo
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}