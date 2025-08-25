import React, { useState } from 'react'
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native'
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react-native'
import { twrnc } from '../lib/twrnc'
import { useTheme } from '../context/ThemeContext'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function DatePicker({ 
  value, 
  onChange,
  placeholder = "Select date"
}: { 
  value: Date | null
  onChange: (date: Date) => void
  placeholder?: string
}) {
  const { darkMode } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>(value || new Date())
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const firstDayOfMonth = new Date(year, month, 1).getDay()
    
    const days: Array<{ date: Date | null, isCurrentMonth: boolean }> = []
    
    // Add empty days for previous month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push({ date: null, isCurrentMonth: false })
    }
    
    // Add days for current month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ 
        date: new Date(year, month, i),
        isCurrentMonth: true 
      })
    }
    
    // Add empty days for next month to complete the grid
    const remainingDays = 42 - days.length // 6 rows * 7 days = 42
    for (let i = 0; i < remainingDays; i++) {
      days.push({ date: null, isCurrentMonth: false })
    }
    
    return days
  }

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date)
    onChange(date)
    setIsOpen(false)
  }

  const isSelected = (date: Date) => {
    return selectedDate && 
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
  }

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
          <Calendar 
            size={20} 
            color={darkMode ? '#9CA3AF' : '#6B7280'} 
            style={twrnc`mr-2`}
          />
          <Text style={twrnc`${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            {value 
              ? value.toLocaleDateString('en-US', { 
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })
              : placeholder
            }
          </Text>
        </View>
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
            {/* Header */}
            <View style={twrnc`flex-row items-center justify-between p-4 border-b ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <TouchableOpacity onPress={handlePrevMonth}>
                <ChevronLeft size={24} color={darkMode ? '#9CA3AF' : '#6B7280'} />
              </TouchableOpacity>
              
              <Text style={twrnc`text-lg font-semibold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </Text>
              
              <TouchableOpacity onPress={handleNextMonth}>
                <ChevronRight size={24} color={darkMode ? '#9CA3AF' : '#6B7280'} />
              </TouchableOpacity>
            </View>

            {/* Days of week */}
            <View style={twrnc`flex-row justify-around py-2 ${
              darkMode ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
              {DAYS.map(day => (
                <Text 
                  key={day}
                  style={twrnc`text-sm font-medium ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  {day}
                </Text>
              ))}
            </View>

            {/* Calendar grid */}
            <View style={twrnc`p-2`}>
              <View style={twrnc`flex-row flex-wrap`}>
                {getDaysInMonth(currentMonth).map((day, index) => (
                  <TouchableOpacity
                    key={index}
                    style={twrnc`w-1/7 aspect-square items-center justify-center ${
                      day.date && isSelected(day.date)
                        ? darkMode
                          ? 'bg-blue-600'
                          : 'bg-blue-500'
                        : 'transparent'
                    }`}
                    onPress={() => day.date && handleSelectDate(day.date)}
                    disabled={!day.date}
                  >
                    {day.date && (
                      <Text style={twrnc`text-base ${
                        isSelected(day.date)
                          ? 'text-white font-semibold'
                          : darkMode
                            ? day.isCurrentMonth
                              ? 'text-gray-300'
                              : 'text-gray-600'
                            : day.isCurrentMonth
                              ? 'text-gray-700'
                              : 'text-gray-400'
                      } ${
                        isToday(day.date) && !isSelected(day.date)
                          ? darkMode
                            ? 'text-blue-400'
                            : 'text-blue-600'
                          : ''
                      }`}>
                        {day.date.getDate()}
                      </Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Footer */}
            <View style={twrnc`flex-row justify-end p-4 border-t ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <TouchableOpacity
                onPress={() => setIsOpen(false)}
                style={twrnc`px-4 py-2 rounded-md ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-100'
                }`}
              >
                <Text style={twrnc`${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  )
} 