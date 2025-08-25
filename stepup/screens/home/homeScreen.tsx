"use client"
import showToast from "@/config/useToast"
import { useState, useEffect, useRef } from "react"
import { View, Text, ScrollView, TouchableOpacity, Image, Animated, Easing, Dimensions, StyleSheet } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router } from "expo-router"
import * as Linking from "expo-linking"
import {
  Sun,
  PhoneCall,
  User,
  Zap,
  Flame,
  Clock,
  MessageCircleMore,
  Users,
  Calendar,
  ChevronRight,
  MapPin,
  Search,
  Check,
  MessageCircle,
  Star,
  Play,
  GraduationCap,
  Brain,
  Building2,
  Target,
  Bot,
} from "lucide-react-native"
import { twrnc } from "@/lib/twrnc"
import PagerView from 'react-native-pager-view';
import * as FileSystem from "expo-file-system";


const { width: screenWidth } = Dimensions.get("window")
import api from "lib/axios"
import * as AuthSession from 'expo-auth-session';
import Network, { useNetworkState } from "expo-network"


const ShimmerPlaceholder = ({ style }: { style?: any }) => {
  const opacity = useRef(new Animated.Value(0.3)).current
  const translateX = useRef(new Animated.Value(-screenWidth)).current

  useEffect(() => {
    const shimmerAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(translateX, {
            toValue: screenWidth,
            duration: 1500,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(translateX, {
            toValue: -screenWidth,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      ).start()
    }

    const pulseAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0.7,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.3,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
      ).start()
    }

    shimmerAnimation()
    pulseAnimation()
  }, [])

  useEffect(() => {

    const BASE_DIR = FileSystem.documentDirectory + "EnglishApp/";

    console.log(BASE_DIR);

  })

  // const networkState = useNetworkState();
  // console.log(`Current network type: ${networkState.isInternetReachable}`);
  // console.log(`Current network connection: ${networkState.isConnected}`);
  // console.log(`Current network type: ${networkState.type}`);


  const getNetwork = async () => {
    const decode = await Network.getNetworkStateAsync()
    console.log(decode)
  }


  useEffect(() => {

    getNetwork();
  })



  return (
    <View style={[styles.shimmerContainer, style]}>
      <Animated.View
        style={[
          styles.shimmerOverlay,
          {
            transform: [{ translateX }],
          },
        ]}
      >
        <View style={styles.shimmerGradient} />
      </Animated.View>
      <Animated.View style={[styles.shimmerBase, { opacity }]} />
    </View>
  )
}

const HomeScreenSkeleton = () => (
  <View style={styles.container}>
    <StatusBar style="dark" />
    <View style={styles.headerSkeleton}>
      <View style={styles.headerSkeletonContent}>
        <View>
          <ShimmerPlaceholder style={styles.headerTitleSkeleton} />
          <ShimmerPlaceholder style={styles.headerSubtitleSkeleton} />
        </View>
        <View style={styles.headerButtonsSkeleton}>
          <ShimmerPlaceholder style={styles.headerButtonSkeleton} />
          <ShimmerPlaceholder style={styles.headerButtonSkeleton} />
        </View>
      </View>
    </View>

    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.skeletonContent}>
        <View style={styles.statsSkeletonRow}>
          <ShimmerPlaceholder style={styles.statSkeletonLarge} />
          <ShimmerPlaceholder style={styles.statSkeletonSmall} />
          <ShimmerPlaceholder style={styles.statSkeletonSmall} />
        </View>
        <ShimmerPlaceholder style={styles.featuredSkeleton} />
        <View style={styles.sectionSkeleton}>
          <ShimmerPlaceholder style={styles.sectionTitleSkeleton} />
          <ShimmerPlaceholder style={styles.sectionItemSkeleton} />
          <ShimmerPlaceholder style={styles.sectionItemSkeleton} />
        </View>
      </View>
    </ScrollView>
  </View>
)



// Professional images
const profileImages = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
]

const getProfile = async () => {
  try {
    const response = await api.get("/user/get-home");
    const data = response.data;
    console.log(data);
    return data;
  } catch (err: any) {
    console.log(err);
    showToast("error", err);
  }
}




export default function HomeScreen() {
  const [profile, setProfile] = useState<any>(null)
  const [streak, setStreak] = useState(0)
  const [speakingTime, setSpeakingTime] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(30)).current
  const botButtonScale = useRef(new Animated.Value(1)).current

useEffect(() => {
  let isMounted = true; // prevent state update after unmount

  const init = async () => {
    try {
      const response = await getProfile(); 
      if (isMounted) {
        setProfile(response?.data);
      }
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to load profile";
      showToast("error", message);
    }
  };

  init();

  return () => {
    isMounted = false; 
  };
}, []);

  useEffect(() => {
    if (!isLoading) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
      ]).start()

      // Bot button pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(botButtonScale, {
            toValue: 1.05,
            duration: 2000,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
          Animated.timing(botButtonScale, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
            easing: Easing.inOut(Easing.ease),
          }),
        ]),
      ).start()
    }
  }, [isLoading])

  const navigateWithAnimation = (route: string) => {
    console.log("Navigating to:", route)
    router.push(route as any)
  }

  const openDialpad = (phoneNumber: string) => {
    Linking.openURL(`tel:+91${phoneNumber}`)
  }

  if (isLoading) {
    return <HomeScreenSkeleton />
  }

  const firstName = profile?.data?.fullName?.split(" ")[0] || "User"

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <View style={styles.greetingContainer}>
              <Text style={styles.greetingText}>Hello, {profile?.fullName.split(" ")[0]}</Text>
              <View style={styles.subGreeting}>
                <Sun size={16} color="#F59E0B" />
                <Text style={styles.subGreetingText}>Ready for today's practice?</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton} activeOpacity={0.7} onPress={() => openDialpad("9876543210")}>
              <PhoneCall size={20} color="#374151" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => navigateWithAnimation("/settings")}
              activeOpacity={0.7}
            >
              <User size={20} color="#374151" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View>
            <PagerView style={styles.container} initialPage={0}>
              <View style={styles.page} key="1">
                <Text>First page</Text>
                <Text>Swipe ➡️</Text>
              </View>
              <View style={styles.page} key="2">
                <Text>Second page</Text>
              </View>
              <View style={styles.page} key="3">
                <Text>Third page</Text>
              </View>
            </PagerView>
          </View>









          {/* Featured Section */}
          <View style={styles.featuredCard}>
            <View style={styles.featuredContent}>
              <View style={styles.featuredText}>
                <View style={styles.featuredHeader}>
                  <Play size={24} color="#000" />
                  <Text style={styles.featuredTitle}>Master English</Text>
                </View>
                <Text style={styles.featuredDescription}>
                  Join our intensive 100-day program and speak with confidence
                </Text>
                <TouchableOpacity
                  style={styles.featuredButton}
                  activeOpacity={0.8}
                  onPress={() => navigateWithAnimation("/book-demo")}
                  disabled={profile?.demoBooked}
                >
                  <Text style={styles.featuredButtonText}> {
                    profile?.demoBooked ? ("Already applied") : ("Start free trial")
                  }
                  </Text>
                  <ChevronRight size={16} color="#000" />
                </TouchableOpacity>
              </View>
              <View style={styles.featuredImageContainer}>
                <Image source={{ uri: profileImages[0] }} style={styles.featuredImage} />
                <View style={styles.featuredBadge}>
                  <Check size={14} color="white" />
                </View>
              </View>
            </View>
          </View>

          {/* Speaking Practice */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <MessageCircleMore size={24} color="#000" />
              <Text style={styles.sectionTitle}>Speaking Practice</Text>
            </View>
            <View style={styles.practiceRow}>
              <TouchableOpacity
                style={styles.practiceCard}
                activeOpacity={0.8}
                onPress={() => navigateWithAnimation("/speaking")}
              >
                <View style={styles.practiceIconContainer}>
                  <Users size={26} color="#000" />
                </View>
                <Text style={styles.practiceTitle}>Find Buddy</Text>
                <Text style={styles.practiceDescription}>Practice with partners</Text>
                <View style={styles.practiceSubtext}>
                  <User size={14} color="#6B7280" />
                  <Text style={styles.practiceSubtextText}>24/7 Available</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.practiceCard}
                activeOpacity={0.8}
                onPress={() => navigateWithAnimation("/book-demo")}
              >
                <View style={styles.practiceIconContainer}>
                  <Users size={26} color="#000" />
                </View>
                <Text style={styles.practiceTitle}>Group Session</Text>
                <Text style={styles.practiceDescription}>Join conversations</Text>
                <View style={styles.practiceSubtext}>
                  <Calendar size={14} color="#6B7280" />
                  <Text style={styles.practiceSubtextText}>Weekly Sessions</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Courses */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderWithAction}>
              <View style={styles.sectionHeader}>
                <GraduationCap size={24} color="#000" />
                <Text style={styles.sectionTitle}>Courses</Text>
              </View>
              <TouchableOpacity
                onPress={() => navigateWithAnimation("/courses")}
                activeOpacity={0.7}
                style={styles.viewAllButton}
              >
                <Text style={styles.viewAllText}>View all</Text>
                <ChevronRight size={16} color="#3B82F6" />
              </TouchableOpacity>
            </View>

            <View style={styles.coursesList}>
              {[
                {
                  id: 1,
                  title: "1-on-1 Fluency Course",
                  subtitle: "Perfect fluency in 2 months",
                  students: "2.5k",
                },
                {
                  id: 2,
                  title: "Business English",
                  subtitle: "Professional communication skills",
                  students: "1.8k",
                },
                {
                  id: 3,
                  title: "Career Advancement",
                  subtitle: "Interview and presentation skills",
                  students: "3.2k",
                },
              ].map((course) => (
                <TouchableOpacity
                  key={course.id}
                  style={styles.courseCard}
                  activeOpacity={0.8}
                  onPress={() => navigateWithAnimation(`/courses/${course.id}`)}
                >
                  <View style={styles.courseIconContainer}>
                    <User size={24} color="#000" />
                  </View>
                  <View style={styles.courseContent}>
                    <Text style={styles.courseTitle}>{course.title}</Text>
                    <Text style={styles.courseSubtitle}>{course.subtitle}</Text>
                    <View style={styles.courseStats}>
                      <Users size={14} color="#6B7280" />
                      <Text style={styles.courseStatsText}>{course.students} students</Text>
                    </View>
                  </View>
                  <ChevronRight size={20} color="#9CA3AF" />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Grammar Assistant */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Brain size={24} color="#000" />
              <Text style={styles.sectionTitle}>Grammar Assistant</Text>
            </View>
            <View style={styles.assistantCard}>
              <View style={styles.assistantContent}>
                <View style={styles.assistantImageContainer}>
                  <Image
                    source={{
                      uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
                    }}
                    style={styles.assistantImage}
                  />
                  <View style={styles.assistantBadge}>
                    <Check size={12} color="white" />
                  </View>
                </View>
                <View style={styles.assistantText}>
                  <View style={styles.assistantHeader}>
                    <Text style={styles.assistantName}>George - Grammar Expert</Text>
                    <View style={styles.onlineStatus}>
                      <View style={styles.onlineDot} />
                      <Text style={styles.onlineText}>ONLINE</Text>
                    </View>
                  </View>
                  <Text style={styles.assistantDescription}>Get instant help with grammar and vocabulary</Text>
                  <View style={styles.assistantActions}>
                    <TouchableOpacity
                      style={styles.chatButton}
                      onPress={() => navigateWithAnimation("/chatwithbot")}
                      activeOpacity={0.8}
                    >
                      <MessageCircle size={16} color="white" />
                      <Text style={styles.chatButtonText}>Start chat</Text>
                    </TouchableOpacity>
                    <View style={styles.rating}>
                      <Star size={14} color="#FBBF24" />
                      <Text style={styles.ratingText}>4.9 rating</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Find Centers */}
          <View style={styles.centersCard}>
            <View style={styles.centersContent}>
              <View style={styles.centersText}>
                <View style={styles.centersHeader}>
                  <MapPin size={20} color="#000" />
                  <Text style={styles.centersTitle}>FluentLife Centers</Text>
                </View>
                <Text style={styles.centersDescription}>
                  Find offline centers near {profile?.data?.homeTown || "your location"}
                </Text>
                <TouchableOpacity
                  style={styles.centersButton}
                  activeOpacity={0.8}
                  onPress={() => navigateWithAnimation("/locations")}
                >
                  <Search size={16} color="white" />
                  <Text style={styles.centersButtonText}>Find centers</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.centersIconContainer}>
                <Building2 size={28} color="#000" />
              </View>
            </View>
          </View>

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />
        </Animated.View>
      </ScrollView>

      {/* Floating Action Buttons */}
      <View style={styles.floatingButtonsContainer}>
        {/* Chat Bot Button */}
        <Animated.View style={[styles.botButtonContainer, { transform: [{ scale: botButtonScale }] }]}>
          <TouchableOpacity
            style={styles.botButton}
            onPress={() => navigateWithAnimation("/chatwithbot")}
            activeOpacity={0.9}
          >
            <Image source={{ uri: "https://cdn.dribbble.com/userupload/41829720/file/original-1949160f74f8e2b16c72c6e43e4dd806.gif" }} style={twrnc`h-full w-full rounded-full`} resizeMode="contain" />
          </TouchableOpacity>
          <Text style={styles.botButtonText}>Chat with bot</Text>
        </Animated.View>

        {/* Start Practicing Button */}
        <TouchableOpacity
          style={styles.floatingButton}
          onPress={() => navigateWithAnimation("/speaking")}
          activeOpacity={0.9}
        >
          <Play size={24} color="white" />
          <Text style={styles.floatingButtonText}>Start practicing</Text>
        </TouchableOpacity>
      </View>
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
    borderBottomWidth: 2,
    padding: 10,
    borderBottomColor: "#E5E7EB",
    paddingTop: 44,
    borderRadius: 20
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  headerLeft: {
    flex: 1,
  },
  greetingContainer: {
    flex: 1,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  subGreeting: {
    flexDirection: "row",
    alignItems: "center",
  },
  subGreetingText: {
    color: "#6B7280",
    marginLeft: 8,
    fontSize: 14,
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 24,
  },
  streakCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  streakHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  streakIconContainer: {
    width: 32,
    height: 32,
    backgroundColor: "#FEF2F2",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  streakTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  weekContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  dayContainer: {
    alignItems: "center",
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
    borderWidth: 2,
    borderColor: "transparent",
  },
  dayCompleted: {
    backgroundColor: "#10B981",
  },
  dayToday: {
    borderColor: "#3B82F6",
    borderWidth: 2,
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6B7280",
  },
  dayLabelToday: {
    color: "#3B82F6",
    fontWeight: "600",
  },
  streakFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  totalDaysText: {
    fontSize: 14,
    color: "#EF4444",
    marginLeft: 4,
    fontWeight: "500",
  },
  statsColumn: {
    flex: 1,
    gap: 16,
  },
  statCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  statIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#6B7280",
    letterSpacing: 0.5,
  },
  featuredCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  featuredContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  featuredText: {
    flex: 1,
    paddingRight: 16,
  },
  featuredHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 8,
  },
  featuredDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 16,
  },
  featuredButton: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  featuredButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
    marginRight: 8,
  },
  featuredImageContainer: {
    position: "relative",
  },
  featuredImage: {
    width: 64,
    height: 80,
    borderRadius: 12,
  },
  featuredBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 24,
    height: 24,
    backgroundColor: "#10B981",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 8,
  },
  sectionHeaderWithAction: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  viewAllText: {
    color: "#3B82F6",
    fontSize: 14,
    fontWeight: "500",
  },
  practiceRow: {
    flexDirection: "row",
    gap: 16,
  },
  practiceCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  practiceIconContainer: {
    width: 56,
    height: 56,
    backgroundColor: "#F3F4F6",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  practiceTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  page: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  practiceDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 12,
  },
  practiceSubtext: {
    flexDirection: "row",
    alignItems: "center",
  },
  practiceSubtextText: {
    fontSize: 12,
    color: "#6B7280",
    marginLeft: 4,
  },
  coursesList: {
    gap: 12,
  },
  courseCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  courseIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  courseContent: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  courseSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
  },
  courseStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  courseStatsText: {
    fontSize: 12,
    color: "#6B7280",
    marginLeft: 4,
  },
  assistantCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  assistantContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  assistantImageContainer: {
    position: "relative",
    marginRight: 16,
  },
  assistantImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  assistantBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    backgroundColor: "#10B981",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  assistantText: {
    flex: 1,
  },
  assistantHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  assistantName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  onlineStatus: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  onlineDot: {
    width: 6,
    height: 6,
    backgroundColor: "#10B981",
    borderRadius: 3,
    marginRight: 4,
  },
  onlineText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#059669",
  },
  assistantDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 16,
  },
  assistantActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "end",
  },
  chatButton: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "end",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  chatButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 8,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 4,
  },
  centersCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "rgba(17, 24, 39, 0.1)",
  },
  centersContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  centersText: {
    flex: 1,
    paddingRight: 16,
  },
  centersHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  centersTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 8,
  },
  centersDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 16,
  },
  centersButton: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  centersButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 8,
  },
  centersIconContainer: {
    width: 64,
    height: 64,
    backgroundColor: "#F3F4F6",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  floatingButtonsContainer: {
    position: "absolute",
    bottom: 24,
    left: 16,
    right: 16,
    alignItems: "flex-end",
    marginHorizontal: 10
  },
  botButtonContainer: {
    alignItems: "center",
    marginBottom: 12,
  },
  botButton: {
    backgroundColor: "#e6e3e3af",
    width: 56,
    height: 56,
    borderRadius: 28,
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
    marginBottom: 4,
  },
  botButtonText: {
    color: "#3B82F6",
    fontSize: 12,
    fontWeight: "600",
  },
  floatingButton: {
    backgroundColor: "#000",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    width: "100%",
  },
  floatingButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 12,
  },
  bottomSpacer: {
    height: 140,
  },
  // Skeleton styles
  shimmerContainer: {
    backgroundColor: "#E5E7EB",
    borderRadius: 8,
    overflow: "hidden",
  },
  shimmerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  shimmerGradient: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.8)",
  },
  shimmerBase: {
    width: "100%",
    height: "100%",
    backgroundColor: "#D1D5DB",
    borderRadius: 8,
  },
  headerSkeleton: {
    backgroundColor: "white",
    paddingTop: 44,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  headerSkeletonContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  headerTitleSkeleton: {
    width: 192,
    height: 32,
    borderRadius: 6,
    marginBottom: 8,
  },
  headerSubtitleSkeleton: {
    width: 128,
    height: 16,
    borderRadius: 4,
  },
  headerButtonsSkeleton: {
    flexDirection: "row",
    gap: 12,
  },
  headerButtonSkeleton: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  skeletonContent: {
    paddingVertical: 24,
    gap: 24,
  },
  statsSkeletonRow: {
    flexDirection: "row",
    gap: 16,
    paddingHorizontal: 16,
  },
  statSkeletonLarge: {
    height: 112,
    flex: 1,
    borderRadius: 16,
  },
  statSkeletonSmall: {
    height: 112,
    flex: 1,
    borderRadius: 16,
  },
  featuredSkeleton: {
    height: 144,
    marginHorizontal: 16,
    borderRadius: 16,
  },
  sectionSkeleton: {
    gap: 12,
    paddingHorizontal: 16,
  },
  sectionTitleSkeleton: {
    width: 160,
    height: 24,
    borderRadius: 6,
  },
  sectionItemSkeleton: {
    height: 80,
    borderRadius: 16,
  },
})
