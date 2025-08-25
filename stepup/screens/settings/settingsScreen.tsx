"use client"

import React, { useState, useEffect } from "react"
import { View, Text, TouchableOpacity, ScrollView, Switch, Modal, Image, ActivityIndicator, ToastAndroid, Alert, Platform, SafeAreaView } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router } from "expo-router"
import {
  ArrowLeft,
  User,
  ChevronRight,
  BookOpen,
  UserPlus,
  HelpCircle,
  LogOut,
  Bell,
  Moon,
  Globe,
  Shield,
  Check,
  Sun,
  Mail,
  Lock,
  CreditCard,
  Gift,
  MessageSquare,
  FileText,
  Info,
  Icon,
  LucideIcon,
  Download,
  WifiLow,
  MouseOff,
  Trash
} from "lucide-react-native"
import { twrnc } from "@/lib/twrnc"
import { useTheme } from "@/context/ThemeContext"
import { Select } from "@/components/Select"
import AsyncStorage from '@react-native-async-storage/async-storage'
import Toast from 'react-native-toast-message'
import { useAuth } from "hooks/useAuth"
import api from "lib/axios"
import getVersion from "@/config/buildVersion"
import { CheckBox } from "react-native-elements"
import { tw } from "lib/tailwind"
import * as Sharing from 'expo-sharing';


const languageOptions = [
  { label: "English", value: "en" },
  { label: "Hindi", value: "hi" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Chinese", value: "zh" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
  { label: "Arabic", value: "ar" }
]

interface SettingsItemProps {
  icon: LucideIcon
  title: string
  subtitle?: string
  onPress: () => void
  showBorder?: boolean
  rightElement?: React.ReactNode
}

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true)
  const { darkMode } = useTheme()
  const [showSignOutModal, setShowSignOutModal] = useState(false)
  const [showdisableModal, setShowdisableModal] = useState(false)
  const [language, setLanguage] = useState("en")
  const [loading, setLoading] = useState(false)
  const [userProfile, setUserProfile] = useState<any>(null)
  const [useragree, setuseragree] = useState(false);
  const [usernotify, setusernotify] = useState(false);
  const [isChecked, setIsChecked] = useState(true);



  const showToast = (type: 'success' | 'error', message: string) => {
    Toast.show({
      type,
      text1: type === 'success' ? 'Success' : 'Error',
      text2: message,
      position: 'top',
      visibilityTime: 4000,
      autoHide: true,
      topOffset: 50,
    });
  };


  const { version, buildno } = getVersion();
  useEffect(() => {
    fetchUserProfile();
  }, []);


  const fetchUserData = async () =>{
    try{
      const response = await api.get("/user/collect-info");
      const data = response.data


    }catch(err){
      showToast("error","Error getting your data for now ")
      console.log(err);
      
    }
  }


  const fetchUserProfile = async () => {
    // try {
    //   const token = await AsyncStorage.getItem('token');
    //   if (!token) {
    //     router.replace('/login');
    //     return;
    //   }

    //   const response = await fetch(`${API_URL}/user/profile`, {
    //     headers: {
    //       'Authorization': `Bearer ${token}`
    //     }
    //   });

    //   const data = await response.json();
    //   if (response.ok) {
    //     setUserProfile(data);
    //     setNotifications(data.notificationPreference || false);
    //   } else {
    //     showToast('error', data.message || 'Failed to fetch profile');
    //   }
    // } catch (error) {
    //   showToast('error', 'Error fetching profile');
    // } finally {
    //   setLoading(false);
    // }
  };

  const handleNotificationToggle = async () => {
    // try {
    //   const token = await AsyncStorage.getItem('token');
    //   if (!token) {
    //     router.replace('/login');
    //     return;
    //   }

    //   const response = await fetch(`${API_URL}/user/notification-preference`, {
    //     method: 'POST',
    //     headers: {
    //       'Authorization': `Bearer ${token}`,
    //       'Content-Type': 'application/json'
    //     },
    //     body: JSON.stringify({
    //       notificationPreference: !notifications
    //     })
    //   });

    //   const data = await response.json();
    //   if (response.ok) {
    //     setNotifications(!notifications);
    //     showToast('success', 'Notification preference updated');
    //   } else {
    //     showToast('error', data.message || 'Failed to update notification preference');
    //   }
    // } catch (error) {
    //   showToast('error', 'Error updating notification preference');
    // }
  };

  const handleBack = () => {
    router.back()
  }

  const { signOut } = useAuth();
  const handleSignOut = async () => {

    setShowSignOutModal(false)
    // Handle sign out logic here
    await signOut();
    // router.replace("/")
  }

  const disableAccount = async () =>{
    try{
      const response = await api.post("/user/deactivatemyaccount"); 
      console.log(response.data);
      
      return response.data.success;
    }catch(err){
      showToast("error",`Error disabling accouunt for now ${err}`)
      console.log(err);
      
      return false;
    }
  }

  const handleDisable = async () =>{
    const response = await disableAccount();
    console.log(response);
    
    if (response){
      setShowdisableModal(false)
      await signOut(); 
    }
  }

  const getAgreementuser = async () => {
    try {
      console.log("running");

      const response = await api.get("user/agreement-preference");
      setuseragree(response.data.data);
    } catch (err) {
      console.log(err);
    }
  }

  const getNotificationuser = async () => {
    try {
      console.log("running");

      const response = await api.get("user/notification-preference");
      setuseragree(response.data.data);
    } catch (err) {
      console.log(err);
    }
  }

  const updateNotificationuser = async () => {
    try {
      const newValue = !isChecked;
      setIsChecked(!isChecked); 
      const response = await api.post("user/notification-preference", { newValue });
      console.log(response.data.status);
      
    } catch (err) {
      console.log(err);
    }
  }

  const getuserData = async () =>{
    try{
      const response = await api.get("/user/collect-info");
      return response.data.user;  
    }catch(err){
      return err
    }
  }

  // const [collectDataselected, setcollectDataselected]=useState(false);
  // const handleUserData = async  () =>{
  //   try{
  //     const response = await getuserData(); 
  //     if (response){
  //       setTimeout(() => {
          
  //       }, 60000);
  //     }




  //   }catch(err){
  //     showToast("error", `Error downloading data as of now`); 
  //     console.log(err)
  //   }
  // }



  useEffect(() => {
    getAgreementuser();
    getNotificationuser();
  }, [isChecked]);

  const handleEditProfile = () => {
    router.push("/profile")
  }

  const SettingsItem = ({
    icon: Icon,
    title,
    subtitle,
    onPress,
    showBorder = true,
    rightElement
  }: SettingsItemProps) => (
    <TouchableOpacity
      onPress={onPress}
      style={twrnc`flex-row items-center py-4 ${showBorder ? (darkMode ? 'border-b border-gray-800' : 'border-b border-gray-200') : ''}`}
    >
      <View style={twrnc`${darkMode ? 'bg-gray-800' : 'bg-gray-100'} w-10 h-10 rounded-full items-center justify-center`}>
        <Icon size={20} color={darkMode ? "#9CA3AF" : "#4B5563"} />
      </View>
      <View style={twrnc`flex-1 ml-3`}>
        <Text style={twrnc`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{title}</Text>
        {subtitle && (
          <Text style={twrnc`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{subtitle}</Text>
        )}
      </View>
      {rightElement || <ChevronRight size={20} color={darkMode ? "#9CA3AF" : "#4B5563"} />}
    </TouchableOpacity>
  )

  if (loading) {
    return (
      <View style={twrnc`flex-1 justify-center items-center ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <ActivityIndicator size="large" color={darkMode ? "#60A5FA" : "#3B82F6"} />
      </View>
    );
  }

  return (
    <View style={twrnc`flex-1 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar style={darkMode ? "light" : "dark"} />

      {/* Header */}
      <View style={twrnc`pt-12 px-4 pb-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <View style={twrnc`flex-row items-center`}>
          <TouchableOpacity
            style={twrnc`${darkMode ? 'bg-gray-800' : 'bg-gray-100'} w-10 h-10 rounded-full items-center justify-center mr-4`}
            onPress={handleBack}
          >
            <ArrowLeft size={20} color={darkMode ? "#fff" : "#374151"} />
          </TouchableOpacity>
          <Text style={twrnc`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Settings</Text>
        </View>
      </View>

      <ScrollView style={twrnc`flex-1`}>
        {/* Profile Section */}
        <View style={twrnc`px-4 py-6 ${darkMode ? 'bg-gray-900' : 'bg-white'} mb-2`}>
          <TouchableOpacity
            onPress={handleEditProfile}
            style={twrnc`flex-row items-center`}
          >
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1287&auto=format&fit=crop" }}
              style={twrnc`w-16 h-16 rounded-full mr-4`}
            />
            <View style={twrnc`flex-1`}>
              <Text style={twrnc`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {userProfile?.fullName || 'User'}
              </Text>
              <Text style={twrnc`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Edit profile
              </Text>
            </View>
            <ChevronRight size={20} color={darkMode ? "#9CA3AF" : "#4B5563"} />
          </TouchableOpacity>
        </View>

        {/* Account Settings */}
        <View style={twrnc`px-4 py-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} mb-2`}>
          <Text style={twrnc`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>
            ACCOUNT SETTINGS
          </Text>
          <SettingsItem
            icon={Mail}
            title="Email"
            subtitle={userProfile?.email || 'Update your email address'}
            onPress={() => router.push("/change-email")}
          />
          <SettingsItem
            icon={Lock}
            title="Password"
            subtitle="Change your password"
            onPress={() => router.push("/change-password")}
          />
          
        </View>

        {/* Preferences */}
        <View style={twrnc`px-4 py-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} mb-2`}>
          <Text style={twrnc`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>
            PREFERENCES
          </Text>
          <SettingsItem
            icon={Globe}
            title="Language"
            subtitle={languageOptions.find(opt => opt.value === language)?.label}
            onPress={() => { ToastAndroid.show("Language support coming soon ", ToastAndroid.SHORT)}}
          />

        </View>

        <View style={twrnc`px-4 py-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} mb-2`}>
          <Text style={twrnc`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>
            NOTIFICATION
          </Text>
          <CheckBox
            title="I want to recieve notification and stay Updated ! "
            checked={isChecked}
            onPress={() => {updateNotificationuser()}}
            containerStyle={tw`bg-transparent border-0 p-0 mb-4`}
            textStyle={tw`text-gray-700 text-sm`}
          />
        </View>



        {/* Support & About */}
        <View style={twrnc`px-4 py-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} mb-2`}>
          <Text style={twrnc`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>
            SUPPORT & ABOUT
          </Text>
          <SettingsItem
            icon={HelpCircle}
            title="Help Center"
            onPress={() => router.push("/help")}
          />

          {
            !useragree ? <SettingsItem
              icon={FileText}
              title="Terms of Service"
              onPress={() => { router.push("/TermsScreen") }}
            />

              : null
          }


          <SettingsItem
            icon={Shield}
            title="Privacy Policy"
            onPress={() => { router.push("/PrivacyPolicyScreen") }}
          />

        </View>



        <View style={twrnc`px-4 py-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} mb-2`}>
          <Text style={twrnc`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>
            UPDATES
          </Text>
          <SettingsItem
            icon={Check}
            title="App Version"
            subtitle={`Version ${version} (Build ${buildno})`}
            onPress={() => {
              if (Platform.OS === 'android') {
                ToastAndroid.show('No Updates available', ToastAndroid.SHORT);
              } else {
                Alert.alert('No Updates available'); // fallback for iOS/web
              }
            }}
            showBorder={false}
          />
        </View>


        <View style={twrnc`px-4 py-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} mb-2`}>
          <Text style={twrnc`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>
            USER CONTROL 
          </Text>
         
          <SettingsItem
            icon={MouseOff}
            title="Disable Account"
            subtitle="Temporarily deactivate your account without losing data."
            onPress={() => {setShowdisableModal(true)}}
            showBorder={true}
          />
          <SettingsItem
            icon={Trash}
            title="Delete Account"
            subtitle="Permanently remove your account and all associated data."
            onPress={() => {router.push("/delete-account")}}
            showBorder={false}
          />
        </View>


        {/* Sign Out Button */}
        <View style={twrnc`px-4 py-4`}>
          <TouchableOpacity
            style={twrnc`flex-row items-center justify-center py-4 rounded-lg ${darkMode
              ? 'bg-red-900/20 border border-red-800'
              : 'bg-red-50 border border-red-200'
              }`}
            onPress={() => setShowSignOutModal(true)}
          >
            <LogOut size={20} style={twrnc`mr-2`} color={darkMode ? "#F87171" : "#DC2626"} />
            <Text style={twrnc`font-semibold ${darkMode ? 'text-red-400' : 'text-red-600'
              }`}>
              Sign Out
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

       <Modal
        visible={showdisableModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowdisableModal(false)}
      >
        <TouchableOpacity
          style={twrnc`flex-1 justify-center items-center bg-black/50`}
          activeOpacity={1}
          onPress={() => setShowdisableModal(false)}
        >
          <View style={twrnc`w-11/12 max-w-sm rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'
            } shadow-xl p-6`}>
            <Text style={twrnc`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'
              }`}>
              Disable Account
            </Text>
            <Text style={twrnc`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
              Are you sure you want to disable your account?
            </Text>
            <View style={twrnc`flex-row justify-end gap-3`}>
              <TouchableOpacity
                style={twrnc`px-4 py-2 rounded-md ${darkMode ? 'bg-gray-700' : 'bg-gray-100'
                  }`}
                onPress={() => setShowdisableModal(false)}
              >
                <Text style={twrnc`${darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={twrnc`px-4 py-2 rounded-md ${darkMode ? 'bg-red-900/20' : 'bg-red-50'
                  }`}
                onPress={handleDisable}
              >
                <Text style={twrnc`font-medium ${darkMode ? 'text-red-400' : 'text-red-600'
                  }`}>
                  Disable
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Sign Out Modal */}
      <Modal
        visible={showSignOutModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSignOutModal(false)}
      >
        <TouchableOpacity
          style={twrnc`flex-1 justify-center items-center bg-black/50`}
          activeOpacity={1}
          onPress={() => setShowSignOutModal(false)}
        >
          <View style={twrnc`w-11/12 max-w-sm rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'
            } shadow-xl p-6`}>
            <Text style={twrnc`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'
              }`}>
              Sign Out
            </Text>
            <Text style={twrnc`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
              Are you sure you want to sign out?
            </Text>
            <View style={twrnc`flex-row justify-end gap-3`}>
              <TouchableOpacity
                style={twrnc`px-4 py-2 rounded-md ${darkMode ? 'bg-gray-700' : 'bg-gray-100'
                  }`}
                onPress={() => setShowSignOutModal(false)}
              >
                <Text style={twrnc`${darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={twrnc`px-4 py-2 rounded-md ${darkMode ? 'bg-red-900/20' : 'bg-red-50'
                  }`}
                onPress={handleSignOut}
              >
                <Text style={twrnc`font-medium ${darkMode ? 'text-red-400' : 'text-red-600'
                  }`}>
                  Sign Out
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  )
}
