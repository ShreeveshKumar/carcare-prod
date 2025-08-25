"use client"
import  { useEffect, useState, useCallback } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  Modal,
  ActivityIndicator,
  StyleSheet,
} from "react-native"
import { StatusBar } from "expo-status-bar"
import { User, Info, MessageSquare, Search, X, UserPlus, Check, UserX } from "lucide-react-native"
import { router } from "expo-router"
import api from "lib/axios"

// A unified interface for any user profile shown
interface UserProfile {
  _id: string
  fullName: string
  email: string
  status?: boolean
  image?: string
  bio?: string
}

const defaultProfileImage =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1287&auto=format&fit=crop"

export default function FriendsScreen() {
  const [activeTab, setActiveTab] = useState("chats")
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [onlineUsers, setOnlineUsers] = useState<UserProfile[]>([])
  const [friends, setFriends] = useState<UserProfile[]>([])
  const [friendRequests, setFriendRequests] = useState<UserProfile[]>([])
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null)
  const [isFriend, setIsFriend] = useState(false)

  // --- API Functions ---
  const fetchOnlineUsers = useCallback(async () => {
    try {
      const response = await api.get("/get-online-peeps")
      setOnlineUsers(response.data.data || [])
    } catch (err) {
      console.error("Error fetching online users:", err)
    }
  }, [])

  const fetchFriendsList = useCallback(async () => {
    if (activeTab === "friends") setIsLoading(true)
    try {
      const res = await api.get("/get-friend")
      setFriends(res.data.friends || [])
    } catch (err) {
      console.error("Error getting friends list:", err)
    } finally {
      if (activeTab === "friends") setIsLoading(false)
    }
  }, [activeTab])

  const fetchFriendRequests = useCallback(async () => {
    if (activeTab === "requests") setIsLoading(true)
    try {
      const res = await api.get("/get-friend-requests")
      setFriendRequests(res.data.requests || [])
    } catch (err) {
      console.error("Error fetching friend requests:", err)
    } finally {
      if (activeTab === "requests") setIsLoading(false)
    }
  }, [activeTab])

  const checkFriendStatus = async (id: string) => {
    // First, check our local state for a quick answer
    if (friends.some((f) => f._id === id)) {
      setIsFriend(true)
      return
    }
    // If not found, query the API
    try {
      const res = await api.get(`/is-friend/${id}`)
      setIsFriend(res.data.isFriend)
    } catch (err) {
      console.error("Error checking friendship:", err)
      setIsFriend(false) // Assume not a friend on error
    }
  }

  const handleUserPress = async (user: UserProfile) => {
    setSelectedUser(user)
    await checkFriendStatus(user._id)
  }

  const sendFriendRequest = async (id: string) => {
    try {
      await api.post("/add-friend", { userId: id })
      alert("Friend request sent!")
      setSelectedUser(null) // Close modal on success
    } catch (err) {
      console.error("Error sending friend request:", err)
      alert("Failed to send friend request.")
    }
  }

  const acceptFriendRequest = async (id: string) => {
    try {
      await api.post("/accept-friend", { userId: id })
      const acceptedUser = friendRequests.find((req) => req._id === id)
      if (acceptedUser) {
        setFriends((prev) => [acceptedUser, ...prev])
      }
      setFriendRequests((prev) => prev.filter((req) => req._id !== id))
      alert("Friend request accepted!")
    } catch (err) {
      console.error("Error accepting request:", err)
      alert("Failed to accept friend request.")
    }
  }

  const rejectFriendRequest = async (id: string) => {
    try {
      await api.post("/remove-friend", { userId: id })
      setFriendRequests((prev) => prev.filter((u) => u._id !== id))
    } catch (err) {
      console.error("Error rejecting friend request:", err)
    }
  }

  // --- Effects ---
  useEffect(() => {
    fetchOnlineUsers()
  }, [fetchOnlineUsers])

  useEffect(() => {
    if (activeTab === "requests") {
      fetchFriendRequests()
    } else if (activeTab === "friends") {
      fetchFriendsList()
    } else if (activeTab === "chats") {
      // Fetch friends for the chat list as well, but without a loading spinner
      fetchFriendsList()
    }
  }, [activeTab, fetchFriendRequests, fetchFriendsList])

  const handleSettings = () => router.push("/settings")
  const handleChatPress = (id: string) => {
    setSelectedUser(null)
    router.push({ pathname: "/chat/[id]", params: { id } })
  }

  const filteredFriends = friends.filter((friend) =>
    friend.fullName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const renderLoading = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#000" />
    </View>
  )

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</Text>
          <TouchableOpacity style={styles.settingsButton} onPress={handleSettings}>
            <User size={20} color="#374151" />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {["chats", "friends", "requests"].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Search size={20} color="#6B7280" />
          <TextInput
            placeholder="Search friends..."
            placeholderTextColor="#6B7280"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        {activeTab === "chats" && (
          <>
            {/* Online users */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>ONLINE NOW</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.onlineUsersScroll}>
                {onlineUsers.length > 0 ? (
                  onlineUsers.map((user) => (
                    <TouchableOpacity key={user._id} style={styles.onlineUser} onPress={() => handleUserPress(user)}>
                      <View style={styles.onlineUserImageContainer}>
                        <Image source={{ uri: user.image || defaultProfileImage }} style={styles.onlineUserImage} />
                        <View style={styles.onlineIndicator} />
                      </View>
                      <Text style={styles.onlineUserName}>{user.fullName.split(" ")[0]}</Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text style={styles.emptyText}>No one is online right now.</Text>
                )}
              </ScrollView>
            </View>

            {/* Recent chats */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>CHATS</Text>
              {filteredFriends.length > 0 ? (
                filteredFriends.map((friend) => (
                  <TouchableOpacity
                    key={friend._id}
                    style={styles.chatItem}
                    onPress={() => handleChatPress(friend._id)}
                  >
                    <View style={styles.chatImageContainer}>
                      <Image source={{ uri: friend.image || defaultProfileImage }} style={styles.chatImage} />
                      {friend.status && <View style={styles.chatOnlineIndicator} />}
                    </View>
                    <View style={styles.chatContent}>
                      <Text style={styles.chatName}>{friend.fullName}</Text>
                      <Text style={styles.chatPreview} numberOfLines={1}>
                        Click to start a conversation...
                      </Text>
                    </View>
                    <MessageSquare size={20} color="#9CA3AF" />
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.emptyChatText}>Add some friends to start chatting!</Text>
              )}
            </View>
          </>
        )}

        {activeTab === "friends" &&
          (isLoading ? (
            renderLoading()
          ) : (
            <View style={styles.section}>
              {filteredFriends.length === 0 ? (
                <Text style={styles.emptyFriendsText}>You haven't added any friends yet.</Text>
              ) : (
                filteredFriends.map((friend) => (
                  <View key={friend._id} style={styles.friendCard}>
                    <Image source={{ uri: friend.image || defaultProfileImage }} style={styles.friendImage} />
                    <View style={styles.friendContent}>
                      <Text style={styles.friendName}>{friend.fullName}</Text>
                      <Text style={styles.friendEmail}>{friend.email}</Text>
                      <View style={styles.friendStatus}>
                        <View style={[styles.statusDot, { backgroundColor: friend.status ? "#10B981" : "#9CA3AF" }]} />
                        <Text style={styles.statusText}>{friend.status ? "Online" : "Offline"}</Text>
                      </View>
                      <View style={styles.friendActions}>
                        <TouchableOpacity onPress={() => handleUserPress(friend)} style={styles.infoButton}>
                          <Info size={16} color="#374151" />
                          <Text style={styles.infoButtonText}>Info</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleChatPress(friend._id)} style={styles.chatButton}>
                          <MessageSquare size={16} color="white" />
                          <Text style={styles.chatButtonText}>Chat</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                ))
              )}
            </View>
          ))}

        {activeTab === "requests" &&
          (isLoading ? (
            renderLoading()
          ) : (
            <View style={styles.section}>
              {friendRequests.length === 0 ? (
                <Text style={styles.emptyRequestsText}>No pending friend requests</Text>
              ) : (
                friendRequests.map((request) => (
                  <View key={request._id} style={styles.requestCard}>
                    <View style={styles.requestHeader}>
                      <Image source={{ uri: request.image || defaultProfileImage }} style={styles.requestImage} />
                      <View style={styles.requestContent}>
                        <Text style={styles.requestName}>{request.fullName}</Text>
                        <Text style={styles.requestEmail}>{request.email}</Text>
                      </View>
                    </View>
                    <View style={styles.requestActions}>
                      <TouchableOpacity
                        onPress={() => acceptFriendRequest(request._id)}
                        style={styles.acceptButton}
                      >
                        <Check size={16} color="white" />
                        <Text style={styles.acceptButtonText}>Accept</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => rejectFriendRequest(request._id)}
                        style={styles.rejectButton}
                      >
                        <UserX size={16} color="white" />
                        <Text style={styles.rejectButtonText}>Reject</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
              )}
            </View>
          ))}
      </ScrollView>

      {/* Unified User Info Modal */}
      <Modal
        visible={selectedUser !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedUser(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity onPress={() => setSelectedUser(null)} style={styles.modalCloseButton}>
              <X size={24} color="#374151" />
            </TouchableOpacity>

            <View style={styles.modalContent}>
              <Image source={{ uri: selectedUser?.image || defaultProfileImage }} style={styles.modalImage} />
              <Text style={styles.modalName}>{selectedUser?.fullName}</Text>
              <Text style={styles.modalEmail}>{selectedUser?.email}</Text>

              {selectedUser?.bio && <Text style={styles.modalBio}>{selectedUser.bio}</Text>}

              {isFriend ? (
                <TouchableOpacity onPress={() => handleChatPress(selectedUser!._id)} style={styles.messageButton}>
                  <MessageSquare size={16} color="white" />
                  <Text style={styles.messageButtonText}>Message</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => sendFriendRequest(selectedUser!._id)} style={styles.addFriendButton}>
                  <UserPlus size={16} color="white" />
                  <Text style={styles.addFriendButtonText}>Add Friend</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingTop: 44,
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    marginRight: 8,
  },
  activeTab: {
    backgroundColor: "#000",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6B7280",
  },
  activeTabText: {
    color: "white",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: "#111827",
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  onlineUsersScroll: {
    paddingVertical: 8,
  },
  onlineUser: {
    alignItems: "center",
    marginRight: 16,
  },
  onlineUserImageContainer: {
    position: "relative",
  },
  onlineUserImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "white",
  },
  onlineUserName: {
    fontSize: 14,
    color: "#111827",
    marginTop: 8,
    fontWeight: "500",
  },
  emptyText: {
    color: "#6B7280",
    fontSize: 14,
  },
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  chatImageContainer: {
    position: "relative",
    marginRight: 12,
  },
  chatImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  chatOnlineIndicator: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "white",
  },
  chatContent: {
    flex: 1,
  },
  chatName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  chatPreview: {
    fontSize: 14,
    color: "#6B7280",
  },
  emptyChatText: {
    color: "#6B7280",
    textAlign: "center",
    marginTop: 16,
    fontSize: 14,
  },
  emptyFriendsText: {
    color: "#6B7280",
    textAlign: "center",
    marginTop: 32,
    fontSize: 14,
  },
  friendCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  friendImage: {
    width: 80,
    height: 112,
    borderRadius: 8,
    marginRight: 16,
  },
  friendContent: {
    flex: 1,
  },
  friendName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  friendEmail: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
  },
  friendStatus: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    color: "#6B7280",
  },
  friendActions: {
    flexDirection: "row",
    gap: 8,
  },
  infoButton: {
    backgroundColor: "#F3F4F6",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  infoButtonText: {
    color: "#374151",
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "500",
  },
  chatButton: {
    backgroundColor: "#000",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  chatButtonText: {
    color: "white",
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "500",
  },
  emptyRequestsText: {
    color: "#6B7280",
    textAlign: "center",
    fontSize: 14,
  },
  requestCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  requestHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  requestImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  requestContent: {
    flex: 1,
  },
  requestName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  requestEmail: {
    fontSize: 14,
    color: "#6B7280",
  },
  requestActions: {
    flexDirection: "row",
    gap: 8,
  },
  acceptButton: {
    backgroundColor: "#10B981",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  acceptButtonText: {
    color: "white",
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "500",
  },
  rejectButton: {
    backgroundColor: "#EF4444",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  rejectButtonText: {
    color: "white",
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "500",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  modalContainer: {
    backgroundColor: "white",
    borderRadius: 16,
    width: "100%",
    maxWidth: 400,
    padding: 24,
  },
  modalCloseButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  modalContent: {
    alignItems: "center",
  },
  modalImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 16,
  },
  modalName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  modalEmail: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 16,
  },
  modalBio: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 20,
  },
  messageButton: {
    backgroundColor: "#000",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  messageButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  addFriendButton: {
    backgroundColor: "#10B981",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  addFriendButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
})
