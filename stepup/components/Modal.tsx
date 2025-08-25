import React from 'react';
import { Modal as RNModal, View, Text, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { twrnc } from '../lib/twrnc';
import { useTheme } from '../context/ThemeContext';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  message: string;
  primaryAction?: {
    label: string;
    onPress: () => void;
    variant?: 'danger' | 'primary';
  };
  secondaryAction?: {
    label: string;
    onPress: () => void;
  };
}

export function Modal({
  visible,
  onClose,
  title,
  message,
  primaryAction,
  secondaryAction,
}: ModalProps) {
  useTheme();

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={twrnc`flex-1 justify-center items-center bg-black bg-opacity-50`}>
          <TouchableWithoutFeedback>
            <View style={twrnc`bg-white dark:bg-gray-900 rounded-2xl p-6 mx-4 w-full max-w-sm shadow-xl`}>
              <Text style={twrnc`text-xl font-semibold text-gray-900 dark:text-white mb-2`}>
                {title}
              </Text>
              <Text style={twrnc`text-gray-600 dark:text-gray-400 mb-6`}>
                {message}
              </Text>
              
              <View style={twrnc`flex-row justify-end space-x-3`}>
                {secondaryAction && (
                  <TouchableOpacity
                    onPress={secondaryAction.onPress}
                    style={twrnc`px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800`}
                  >
                    <Text style={twrnc`text-gray-700 dark:text-gray-300 font-medium`}>
                      {secondaryAction.label}
                    </Text>
                  </TouchableOpacity>
                )}
                
                {primaryAction && (
                  <TouchableOpacity
                    onPress={primaryAction.onPress}
                    style={twrnc`px-4 py-2 rounded-lg ${
                      primaryAction.variant === 'danger' 
                        ? 'bg-red-600' 
                        : 'bg-blue-600'
                    }`}
                  >
                    <Text style={twrnc`text-white font-medium`}>
                      {primaryAction.label}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </RNModal>
  );
} 