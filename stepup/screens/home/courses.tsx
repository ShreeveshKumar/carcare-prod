"use client"

import { useState, useEffect, useRef } from "react"
import { View, Text, TouchableOpacity, ScrollView, Animated, Easing } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router } from "expo-router"
import { ArrowLeft } from "lucide-react-native"
import { twrnc } from "./lib/twrnc"
import React from "react"

const courses = [
  {
    id: 1,
    title: "1on1 Fluency Course",
    description: "Perfect Fluency in 2 months",
    icon: "🗣️",
    color: "bg-blue-600",
  },
  {
    id: 2,
    title: "Business English Course",
    description: "Nail your corporate game",
    icon: "💼",
    color: "bg-indigo-600",
  },
  {
    id: 3,
    title: "Career Hike Course",
    description: "30% hike in 30 days",
    icon: "📈",
    color: "bg-teal-600",
  },
  {
    id: 4,
    title: "Mission Fluency Kids",
    description: "Super fluency for your child",
    icon: "👶",
    color: "bg-purple-600",
  },
  {
    id: 5,
    title: "1on1 IELTS Training",
    description: "Get 8 band in 1 month",
    icon: "🎓",
    color: "bg-red-600",
  },
  {
    id: 6,
    title: "1on1 OET Training",
    description: "Perfect for UKVI Nurse",
    icon: "🏥",
    color: "bg-green-600",
  },
]

export default function CoursesScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(50)).current
  const [animatedValues, setAnimatedValues] = useState([])

  useEffect(() => {
    // Main screen animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()

    // Staggered animation for each course
    const animations = courses.map(() => ({
      opacity: new Animated.Value(0),
      translateY: new Animated.Value(50),
    }))
    setAnimatedValues(animations)

    animations.forEach((anim, index) => {
      Animated.sequence([
        Animated.delay(index * 100),
        Animated.parallel([
          Animated.timing(anim.opacity, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(anim.translateY, {
            toValue: 0,
            duration: 500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]).start()
    })
  }, [])

  const handleBack = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 50,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.back()
    })
  }

  const handleCourseSelect = (courseId) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 50,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.push(`/course-details/${courseId}`)
    })
  }

  return (
    <View style={twrnc`flex-1 bg-gray-100`}>
      <StatusBar style="dark" />

      {/* Header */}
      <Animated.View
        style={[twrnc`pt-12 px-4 pb-4 flex-row items-center bg-white border-b border-gray-200`, { opacity: fadeAnim }]}
      >
        <TouchableOpacity
          style={twrnc`bg-gray-800 w-12 h-12 rounded-full items-center justify-center mr-4`}
          onPress={handleBack}
        >
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text style={twrnc`text-2xl font-bold text-gray-800`}>1on1 Mentor Led Courses</Text>
      </Animated.View>

      <ScrollView style={twrnc`flex-1 px-4 pt-4`}>
        {courses.map((course, index) => (
          <Animated.View
            key={course.id}
            style={{
              opacity: animatedValues[index]?.opacity || 1,
              transform: [{ translateY: animatedValues[index]?.translateY || 0 }],
            }}
          >
            <TouchableOpacity
              style={twrnc`${course.color} rounded-xl p-4 mb-4 flex-row items-center`}
              onPress={() => handleCourseSelect(course.id)}
              activeOpacity={0.9}
            >
              <View style={twrnc`bg-white w-10 h-10 rounded-full items-center justify-center mr-3`}>
                <Text style={twrnc`text-lg`}>{course.icon}</Text>
              </View>
              <View>
                <Text style={twrnc`text-white font-bold text-lg`}>{course.title}</Text>
                <Text style={twrnc`text-white text-sm`}>{course.description}</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  )
}
