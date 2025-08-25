"use client"

import { useState } from "react"
import { View, Text, Image, TouchableOpacity } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router } from "expo-router"
import { twrnc } from "./lib/twrnc"
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated"
import { GestureDetector, Gesture } from "react-native-gesture-handler"
import React from "react"

const slides = [
  {
    id: 1,
    title: "Begin your fluency journey with",
    subtitle: "FLUENT LIFE",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1288&auto=format&fit=crop",
    description: "Improve Spoken English",
  },
  {
    id: 2,
    title: "Practice with native speakers",
    subtitle: "ANYTIME, ANYWHERE",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1288&auto=format&fit=crop",
    description: "Connect with global community",
  },
  {
    id: 3,
    title: "Track your progress",
    subtitle: "GROW EVERYDAY",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=1288&auto=format&fit=crop",
    description: "Personalized learning path",
  },
]

export default function LandingScreen() {
  const [activeSlide, setActiveSlide] = useState(0)
  const translateX = useSharedValue(0)

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX
    })
    .onEnd((e) => {
      if (e.translationX < -50 && activeSlide < slides.length - 1) {
        setActiveSlide(activeSlide + 1)
      } else if (e.translationX > 50 && activeSlide > 0) {
        setActiveSlide(activeSlide - 1)
      }
      translateX.value = withSpring(0)
    })

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    }
  })

  const handleLogin = () => {
    router.replace("/")
  }

  return (
    <View style={twrnc`flex-1 bg-[#001233]`}>
      <StatusBar style="light" />

      <GestureDetector gesture={panGesture}>
        <Animated.View style={[twrnc`flex-1 justify-center items-center px-6`, animatedStyle]}>
          <View style={twrnc`w-full items-center mb-6`}>
            <Text style={twrnc`text-white text-xl text-center`}>{slides[activeSlide].title}</Text>
            <Text style={twrnc`text-white text-4xl font-bold text-center mt-2`}>{slides[activeSlide].subtitle}</Text>
          </View>

          <View style={twrnc`w-64 h-64 rounded-full overflow-hidden border-4 border-yellow-400 mb-8`}>
            <Image source={{ uri: slides[activeSlide].image }} style={twrnc`w-full h-full`} resizeMode="cover" />
          </View>

          <Text style={twrnc`text-white text-xl font-medium text-center mb-12`}>{slides[activeSlide].description}</Text>

          <View style={twrnc`flex-row justify-center mb-12`}>
            {slides.map((_, index) => (
              <View
                key={index}
                style={twrnc`w-2 h-2 rounded-full mx-1 ${index === activeSlide ? "bg-white w-6" : "bg-gray-500"}`}
              />
            ))}
          </View>

          <TouchableOpacity
            style={twrnc`w-full bg-white rounded-full py-4 flex-row justify-center items-center mb-4`}
            onPress={handleLogin}
          >
            <Text style={twrnc`text-gray-800 font-medium text-base`}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleLogin}>
            <Text style={twrnc`text-white text-base font-medium`}>Continue with Email</Text>
          </TouchableOpacity>

          <View style={twrnc`absolute bottom-8 px-6 w-full`}>
            <Text style={twrnc`text-gray-400 text-xs text-center`}>
              This app is designed for domestic use only; international access is not supported. By continuing, you
              agree to the app's <Text style={twrnc`text-white underline`}>Terms & Conditions</Text> and{" "}
              <Text style={twrnc`text-white underline`}>Privacy Policy</Text>
            </Text>
          </View>
        </Animated.View>
      </GestureDetector>
    </View>
  )
}
