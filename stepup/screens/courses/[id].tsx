"use client"

import React, { useState, useEffect, useRef } from "react"
import { View, Text, TouchableOpacity, ScrollView, Animated, Image, Dimensions, Easing } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router, useLocalSearchParams } from "expo-router"
import { twrnc } from "../lib/twrnc"
import type { ReactNode } from 'react'
import { Users, Clock, Award, BookOpen, ArrowLeft, ChevronUp, ChevronDown, Play } from "lucide-react-native"
const { width } = Dimensions.get("window")

interface Module {
  title: string
  content?: string
  lessons?: string[]
}

interface KeyFeature {
  icon: ReactNode
  title: string
  description: string
}

interface Course {
  title: string
  subtitle: string
  image: any
  instructor?: string
  rating?: number
  students?: number
  duration?: string
  level?: string
  description?: string
  keyFeatures: KeyFeature[]
  modules: Module[]
  skills: string[]
  pricing: {
    extensive?: {
      price: string
      features: string[]
      details?: string[]
    }
    ultimate?: {
      price: string
      features: string[]
      details?: string[]
    }
  }
}

interface Courses {
  [key: string]: Course
}

const courses: Courses = {
  "1": {
    title: "1on1 Fluency Course",
    subtitle: "Perfect Fluency in 2 months",
    instructor: "Sarah Wilson",
    rating: 4.9,
    students: 1234,
    duration: "8 weeks",
    level: "Intermediate",
    description: "Master English fluency with personalized 1-on-1 training.",
    image: require("../assets/course1.jpeg"),
    keyFeatures: [
      {
        icon: <Users size={20} color="#0369A1" />,
        title: "Live 1:1 Classes",
        description: "With Expert Tutors",
      },
      {
        icon: <Clock size={20} color="#0369A1" />,
        title: "Flexible Schedule",
        description: "Learn at your pace",
      },
      {
        icon: <Award size={20} color="#0369A1" />,
        title: "Certification",
        description: "Industry recognized",
      },
      {
        icon: <BookOpen size={20} color="#0369A1" />,
        title: "Personalized Path",
        description: "Customized learning",
      },
    ],
    modules: [
      {
        title: "Getting Started",
        content: "Introduction to the course",
        lessons: ["Course Introduction", "Fluency Assessment"]
      },
      {
        title: "Foundation Skills",
        content: "Basic communication skills",
        lessons: ["Pronunciation Basics", "Common Expressions"]
      },
    ],
    skills: [
      "Conversational speaking",
      "Fluent thinking in English",
      "Vocabulary building",
      "Pronunciation mastery",
    ],
    pricing: {
      extensive: {
        price: "₹125",
        features: [
          "Dedicated Certified Personal Trainer",
          "Assessment & Level-Based Improvement",
        ],
      },
      ultimate: {
        price: "₹155",
        features: [
          "All Extensive features",
          "Priority support",
          "Advanced resources",
        ],
      },
    },
  },
  "2": {
    title: "Master in Business Communication",
    subtitle: "Practical Office communication in 3 months",
    instructor: "John Smith",
    rating: 4.8,
    students: 987,
    duration: "12 weeks",
    level: "All Levels",
    description: "Master business communication skills",
    image: require("../assets/course2.jpeg"),
    keyFeatures: [
      {
        icon: <Users size={20} color="#0369A1" />,
        title: "Industry Experts",
        description: "Learn from the best",
      },
      {
        icon: <BookOpen size={20} color="#0369A1" />,
        title: "Real Scenarios",
        description: "Practical training",
      },
    ],
    modules: [
      {
        title: "Business Writing",
        content: "Master professional writing",
        lessons: ["Email Writing", "Report Writing"],
      },
    ],
    skills: [
      "Business writing",
      "Meeting facilitation",
      "Presentation skills",
    ],
    pricing: {
      extensive: {
        price: "₹225",
        features: ["Dedicated Business Trainer"],
      },
    },
  },
  "3": {
    title: "Career Leap",
    subtitle: "30% hike in 30 days",
    instructor: "Emily Brown",
    rating: 4.9,
    students: 756,
    duration: "4 weeks",
    level: "Professional",
    description: "Accelerate your career growth",
    image: require("../assets/course3.jpeg"),
    keyFeatures: [
      {
        icon: <Users size={20} color="#0369A1" />,
        title: "Interview Prep",
        description: "Expert coaching",
      },
      {
        icon: <Award size={20} color="#0369A1" />,
        title: "Resume Building",
        description: "Stand out",
      },
    ],
    modules: [
      {
        title: "Career Strategy",
        content: "Plan your growth",
        lessons: ["Goal Setting", "Action Planning"],
      },
    ],
    skills: [
      "Interview skills",
      "Resume writing",
      "Negotiation",
    ],
    pricing: {
      extensive: {
        price: "₹30,000",
        features: ["1-on-1 Coaching"],
      },
    },
  },
}

export default function CourseDetailsScreen() {
  const { id } = useLocalSearchParams()
  const courseId = typeof id === "string" ? id : "1"
  const course = courses[courseId]
  
  const [expandedModule, setExpandedModule] = useState<number | null>(null)
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(50)).current
  const scrollY = useRef(new Animated.Value(0)).current

  // Header animation
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: "clamp",
  })

  useEffect(() => {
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

  const toggleModule = (index: number) => {
    setExpandedModule(expandedModule === index ? null : index)
  }

  return (
    <View style={twrnc`flex-1 bg-white`}>
      <StatusBar style="light" />

      {/* Animated Header */}
      <Animated.View
        style={[
          twrnc`absolute top-0 left-0 right-0 z-10 pt-12 px-4 pb-4 flex-row items-center bg-white border-b border-gray-200`,
          { opacity: headerOpacity },
        ]}
      >
        <TouchableOpacity
          style={twrnc`bg-gray-800 w-12 h-12 rounded-full items-center justify-center mr-4`}
          onPress={handleBack}
        >
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text style={twrnc`text-xl font-bold text-gray-800`} numberOfLines={1}>
          {course.title}
        </Text>
      </Animated.View>

      <ScrollView
        style={twrnc`flex-1`}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {/* Course Header */}
          <View style={twrnc`bg-blue-600 pt-12 px-4 pb-6`}>
            <TouchableOpacity
              style={twrnc`bg-white/20 w-12 h-12 rounded-full items-center justify-center mb-4`}
              onPress={handleBack}
            >
              <ArrowLeft size={20} color="white" />
            </TouchableOpacity>
            <Text style={twrnc`text-2xl font-bold text-white mb-1`}>{course.title}</Text>
            <Text style={twrnc`text-white text-opacity-90 mb-4`}>{course.subtitle}</Text>

            <TouchableOpacity style={twrnc`bg-white py-3 rounded-lg items-center mb-2`} onPress={() => router.push("/book-demo")}>
              <Text style={twrnc`text-blue-600 font-bold text-lg`}>Book a Demo</Text>
            </TouchableOpacity>
          </View>

          {/* Course Description */}
          <View style={twrnc`bg-white mt-2 px-4 py-6`}>
            <Text style={twrnc`text-xl font-semibold text-gray-900 mb-3`}>About This Course</Text>
            <Text style={twrnc`text-gray-600 leading-relaxed`}>{course.description}</Text>
          </View>

          {/* Course Modules */}
          <View style={twrnc`bg-white mt-2 px-4 py-6`}>
            <Text style={twrnc`text-xl font-semibold text-gray-900 mb-4`}>Course Content</Text>

            {course.modules.map((module, index) => (
              <Animated.View
                key={index}
                style={{
                  opacity: fadeAnim,
                  transform: [
                    {
                      translateY: slideAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [20, 0],
                      }),
                    },
                  ],
                }}
              >
                <TouchableOpacity
                  style={twrnc`bg-gray-50 rounded-xl mb-3 overflow-hidden border border-gray-200`}
                  onPress={() => toggleModule(index)}
                  activeOpacity={0.7}
                >
                  <View style={twrnc`p-4 flex-row justify-between items-center`}>
                    <View style={twrnc`flex-1`}>
                      <Text style={twrnc`text-lg font-medium text-gray-900`}>{module.title}</Text>
                      {module.content && (
                        <Text style={twrnc`text-gray-600`}>{module.content}</Text>
                      )}
                    </View>
                    {expandedModule === index ? (
                      <ChevronUp size={24} color="#4B5563" />
                    ) : (
                      <ChevronDown size={24} color="#4B5563" />
                    )}
                  </View>

                  {expandedModule === index && module.lessons && module.lessons.length > 0 && (
                    <View style={twrnc`border-t border-gray-200 p-4`}>
                      {module.lessons.map((lesson, lessonIndex) => {
                        const lessons = module.lessons
                        if (!lessons) return null
                        
                        return (
                          <View
                            key={lessonIndex}
                            style={twrnc`flex-row items-center mb-2 ${
                              lessonIndex < lessons.length - 1 ? "border-b border-gray-200 pb-2" : ""
                            }`}
                          >
                            <View style={twrnc`w-8 h-8 rounded-full bg-blue-100 items-center justify-center mr-3`}>
                              <Play size={16} color="#2563EB" />
                            </View>
                            <Text style={twrnc`flex-1 text-gray-700`}>{lesson}</Text>
                          </View>
                        )
                      })}
                    </View>
                  )}
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  )
} 