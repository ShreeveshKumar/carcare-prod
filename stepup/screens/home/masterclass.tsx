"use client"
import React from "react"
import { useCallback, useEffect, useState } from "react"
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Linking,
  StatusBar,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from "react-native"
import {
  CalendarDays,
  Clock,
  MapPin,
  Video,
  CalendarPlus,
  User,
  Plus,
  Edit3,
  Trash2,
  BookOpen,
} from "lucide-react-native"
import * as WebBrowser from "expo-web-browser"
import {
  getMasterclasses, createMasterclass, updateMasterclass, deleteMasterclass
} from "@/hooks/useMasteclass"
import { useFocusEffect } from "@react-navigation/native"
import RNDateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import AsyncStorage from "@react-native-async-storage/async-storage"
import showToast from "@/config/useToast"
import { router } from "expo-router"
import { handleSettings } from "@/navigation"
import useProfile from "@/hooks/useProfile"

type ClassItem = {
  _id: string
  title: string
  link: string
  description?: string
  date: string
  startTime: string
  endTime: string
  classroom: string
}

export default function MasterclassScreen() {
  const [role, setRole] = useState<string>("")
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [date, setDate] = useState(new Date(1990, 3, 4));
  const [formData, setFormData] = useState({
    title: "",
    link: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    classroom: "",
  })



  useEffect(() => {
    const fetchRole = async () => {
      const user = await useProfile();
      const userClasses = await getMasterclasses();
      setRole(user?.role);
      setClasses(userClasses?.data);
      setLoading(false);
    };
    fetchRole();
  }, [role, classes])









  const openModal = (item: ClassItem | null = null) => {
    if (item) {
      setEditId(item._id)
      setFormData({
        title: item.title,
        link: item.link,
        description: item.description || "",
        date: item.date,
        startTime: item.startTime,
        endTime: item.endTime,
        classroom: item.classroom,
      })
    } else {
      setEditId(null)
      setFormData({
        title: "",
        link: "",
        description: "",
        date: "",
        startTime: "",
        endTime: "",
        classroom: "",
      })
    }
    setModalVisible(true)
  }

  const handleUpdate = async (id: string) => {
    try {
      await updateMasterclass(id, {
        title: "Updated Class",
        description: "Updated desc",
        date: new Date(),
        room: "Room 102",
        meetingLink: "https://zoom.com/updated",
        startTime: new Date(),
        endTime: new Date(new Date().getTime() + 7200000),
      });
    } catch (err: any) {
      console.error(err.message);
    }
  };

  const show = true
  const handleSave = async () => {
    console.log("working");

    const { title, link, date, startTime, endTime, classroom } = formData
    console.log("working");
    console.log(formData);

    if (!title || !link || !date || !startTime || !endTime || !classroom) {
      Alert.alert("Missing fields", "Please fill all required fields.")
      return
    }
    console.log("working");

    try {
      console.log("working");


      await createMasterclass(formData)
      setModalVisible(false)
    } catch (err: any) {
      Alert.alert("Error", err.message)
    }
  }

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Class",
      "Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteMasterclass(id)
            } catch (err: any) {
              Alert.alert("Error", err.message)
            }
          },
        },
      ],
      { cancelable: true }
    )
  }

  if (loading) return <ActivityIndicator style={{ marginTop: 50 }} />

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }



  const getTimeUntilClass = (date: string, startTime: string) => {
    const classDate = new Date(`${date}T${startTime}`)
    const now = new Date()
    const diff = classDate.getTime() - now.getTime()
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))

    if (days < 0) return { text: "Past", color: "#6B7280" }
    if (days === 0) return { text: "Today", color: "#059669" }
    if (days === 1) return { text: "Tomorrow", color: "#D97706" }
    return { text: `In ${days} days`, color: "#6B7280" }
  }

  const handleAddToCalendar = async (item: ClassItem) => {
    try {
      const start = new Date(`${item.date}T${item.startTime}`)
      const end = new Date(`${item.date}T${item.endTime}`)
      const formatDate = (date: Date) => date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
      const startUTC = formatDate(start)
      const endUTC = formatDate(end)
      const title = encodeURIComponent(item.title || "Class Session")
      const details = encodeURIComponent(item.description || "Join this session.")
      const location = encodeURIComponent("Online")
      const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${startUTC}/${endUTC}`
      await WebBrowser.openBrowserAsync(url)
    } catch (err) {
      Alert.alert("Error", "Unable to add to calendar")
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <View style={styles.iconContainer}>
              <BookOpen size={20} color="white" />
            </View>
            <View>

              <View style={styles.headerText}>
                <Text style={styles.headerTitle}>Masterclasses</Text>
                <Text style={styles.headerSubtitle}>{classes?.length} classes available</Text>
              </View>

            </View>
          </View>
          <TouchableOpacity style={styles.profileButton} onPress={handleSettings}>
            <User size={20} color="#374151" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Loading...</Text>
            </View>
          ) : (
            <View style={styles.classList}>
              {classes.map((item) => {
                const timeStatus = getTimeUntilClass(item.date, item.startTime)
                return (
                  <View key={item._id} style={styles.classCard}>
                    {/* Header */}
                    <View style={styles.cardHeader}>
                      <View style={styles.cardHeaderLeft}>
                        <Text style={styles.classTitle}>{item.title}</Text>
                        <View style={[styles.badge, { backgroundColor: `${timeStatus.color}15` }]}>
                          <Text style={[styles.badgeText, { color: timeStatus.color }]}>{timeStatus.text}</Text>
                        </View>
                      </View>
                    </View>

                    {/* Description */}
                    <Text style={styles.description} numberOfLines={2}>
                      {item.description || "No description available"}
                    </Text>

                    {/* Details */}
                    <View style={styles.detailsContainer}>
                      <View style={styles.detailRow}>
                        <CalendarDays size={16} color="#9CA3AF" />
                        <Text style={styles.detailText}>{formatDate(item.date)}</Text>
                      </View>
                      <View style={styles.detailRow}>
                        <Clock size={16} color="#9CA3AF" />
                        <Text style={styles.detailText}>
                          {item.startTime} - {item.endTime}
                        </Text>
                      </View>
                      <View style={styles.detailRow}>
                        <MapPin size={16} color="#9CA3AF" />
                        <Text style={styles.detailText}>{item.classroom}</Text>
                      </View>
                    </View>

                    {/* Actions */}
                    <View style={styles.actionsContainer}>
                      <View style={styles.primaryActions}>
                        <TouchableOpacity style={styles.joinButton} onPress={() => Linking.openURL(item.link)}>
                          <Video size={16} color="white" />
                          <Text style={styles.joinButtonText}>Join Class</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.calendarButton} onPress={() => handleAddToCalendar(item)}>
                          <CalendarPlus size={16} color="#374151" />
                        </TouchableOpacity>
                      </View>

                      {role === "teacher" && (
                        <View style={styles.teacherActions}>
                          <TouchableOpacity style={styles.editButton} onPress={() => openModal(item)}>
                            <Edit3 size={12} color="#6B7280" />
                            <Text style={styles.editButtonText}>Edit</Text>
                          </TouchableOpacity>
                          <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(item._id)}>
                            <Trash2 size={12} color="#6B7280" />
                            <Text style={styles.deleteButtonText}>Delete</Text>
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  </View>
                )
              })}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      {role === "teacher" && (
        <TouchableOpacity style={styles.fab} onPress={() => openModal()}>
          <Plus size={20} color="white" />
        </TouchableOpacity>
      )}

      {/* Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>{editId ? "Edit Class" : "New Class"}</Text>

                <View style={styles.formContainer}>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Title</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Class title"
                      placeholderTextColor="#9CA3AF"
                      value={formData.title}
                      onChangeText={(text) => setFormData((prev) => ({ ...prev, title: text }))}
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Meeting Link</Text>
                    <TextInput
                      style={styles.textInput}
                      placeholder="https://zoom.us/..."
                      placeholderTextColor="#9CA3AF"
                      value={formData.link}
                      onChangeText={(text) => setFormData((prev) => ({ ...prev, link: text }))}
                    />
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Description</Text>
                    <TextInput
                      style={[styles.textInput, styles.textArea]}
                      placeholder="What will students learn?"
                      placeholderTextColor="#9CA3AF"
                      multiline
                      numberOfLines={3}
                      value={formData.description}
                      onChangeText={(text) => setFormData((prev) => ({ ...prev, description: text }))}
                    />
                  </View>

                  <View style={styles.rowInputs}>
                    <View style={[styles.inputGroup, styles.halfWidth]}>
                      <Text style={styles.inputLabel}>Date</Text>
                      {/* <TouchableOpacity onPress={}> */}

                      <TextInput
                        style={styles.textInput}
                        placeholder="YYYY-MM-DD"
                        placeholderTextColor="#9CA3AF"
                        value={formData.date}
                      />
                      {/* </TouchableOpacity> */}


                      {show && (
                        <RNDateTimePicker
                          value={date}
                          mode={"time"}
                          display={Platform.OS === "ios" ? "spinner" : "default"}
                          onChangeText={(text: any) => setFormData((prev) => ({ ...prev, date: text }))}
                          fullscreen={true}
                        // onChange={onChange}
                        />
                      )}

                      {/* <RNDateTimePicker fullscreen={true} /> */}
                    </View>
                    <View style={[styles.inputGroup, styles.halfWidth]}>
                      <Text style={styles.inputLabel}>Room</Text>
                      <TextInput
                        style={styles.textInput}
                        placeholder="A101"
                        placeholderTextColor="#9CA3AF"
                        value={formData.classroom}
                        onChangeText={(text) => setFormData((prev) => ({ ...prev, classroom: text }))}
                      />
                    </View>
                  </View>

                  <View style={styles.rowInputs}>
                    <View style={[styles.inputGroup, styles.halfWidth]}>
                      <Text style={styles.inputLabel}>Start</Text>
                      <TextInput
                        style={styles.textInput}
                        placeholder="10:00"
                        placeholderTextColor="#9CA3AF"
                        value={formData.startTime}
                        onChangeText={(text) => setFormData((prev) => ({ ...prev, startTime: text }))}
                      />
                    </View>
                    <View style={[styles.inputGroup, styles.halfWidth]}>
                      <Text style={styles.inputLabel}>End</Text>
                      <TextInput
                        style={styles.textInput}
                        placeholder="12:00"
                        placeholderTextColor="#9CA3AF"
                        value={formData.endTime}
                        onChangeText={(text) => setFormData((prev) => ({ ...prev, endTime: text }))}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.modalActions}>
                  <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>{editId ? "Update" : "Create"}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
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
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    backgroundColor: "#000000",
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  profileButton: {
    padding: 8,
    borderRadius: 20,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 48,
  },
  loadingText: {
    color: "#6B7280",
  },
  classList: {
    gap: 16,
  },
  classCard: {
    backgroundColor: "white",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  cardHeaderLeft: {
    flex: 1,
  },
  classTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
    marginBottom: 4,
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
  },
  description: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 16,
  },
  detailsContainer: {
    gap: 8,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  detailText: {
    fontSize: 14,
    color: "#6B7280",
  },
  actionsContainer: {
    gap: 12,
  },
  primaryActions: {
    flexDirection: "row",
    gap: 8,
  },
  joinButton: {
    flex: 1,
    backgroundColor: "#000000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    gap: 8,
  },
  joinButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
  calendarButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  teacherActions: {
    flexDirection: "row",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    gap: 8,
  },
  editButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    gap: 6,
  },
  editButtonText: {
    color: "#6B7280",
    fontSize: 14,
  },
  deleteButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    gap: 6,
  },
  deleteButtonText: {
    color: "#6B7280",
    fontSize: 14,
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 16,
    backgroundColor: "#000000",
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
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
    borderRadius: 12,
    width: "100%",
    maxHeight: "90%",
  },
  modalContent: {
    padding: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  formContainer: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111827",
    backgroundColor: "white",
  },
  textArea: {
    height: 60,
    textAlignVertical: "top",
  },
  rowInputs: {
    flexDirection: "row",
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "500",
  },
  saveButton: {
    flex: 1,
    backgroundColor: "#000000",
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  saveButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
})
function setError(message: any) {
  throw new Error("Function not implemented.")
}


