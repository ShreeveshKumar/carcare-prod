"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, ScrollView } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router } from "expo-router"
import { twrnc } from "../lib/twrnc"

export default function BookDemoScreen() {
  const [occupation, setOccupation] = useState("")
  const [learningFocus, setLearningFocus] = useState("")
  const [preferredTime, setPreferredTime] = useState("")

  const handleBack = () => {
    router.back()
  }

  const handleSchedule = () => {
    // Handle scheduling logic
    router.back()
  }

  return (
    <View style={twrnc`flex-1 bg-gray-100`}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={twrnc`pt-12 px-4 pb-4 flex-row items-center`}>
        <TouchableOpacity
          style={twrnc`bg-gray-800 w-12 h-12 rounded-full items-center justify-center mr-4`}
          onPress={handleBack}
        >
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text style={twrnc`text-2xl font-bold text-gray-800`}>Book a demo</Text>
      </View>

      <ScrollView style={twrnc`flex-1 px-4`}>
        <Text style={twrnc`text-2xl font-bold text-gray-800 mb-2`}>Hey, Shreevesh</Text>
        <Text style={twrnc`text-gray-600 mb-8`}>Just a few more details before we confirm your demo</Text>

        {/* Question 1 */}
        <View style={twrnc`mb-6`}>
          <Text style={twrnc`text-lg font-medium text-gray-800 mb-3`}>1. What describes you best?</Text>
          <View style={twrnc`flex-row flex-wrap gap-3`}>
            {["Student", "Working Professional", "Home Maker", "Other"].map((item) => (
              <TouchableOpacity
                key={item}
                style={twrnc`py-3 px-6 rounded-lg ${occupation === item ? "bg-blue-500" : "bg-gray-200"}`}
                onPress={() => setOccupation(item)}
              >
                <Text style={twrnc`font-medium ${occupation === item ? "text-white" : "text-gray-800"}`}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Question 2 */}
        <View style={twrnc`mb-6`}>
          <Text style={twrnc`text-lg font-medium text-gray-800 mb-3`}>2. What is your learning focus?</Text>
          <View style={twrnc`flex-row flex-wrap gap-3`}>
            {["Advance Fluency", "Business English", "Socialization"].map((item) => (
              <TouchableOpacity
                key={item}
                style={twrnc`py-3 px-6 rounded-lg ${learningFocus === item ? "bg-blue-500" : "bg-gray-200"}`}
                onPress={() => setLearningFocus(item)}
              >
                <Text style={twrnc`font-medium ${learningFocus === item ? "text-white" : "text-gray-800"}`}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Question 3 */}
        <View style={twrnc`mb-10`}>
          <Text style={twrnc`text-lg font-medium text-gray-800 mb-3`}>3. What is your preferred time for a class?</Text>
          <View style={twrnc`flex-row flex-wrap gap-3`}>
            {["Morning", "Afternoon", "Evening"].map((item) => (
              <TouchableOpacity
                key={item}
                style={twrnc`py-3 px-6 rounded-lg ${preferredTime === item ? "bg-blue-500" : "bg-gray-200"}`}
                onPress={() => setPreferredTime(item)}
              >
                <Text style={twrnc`font-medium ${preferredTime === item ? "text-white" : "text-gray-800"}`}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Schedule Button */}
        <TouchableOpacity
          style={twrnc`bg-gray-800 py-4 rounded-lg items-center mb-8 ${
            !occupation || !learningFocus || !preferredTime ? "opacity-50" : ""
          }`}
          onPress={handleSchedule}
          disabled={!occupation || !learningFocus || !preferredTime}
        >
          <Text style={twrnc`text-white font-bold text-lg`}>Schedule a Demo</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}
