"use client"

import { useState, useEffect, useRef } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native"
import { StatusBar } from "expo-status-bar"
import { ArrowLeft, Send, Phone, Video, MoreVertical, Smile } from "lucide-react-native"
import { router, useLocalSearchParams } from "expo-router"
import api from "lib/axios"

interface Message {
  _id: string
  text: string
  senderId: string
  receiverId: string
  timestamp: string
  isMe: boolean
}

interface ChatUser {
  _id: string
  fullName: string
  image?: string
  status?: boolean
}

const defaultProfileImage =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1287&auto=format&fit=crop"

export default function ChatScreen() {
  const { id } = useLocalSearchParams()
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [chatUser, setChatUser] = useState<ChatUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const flatListRef = useRef<FlatList>(null)

  // Mock API functions - replace with your actual API calls
  const fetchChatUser = async (userId: string) => {
    try {
      // Replace with your actual API call
      const response = await api.get(`/user/${userId}`)
      setChatUser(response.data.user)
    } catch (err) {
      console.error("Error fetching chat user:", err)
      // Mock data for demo
      setChatUser({
        _id: userId as string,
        fullName: "John Doe",
        image: defaultProfileImage,
        status: true,
      })
    }
  }

  const fetchMessages = async (userId: string) => {
    try {
      // Replace with your actual API call
      const response = await api.get(`/messages/${userId}`)
      setMessages(response.data.messages || [])
    } catch (err) {
      console.error("Error fetching messages:", err)
      // Mock messages for demo
      setMessages([
        {
          _id: "1",
          text: "Hey! How are you doing?",
          senderId: userId as string,
          receiverId: "currentUserId",
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          isMe: false,
        },
        {
          _id: "2",
          text: "I'm doing great! Thanks for asking. How about you?",
          senderId: "currentUserId",
          receiverId: userId as string,
          timestamp: new Date(Date.now() - 3000000).toISOString(),
          isMe: true,
        },
        {
          _id: "3",
          text: "That's awesome! I'm doing well too. Want to practice some English conversation?",
          senderId: userId as string,
          receiverId: "currentUserId",
          timestamp: new Date(Date.now() - 1800000).toISOString(),
          isMe: false,
        },
        {
          _id: "4",
          text: "That sounds like a great idea. Should we start with some basic topics?",
          senderId: "currentUserId",
          receiverId: userId as string,
          timestamp: new Date(Date.now() - 900000).toISOString(),
          isMe: true,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim()) return

    const tempMessage: Message = {
      _id: Date.now().toString(),
      text: newMessage.trim(),
      senderId: "currentUserId",
      receiverId: id as string,
      timestamp: new Date().toISOString(),
      isMe: true,
    }

    setMessages((prev) => [...prev, tempMessage])
    setNewMessage("")

    try {
      // Replace with your actual API call
      await api.post("/send-message", {
        receiverId: id,
        text: newMessage.trim(),
      })
    } catch (err) {
      console.error("Error sending message:", err)
    }
  }

  useEffect(() => {
    if (id) {
      fetchChatUser(id as string)
      fetchMessages(id as string)
    }
  }, [id])

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true })
      }, 100)
    }
  }, [messages])

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[styles.messageContainer, item.isMe ? styles.myMessage : styles.theirMessage]}>
      <View style={[styles.messageBubble, item.isMe ? styles.myMessageBubble : styles.theirMessageBubble]}>
        <Text style={[styles.messageText, item.isMe ? styles.myMessageText : styles.theirMessageText]}>
          {item.text}
        </Text>
      </View>
      <Text style={[styles.messageTime, item.isMe ? styles.myMessageTime : styles.theirMessageTime]}>
        {formatTime(item.timestamp)}
      </Text>
    </View>
  )

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading chat...</Text>
      </View>
    )
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft size={24} color="#111827" />
          </TouchableOpacity>
          <View style={styles.userInfo}>
            <Image source={{ uri: chatUser?.image || defaultProfileImage }} style={styles.headerImage} />
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{chatUser?.fullName}</Text>
              <Text style={styles.userStatus}>{chatUser?.status ? "Online" : "Last seen recently"}</Text>
            </View>
          </View>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Phone size={20} color="#374151" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Video size={20} color="#374151" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <MoreVertical size={20} color="#374151" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item._id}
        renderItem={renderMessage}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <TouchableOpacity style={styles.emojiButton}>
            <Smile size={24} color="#6B7280" />
          </TouchableOpacity>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor="#9CA3AF"
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
            maxLength={1000}
          />
          <TouchableOpacity
            style={[styles.sendButton, newMessage.trim() ? styles.sendButtonActive : styles.sendButtonInactive]}
            onPress={sendMessage}
            disabled={!newMessage.trim()}
          >
            <Send size={20} color={newMessage.trim() ? "white" : "#9CA3AF"} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },
  loadingText: {
    fontSize: 16,
    color: "#6B7280",
  },
  header: {
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingTop: 44,
    paddingBottom: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  backButton: {
    marginRight: 12,
    padding: 4,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  headerImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  userStatus: {
    fontSize: 14,
    color: "#6B7280",
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  messageContainer: {
    marginBottom: 16,
    maxWidth: "80%",
  },
  myMessage: {
    alignSelf: "flex-end",
    alignItems: "flex-end",
  },
  theirMessage: {
    alignSelf: "flex-start",
    alignItems: "flex-start",
  },
  messageBubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    marginBottom: 4,
  },
  myMessageBubble: {
    backgroundColor: "#000",
    borderBottomRightRadius: 4,
  },
  theirMessageBubble: {
    backgroundColor: "white",
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  myMessageText: {
    color: "white",
  },
  theirMessageText: {
    color: "#111827",
  },
  messageTime: {
    fontSize: 12,
    marginHorizontal: 4,
  },
  myMessageTime: {
    color: "#6B7280",
    textAlign: "right",
  },
  theirMessageTime: {
    color: "#6B7280",
    textAlign: "left",
  },
  inputContainer: {
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F3F4F6",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 48,
  },
  emojiButton: {
    marginRight: 8,
    padding: 4,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  sendButtonActive: {
    backgroundColor: "#000",
  },
  sendButtonInactive: {
    backgroundColor: "transparent",
  },
})
