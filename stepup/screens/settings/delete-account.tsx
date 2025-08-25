import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
} from 'react-native';
import twrnc from 'twrnc';
import api from 'lib/axios';
import showToast from '../../hooks/useToast';

const tw = twrnc;

const DeleteAccount = () => {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [customReason, setCustomReason] = useState<string>('');
  const [showFinalOptions, setShowFinalOptions] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [deletionConfirmed, setDeletionConfirmed] = useState(false);

  const reasons = [
    'I have a data privacy concern',
    'I created another account',
    'I am spending too much time here',
    'I don’t find it useful',
    'Other',
  ];

  const handleSignOut = () => {
    console.log('User signed out');
  };

  const submitReason = async () => {
    const reasonToSend = selectedReason === 'Other' ? customReason : selectedReason;
    try {
      const response = await api.post("/user/deletemyaccount", { reason: reasonToSend });
      if (response.data.success) {
        showToast("success", "Your Account is scheduled for deletion");
      }
    } catch (err) {
      Alert.alert('Failed to submit reason');
    }
  };

  const handleDelete = async () => {
    setShowModal(false);
    await submitReason();
    setDeletionConfirmed(true);
    handleSignOut();
  };

  const isDeleteDisabled = selectedReason === 'Other' && customReason.trim() === '';

  if (deletionConfirmed) {
    return (
      <View style={tw`flex-1 bg-white justify-center items-center px-6`}>
        <Text style={tw`text-center text-lg text-black`}>
          Your account is scheduled for deletion and will be permanently deleted after 15 days.
        </Text>
        <Text style={tw`mt-4 text-sm text-gray-600 text-center`}>
          For any queries, contact us at:
        </Text>
        <Text style={tw`text-blue-700 font-semibold text-sm mt-1`}>
          globespringcp@gmail.com
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={tw`flex-1 justify-center items-center px-6 py-10`}
    >
      <View style={tw`w-full max-w-md`}>
        <Text style={tw`text-2xl font-bold text-black mb-4 text-center`}>
          Delete Your Account
        </Text>

        <Text style={tw`text-base text-gray-800 mb-2 text-center`}>
          Why are you deleting your account?
        </Text>

        {reasons.map((reason, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => {
              setSelectedReason(reason);
              setShowFinalOptions(true);
            }}
            style={tw`border px-4 py-3 rounded-lg mb-3 ${selectedReason === reason ? 'border-red-500' : 'border-gray-300'
              }`}
          >
            <Text style={tw`text-gray-800`}>{reason}</Text>
          </TouchableOpacity>
        ))}

        {selectedReason === 'Other' && (
          <TextInput
            value={customReason}
            onChangeText={setCustomReason}
            placeholder="Enter your reason..."
            placeholderTextColor="#999"
            multiline
            style={tw`border border-gray-300 p-3 rounded-lg mb-4 text-black`}
          />
        )}

        {showFinalOptions && (
          <View style={tw`mt-4`}>
            <Text style={tw`text-sm text-gray-600 mb-4 text-center`}>
              You can cancel if you changed your mind or proceed to delete your account.
            </Text>

            <View style={tw`flex-row justify-between`}>
              <TouchableOpacity
                onPress={() => {
                  setSelectedReason(null);
                  setShowFinalOptions(false);
                  setCustomReason('');
                }}
                style={tw`px-6 py-3 rounded bg-gray-300`}
              >
                <Text style={tw`text-black font-semibold`}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  if (!isDeleteDisabled) setShowModal(true);
                }}
                style={tw`${isDeleteDisabled ? 'bg-gray-400' : 'bg-red-600'
                  } px-6 py-3 rounded`}
                disabled={isDeleteDisabled}
              >
                <Text style={tw`text-white font-semibold`}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {showModal && (
        <View style={tw`absolute inset-0 bg-black bg-opacity-50 justify-center items-center`}>
          <View style={tw`bg-white w-11/12 p-6 rounded-lg`}>
            <Text style={tw`text-lg font-bold text-center text-red-600 mb-4`}>
              Are you sure you want to delete your account?
            </Text>
            <Text style={tw`text-gray-800 mb-1`}>• All data will be removed</Text>
            <Text style={tw`text-gray-800 mb-1`}>• This action is irreversible</Text>
            <Text style={tw`text-gray-800 mb-3`}>• All your friends and content will be lost</Text>

            <View style={tw`flex-row justify-between mt-4`}>
              <Pressable onPress={() => setShowModal(false)} style={tw`bg-gray-300 px-5 py-2 rounded`}>
                <Text style={tw`text-black`}>Cancel</Text>
              </Pressable>

              <Pressable onPress={handleDelete} style={tw`bg-red-600 px-5 py-2 rounded`}>
                <Text style={tw`text-white`}>Yes, Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default DeleteAccount;
