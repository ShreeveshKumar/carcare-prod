"use client"

import { useState, useRef, useEffect } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native"
import { StatusBar } from "expo-status-bar"
import { router, useLocalSearchParams } from "expo-router"
import { ArrowLeft, MoreVertical, Send, Paperclip, Mic } from "lucide-react-native"
import { twrnc } from "@/lib/twrnc"
import React from "react"

// Sample chat data
const chatData = {
  1: {
    name: "George the Grammarian",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop",
    messages: [
      {
        id: 1,
        text: "This is Shreevesh right?",
        sender: "them",
        timestamp: "04 May 2025",
      },
      {
        id: 2,
        text: "Yeah! That's me!",
        sender: "me",
        timestamp: "04 May 2025",
      },
    ],
  },
}

export default function ChatScreen() {
  const { id } = useLocalSearchParams()
  const chatId = typeof id === "string" ? id : "1"
  const chat = chatData[chatId]

  const [message, setMessage] = useState("")
  const scrollViewRef = useRef(null)

  const handleBack = () => {
    router.back()
  }

  const handleSend = () => {
    if (message.trim() === "") return

    // In a real app, you would send this to a backend
    setMessage("")
  }

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true })
    }
  }, [chat.messages])

  return (
    <KeyboardAvoidingView
      style={twrnc`flex-1`}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View style={twrnc`flex-1 bg-[#e5ffef]`}>
        <StatusBar style="light" />

        {/* Header */}
        <View style={twrnc`pt-12 px-4 pb-4 flex-row justify-between items-center bg-[#1e3a4c]`}>
          <View style={twrnc`flex-row items-center`}>
            <TouchableOpacity onPress={handleBack} style={twrnc`mr-3`}>
              <ArrowLeft size={24} color="white" />
            </TouchableOpacity>
            <View style={twrnc`flex-row items-center`}>
              <Image source={{ uri: chat.image }} style={twrnc`w-10 h-10 rounded-full mr-3 border border-white`} />
              <Text style={twrnc`text-white text-lg font-medium`}>{chat.name}</Text>
            </View>
          </View>
          <TouchableOpacity>
            <MoreVertical size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Chat Messages */}
        <ScrollView style={twrnc`flex-1 px-4 pt-4`} ref={scrollViewRef} contentContainerStyle={twrnc`pb-4`}>
          {/* Date Separator */}
          <View style={twrnc`flex-row justify-center mb-4`}>
            <View style={twrnc`bg-gray-200 px-3 py-1 rounded-full`}>
              <Text style={twrnc`text-gray-600 text-xs`}>{chat.messages[0].timestamp}</Text>
            </View>
          </View>

          {/* Messages */}
          {chat.messages.map((msg) => (
            <View key={msg.id} style={twrnc`mb-4 ${msg.sender === "me" ? "items-end" : "items-start"}`}>
              {msg.sender === "them" && msg.id === 1 && (
                <View style={twrnc`bg-gray-300 w-32 h-32 rounded-lg mb-2 items-center justify-center`}>
                  <Text style={twrnc`text-white text-2xl font-bold`}>GIF</Text>
                </View>
              )}
              <View
                style={twrnc`px-4 py-3 rounded-2xl max-w-[80%] ${
                  msg.sender === "me"
                    ? "bg-white border border-gray-200 rounded-tr-none"
                    : "bg-white border border-gray-200 rounded-tl-none"
                }`}
              >
                <Text style={twrnc`text-gray-800`}>{msg.text}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Message Input */}
        <View style={twrnc`px-4 py-2 bg-white border-t border-gray-200 flex-row items-center`}>
          <TouchableOpacity style={twrnc`mr-2`}>
            <Paperclip size={24} color="#666" />
          </TouchableOpacity>
          <TextInput
            style={twrnc`flex-1 bg-gray-100 rounded-full px-4 py-2 mr-2 border border-gray-300`}
            placeholder="Type a message..."
            value={message}
            onChangeText={setMessage}
            multiline
          />
          {message.trim() === "" ? (
            <TouchableOpacity style={twrnc`bg-gray-200 w-10 h-10 rounded-full items-center justify-center`}>
              <Mic size={20} color="#666" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={twrnc`bg-gray-800 w-10 h-10 rounded-full items-center justify-center`}
              onPress={handleSend}
            >
              <Send size={20} color="white" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}
