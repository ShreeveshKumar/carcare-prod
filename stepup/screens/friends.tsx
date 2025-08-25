"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, ScrollView, Image, TextInput, Modal } from "react-native"
import { StatusBar } from "expo-status-bar"
import { User, Info, MessageSquare, Search, X } from "lucide-react-native"
import { twrnc } from "./lib/twrnc"
import { router } from "expo-router"
import React from "react"

// Random profile images
const profileImages = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1287&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1287&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1287&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1287&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1287&auto=format&fit=crop",
]

const friendsData = [
  {
    id: 1,
    name: "George",
    title: "The Grammarian",
    location: "Thiruvananthapuram, India",
    description: "Chat with me to learn grammar and improve your English vocabulary!",
    online: true,
    image: profileImages[0],
    lastMessage: "Hello! How can I help you with grammar today?",
    time: "10:30 AM",
  },
  {
    id: 2,
    name: "Riya",
    title: "From FluentLife",
    location: "Kurla",
    description: "A bot that will help you navigate the app with minimal difficulty!",
    online: true,
    image: profileImages[1],
    lastMessage: "Welcome to FluentLife! Let me know if you need any help.",
    time: "Yesterday",
  },
  {
    id: 3,
    name: "Gabbie",
    title: "Conversation Expert",
    location: "Nainital, India",
    description: "Practice natural conversations with me to improve your fluency!",
    online: true,
    image: profileImages[2],
    lastMessage: "Let's practice some conversation starters for business meetings.",
    time: "2 days ago",
  },
  {
    id: 4,
    name: "Sarah",
    title: "Pronunciation Coach",
    location: "London, UK",
    description: "Perfect your accent and sound like a native speaker!",
    online: false,
    image: profileImages[3],
    lastMessage: "Try pronouncing these words: through, thought, thorough.",
    time: "3 days ago",
  },
  {
    id: 5,
    name: "Michael",
    title: "Business English Tutor",
    location: "New York, USA",
    description: "Specialize in corporate communication and presentations",
    online: true,
    image: profileImages[4],
    lastMessage: "Here's the presentation template we discussed.",
    time: "1 week ago",
  },
]

export default function FriendsScreen() {
  const [activeTab, setActiveTab] = useState("friends")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFriend, setSelectedFriend] = useState(null)
  const [showFriendModal, setShowFriendModal] = useState(false)

  const handleSettings = () => {
    router.push("/settings")
  }

  const handleViewInfo = (friend: React.SetStateAction<null>) => {
    setSelectedFriend(friend)
    setShowFriendModal(true)
  }

  const handleChatNow = (friend) => {
    router.push(`/chat/${friend.id}`)
  }

  const filteredFriends = friendsData.filter(
    (friend) =>
      friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      friend.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <View style={twrnc`flex-1 bg-gray-100`}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={twrnc`pt-12 px-4 pb-4 flex-row justify-between items-center bg-white border-b border-gray-200`}>
        <Text style={twrnc`text-2xl font-bold text-gray-800`}>Friends</Text>
        <TouchableOpacity
          style={twrnc`bg-gray-800 w-10 h-10 rounded-full items-center justify-center`}
          onPress={handleSettings}
          activeOpacity={0.7}
        >
          <User size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={twrnc`flex-row px-4 py-3 bg-white border-b border-gray-200`}>
        <TouchableOpacity
          style={twrnc`py-2 px-6 rounded-full mr-2 ${
            activeTab === "friends" ? "bg-gray-800" : "bg-gray-200 border border-gray-300"
          }`}
          onPress={() => setActiveTab("friends")}
          activeOpacity={0.7}
        >
          <Text style={twrnc`font-medium ${activeTab === "friends" ? "text-white" : "text-gray-800"}`}>Friends</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={twrnc`py-2 px-6 rounded-full ${
            activeTab === "chats" ? "bg-gray-800" : "bg-gray-200 border border-gray-300"
          }`}
          onPress={() => setActiveTab("chats")}
          activeOpacity={0.7}
        >
          <Text style={twrnc`font-medium ${activeTab === "chats" ? "text-white" : "text-gray-800"}`}>Chats</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={twrnc`px-4 py-3 bg-white border-b border-gray-200`}>
        <View style={twrnc`flex-row items-center bg-gray-100 rounded-full px-4 py-2 border border-gray-300`}>
          <Search size={18} color="#666" style={twrnc`mr-2`} />
          <TextInput
            placeholder="Search friends..."
            style={twrnc`flex-1 text-gray-800`}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView style={twrnc`flex-1 px-4 pt-3 bg-gray-100`}>
        {activeTab === "friends"
          ? // Friends List
            filteredFriends.map((friend) => (
              <View key={friend.id} style={twrnc`bg-gray-200 rounded-xl p-4 mb-4 border border-gray-300`}>
                <View style={twrnc`flex-row items-center mb-1`}>
                  <View style={twrnc`bg-gray-300 rounded-full p-1 mr-2`}>
                    <Text style={twrnc`text-gray-600`}>📍</Text>
                  </View>
                  <Text style={twrnc`text-gray-600`}>{friend.location}</Text>
                  <View style={twrnc`ml-auto flex-row items-center`}>
                    <View style={twrnc`w-2 h-2 rounded-full ${friend.online ? "bg-green-500" : "bg-gray-400"} mr-1`} />
                    <Text style={twrnc`text-gray-600`}>{friend.online ? "Online" : "Offline"}</Text>
                  </View>
                </View>

                <View style={twrnc`flex-row`}>
                  <View style={twrnc`flex-1`}>
                    <Text style={twrnc`text-2xl font-bold text-gray-800 mb-1`}>{friend.name}</Text>
                    <Text style={twrnc`text-gray-600 mb-1`}>{friend.title}</Text>
                    <Text style={twrnc`text-gray-600 mb-4`}>{friend.description}</Text>

                    <View style={twrnc`flex-row justify-end gap-2`}>
                      <TouchableOpacity
                        style={twrnc`bg-gray-300 rounded-md py-2 px-4 flex-row items-center border border-gray-400`}
                        activeOpacity={0.7}
                        onPress={() => handleViewInfo(friend)}
                      >
                        <Info size={16} color="#333" style={twrnc`mr-1`} />
                        <Text style={twrnc`text-gray-800`}>View info</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={twrnc`bg-gray-800 rounded-md py-2 px-4 flex-row items-center border border-gray-600`}
                        activeOpacity={0.7}
                        onPress={() => handleChatNow(friend)}
                      >
                        <MessageSquare size={16} color="white" style={twrnc`mr-1`} />
                        <Text style={twrnc`text-white font-medium`}>Chat Now</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <Image
                    source={{ uri: friend.image }}
                    style={twrnc`w-20 h-28 ml-2 rounded-lg border-2 border-white`}
                  />
                </View>
              </View>
            ))
          : // Chats List
            filteredFriends.map((friend) => (
              <TouchableOpacity
                key={friend.id}
                style={twrnc`flex-row items-center bg-white rounded-xl p-3 mb-3 border border-gray-300`}
                activeOpacity={0.7}
                onPress={() => handleChatNow(friend)}
              >
                <View style={twrnc`relative`}>
                  <Image
                    source={{ uri: friend.image }}
                    style={twrnc`w-14 h-14 rounded-full mr-3 border-2 ${friend.online ? "border-green-500" : "border-gray-300"}`}
                  />
                  {friend.online && (
                    <View
                      style={twrnc`absolute bottom-0 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-white`}
                    />
                  )}
                </View>
                <View style={twrnc`flex-1`}>
                  <View style={twrnc`flex-row justify-between items-center`}>
                    <Text style={twrnc`font-bold text-gray-800 text-base`}>{friend.name}</Text>
                    <Text style={twrnc`text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full`}>{friend.time}</Text>
                  </View>
                  <Text style={twrnc`text-gray-700 text-sm mt-1`} numberOfLines={1}>
                    {friend.lastMessage}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
      </ScrollView>

      {/* Friend Info Modal */}
      <Modal
        visible={showFriendModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowFriendModal(false)}
      >
        <View style={twrnc`flex-1 bg-black bg-opacity-50 justify-center items-center`}>
          <View style={twrnc`bg-white rounded-xl w-11/12 p-6`}>
            <View style={twrnc`flex-row justify-between items-center mb-4`}>
              <Text style={twrnc`text-2xl font-bold text-gray-800`}>{selectedFriend?.name}</Text>
              <TouchableOpacity onPress={() => setShowFriendModal(false)}>
                <X size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <Text style={twrnc`text-gray-600 mb-4`}>{selectedFriend?.title}</Text>

            <Text style={twrnc`text-gray-800 mb-6`}>{selectedFriend?.description}</Text>

            <View style={twrnc`flex-row items-center mb-2`}>
              <View
                style={twrnc`w-2 h-2 rounded-full ${selectedFriend?.online ? "bg-green-500" : "bg-gray-400"} mr-2`}
              />
              <Text style={twrnc`text-gray-600`}>{selectedFriend?.online ? "Online" : "Offline"}</Text>
            </View>

            <TouchableOpacity
              style={twrnc`bg-gray-800 rounded-md py-3 items-center mt-4`}
              onPress={() => {
                setShowFriendModal(false)
                handleChatNow(selectedFriend)
              }}
            >
              <Text style={twrnc`text-white font-medium`}>Continue Chat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}
