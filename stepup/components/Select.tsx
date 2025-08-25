import React, { useState } from 'react'
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native'
import { ChevronDown, Check } from 'lucide-react-native'
import { twrnc } from '../lib/twrnc'
import { useTheme } from '../context/ThemeContext'

interface Option {
  label: string
  value: string
}

export function Select({ 
  value,
  onChange,
  options,
  placeholder = "Select option",
  icon: Icon
}: { 
  value: string
  onChange: (value: string) => void
  options: Option[]
  placeholder?: string
  icon?: React.ComponentType<{ size: number, color: string, style?: any }>
}) {
  const { darkMode } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const selectedOption = options.find(opt => opt.value === value)

  return (
    <>
      <TouchableOpacity
        onPress={() => setIsOpen(true)}
        style={twrnc`flex-row items-center justify-between p-4 rounded-lg border ${
          darkMode 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-gray-200'
        }`}
      >
        <View style={twrnc`flex-row items-center`}>
          {Icon && (
            <Icon 
              size={20} 
              color={darkMode ? '#9CA3AF' : '#6B7280'} 
              style={twrnc`mr-2`}
            />
          )}
          <Text style={twrnc`${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            {selectedOption?.label || placeholder}
          </Text>
        </View>
        <ChevronDown size={20} color={darkMode ? '#9CA3AF' : '#6B7280'} />
      </TouchableOpacity>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity
          style={twrnc`flex-1 justify-center items-center bg-black/50`}
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <View 
            style={twrnc`w-11/12 max-w-sm rounded-lg ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            } shadow-xl`}
          >
            <ScrollView style={twrnc`max-h-96`}>
              {options.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={twrnc`flex-row items-center justify-between p-4 border-b ${
                    darkMode ? 'border-gray-700' : 'border-gray-200'
                  }`}
                  onPress={() => {
                    onChange(option.value)
                    setIsOpen(false)
                  }}
                >
                  <Text style={twrnc`${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {option.label}
                  </Text>
                  {value === option.value && (
                    <Check size={20} color={darkMode ? '#60A5FA' : '#2563EB'} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  )
} 