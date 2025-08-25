import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, TextInput, ScrollView, Image, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { ArrowLeft, Camera, User2 } from "lucide-react-native";
import { twrnc } from "./lib/twrnc";
import { useTheme } from "../context/ThemeContext";
import { Select } from "./components/Select";
import { DatePicker } from "./components/DatePicker";
import * as ImagePicker from "expo-image-picker";
import api from "lib/axios";
import showToast from "../../hooks/useToast";
import { BACKEND_URL } from "@env"

const genderOptions = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" }
];

const fallbackImgae = "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?semt=ais_hybrid&w=740"

const mottoOptions = [
  { label: "Learning is a journey", value: "journey" },
  { label: "Practice makes perfect", value: "practice" },
  { label: "Never stop growing", value: "growth" },
  { label: "Embrace challenges", value: "challenges" }
];

const timeGoalOptions = [
  { label: "10 min", value: "10" },
  { label: "20 min", value: "20" },
  { label: "30 min", value: "30" },
  { label: "60+ min", value: "60" }
];

const timezoneOptions = [
  { label: "India (IST)", value: "IST" },
  { label: "USA (EST)", value: "EST" },
  { label: "UK (GMT)", value: "GMT" },
  { label: "Europe (CET)", value: "CET" }
];

const preferredTimeOptions = [
  { label: "Morning", value: "morning" },
  { label: "Afternoon", value: "afternoon" },
  { label: "Evening", value: "evening" },
  { label: "Night", value: "night" }
];

const topicsOptions = [
  { label: "Travel", value: "travel" },
  { label: "Technology", value: "technology" },
  { label: "Food", value: "food" },
  { label: "Education", value: "education" },
  { label: "Career", value: "career" }
];

export default function ProfileScreen() {
  const { darkMode } = useTheme();

  const [fullName, setFullName] = useState("");
  const [occupation, setOccupation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("0");
  const [motto, setMotto] = useState("");
  const [dob, setDob] = useState<Date | null>(null);
  const [hometown, setHometown] = useState("");

  const [qualification, setQualification] = useState("");
  const [institution, setInstitution] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");

  const [speakingTimeGoal, setSpeakingTimeGoal] = useState("");
  const [timezone, setTimezone] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [topicInterest, setTopicInterest] = useState("");
  const [achievements, setAchievements] = useState("");

  const [profilePicture, setProfilePicture] = useState<any>(null);

  const handleBack = () => {
    router.back();
  };




  const handleSetProfilepicture = async () => {
    try {
      Alert.alert(
        'Select Image',
        'Choose an option',
        [
          {
            text: 'Camera',
            onPress: async () => {
              const permission = await ImagePicker.requestCameraPermissionsAsync();
              if (permission.granted) {
                const result = await ImagePicker.launchCameraAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images });

                if (!result.canceled) {
                  const userImage = result.assets[0].uri
                  console.log(userImage);

                  setProfilePicture(userImage)
                }
              }
            },
          },
          {
            text: 'Gallery',
            onPress: async () => {
              const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
              if (permission.granted) {
                const result = await ImagePicker.launchImageLibraryAsync({
                  mediaTypes: ImagePicker.MediaTypeOptions.Images,
                  allowsEditing: true,
                  quality: 1
                });
                if (!result.canceled) {
                  const userImage = result.assets[0].uri
                  console.log(userImage);

                  setProfilePicture(userImage)
                }
              }
            },
          },
          { text: 'Cancel', style: 'cancel' },
        ],
        { cancelable: true }
      );
    } catch (Err: any) {
      showToast("error", Err);
    }
  }

  const handleSave = async () => {
    try {
      let imageUrl = "";

      if (profilePicture && profilePicture.uri) {
        const fileName = profilePicture.uri.split("/").pop();
        const fileType = "image/jpeg";

        const presignedRes = await api.get(`${BACKEND_URL}/user/get-image-url`, {
          params: { fileName, fileType },
        });

        const fileBlob = await fetch(profilePicture.uri).then((res) => res.blob());

        const s3Upload = await fetch(presignedRes.data.url, {
          method: "PUT",
          headers: {
            "Content-Type": fileType,
          },
          body: fileBlob,
        });

        if (!s3Upload.ok) throw new Error("S3 upload failed");

        imageUrl = presignedRes.data.url.split("?")[0];
      }
  console.log("working");
  
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("occupation", occupation);
      formData.append("phone", phone);
      formData.append("gender", gender);
      formData.append("age", age.toString());
      formData.append("motto", motto);
      formData.append("dateOfBirth", dob ? dob.toISOString() : "");
      formData.append("homeTown", hometown);
      formData.append("qualification", qualification);
      formData.append("institution", institution);
      formData.append("fieldOfStudy", fieldOfStudy);
      formData.append("speakingTimeGoal", speakingTimeGoal);
      formData.append("timezone", timezone);
      formData.append("preferredTime", preferredTime);
      formData.append("topicInterest", topicInterest);
      formData.append("achievements", achievements);
      console.log("this is final",imageUrl,formData);

      if (imageUrl) {
        formData.append("profileImage", imageUrl);
      }
  console.log("working");

     const response =  await api.put("/user/updatemyprofile", formData);
     console.log(response);
     

  console.log("working");

      alert("Profile updated successfully!");
      router.back();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update profile. Try again.");
    }
  };
  console.log("working");


  const getProfile = async () => {
    try {
      const res = await api.get("/user/profile");
      const data = res.data;

      setFullName(data.fullName || "");
      setOccupation(data.occupation || "");
      setEmail(data.email || "");
      setPhone(data.phone || "");
      setGender(data.gender || "");
      setAge(data.age?.toString() || "0");
      setMotto(data.motto || "");
      setDob(data.dateOfBirth ? new Date(data.dateOfBirth) : null);
      setHometown(data.homeTown || "");

      setQualification(data.qualification || "");
      setInstitution(data.institution || "");
      setFieldOfStudy(data.fieldOfStudy || "");

      setSpeakingTimeGoal(data.speakingTimeGoal || "");
      setTimezone(data.timezone || "");
      setPreferredTime(data.preferredTime || "");
      setTopicInterest(data.topicInterest || "");
      setAchievements(data.achievements || "");

      if (data.profilePicture) {
        setProfilePicture({ uri: data.profilePicture as any });
      }
    } catch (err) {
      console.error("Failed to load profile:", err);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  return (
    <View style={twrnc`flex-1 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <StatusBar style={darkMode ? "light" : "dark"} />

      {/* Header */}
      <View style={twrnc`pt-12 px-4 pb-4 flex-row items-center justify-between ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <View style={twrnc`flex-row items-center`}>
          <TouchableOpacity
            style={twrnc`${darkMode ? 'bg-gray-800' : 'bg-gray-100'} w-10 h-10 rounded-full items-center justify-center mr-4`}
            onPress={handleBack}
          >
            <ArrowLeft size={20} color={darkMode ? "#fff" : "#374151"} />
          </TouchableOpacity>
          <Text style={twrnc`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Edit Profile</Text>
        </View>
      </View>

      <ScrollView style={twrnc`flex-1 px-4`}>
        {/* Profile Picture */}
        <View style={twrnc`items-center my-8`}>
          <View style={twrnc`relative`}>
            <View style={twrnc`${darkMode ? 'bg-gray-800' : 'bg-gray-100'} w-28 h-28 rounded-full items-center justify-center shadow-lg`}>
              <Image source={profilePicture ? { uri: profilePicture } : { uri: fallbackImgae }}
                style={twrnc`w-28 h-28 rounded-full`} />
            </View>
            <TouchableOpacity
              style={twrnc`absolute bottom-0 right-0 ${darkMode ? 'bg-blue-600' : 'bg-blue-500'} w-10 h-10 rounded-full items-center justify-center border-4 ${darkMode ? 'border-gray-900' : 'border-white'}`}
              onPress={handleSetProfilepicture}
            >
              <Camera size={18} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Fields */}
        <View style={twrnc`space-y-6`}>
          <View style={twrnc`flex-row gap-4`}>
            <View style={twrnc`flex-1`}>
              <Text style={twrnc`text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Full Name<Text style={twrnc`text-red-500`}>*</Text>
              </Text>
              <TextInput
                style={twrnc`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} rounded-lg p-4 text-base ${darkMode ? 'border-gray-700' : 'border-gray-200'} border shadow-sm`}
                value={fullName}
                onChangeText={setFullName}
                placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
              />
            </View>
            <View style={twrnc`flex-1`}>
              <Text style={twrnc`text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Occupation<Text style={twrnc`text-red-500`}>*</Text>
              </Text>
              <TextInput
                style={twrnc`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} rounded-lg p-4 text-base ${darkMode ? 'border-gray-700' : 'border-gray-200'} border shadow-sm`}
                value={occupation}
                onChangeText={setOccupation}
                placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
              />
            </View>
          </View>



          <View>
            <Text style={twrnc`text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Phone<Text style={twrnc`text-red-500`}>*</Text>
            </Text>
            <View style={twrnc`flex-row`}>
              <View style={twrnc`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-l-lg p-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'} border-r-0 border items-center min-w-[70px]`}>
                <Text style={twrnc`${darkMode ? 'text-white' : 'text-gray-900'}`}>+91</Text>
              </View>
              <TextInput
                style={twrnc`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} flex-1 rounded-r-lg p-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'} border shadow-sm`}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
              />
            </View>
          </View>

          <View style={twrnc`flex-row gap-4`}>
            <View style={twrnc`flex-1`}>
              <Text style={twrnc`text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Gender<Text style={twrnc`text-red-500`}>*</Text>
              </Text>
              <Select
                value={gender}
                onChange={setGender}
                options={genderOptions}
                placeholder="Select gender"
                icon={User2}
              />
            </View>
            <View style={twrnc`flex-1`}>
              <Text style={twrnc`text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Age<Text style={twrnc`text-red-500`}>*</Text>
              </Text>
              <TextInput
                style={twrnc`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} rounded-lg p-4 text-base ${darkMode ? 'border-gray-700' : 'border-gray-200'} border shadow-sm`}
                value={age}
                onChangeText={setAge}
                keyboardType="number-pad"
                placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
              />
            </View>
          </View>

          <View>
            <Text style={twrnc`text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              FluentLife Motto<Text style={twrnc`text-red-500`}>*</Text>
            </Text>
            <Select
              value={motto}
              onChange={setMotto}
              options={mottoOptions}
              placeholder="Select motto"
            />
          </View>

          <View>
            <Text style={twrnc`text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Date of Birth<Text style={twrnc`text-red-500`}>*</Text>
            </Text>
            <DatePicker
              value={dob}
              onChange={(date) => setDob(date)}
              placeholder="Select date of birth"
            />
          </View>

          <View style={twrnc`mb-8`}>
            <Text style={twrnc`text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Hometown<Text style={twrnc`text-red-500`}>*</Text>
            </Text>
            <TextInput
              style={twrnc`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} rounded-lg p-4 text-base ${darkMode ? 'border-gray-700' : 'border-gray-200'} border shadow-sm`}
              placeholder="Enter your hometown"
              value={hometown}
              onChangeText={setHometown}
              placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
            />
          </View>


          <View>
            <Text style={twrnc`text-base font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Education Details</Text>
            <TextInput
              style={twrnc`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} mb-3 rounded-lg p-4 text-base border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              placeholder="Highest Qualification"
              value={qualification}
              onChangeText={setQualification}
              placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
            />
            <TextInput
              style={twrnc`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} mb-3 rounded-lg p-4 text-base border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              placeholder="School / College"
              value={institution}
              onChangeText={setInstitution}
              placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
            />
            <TextInput
              style={twrnc`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} mb-3 rounded-lg p-4 text-base border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              placeholder="Field of Study"
              value={fieldOfStudy}
              onChangeText={setFieldOfStudy}
              placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
            />
          </View>

          {/* English Speaking Preferences */}
          <View>
            <Text style={twrnc`text-base font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>English Practice Preferences</Text>

            <Text style={twrnc`text-sm mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Daily Speaking Time Target</Text>
            <Select
              value={speakingTimeGoal}
              onChange={setSpeakingTimeGoal}
              options={timeGoalOptions}
              placeholder="Select time goal"
            />

            <Text style={twrnc`text-sm mt-4 mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Timezone</Text>
            <Select
              value={timezone}
              onChange={setTimezone}
              options={timezoneOptions}
              placeholder="Select timezone"
            />

            <Text style={twrnc`text-sm mt-4 mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Preferred Time to Practice</Text>
            <Select
              value={preferredTime}
              onChange={setPreferredTime}
              options={preferredTimeOptions}
              placeholder="Select preferred time"
            />

            <Text style={twrnc`text-sm mt-4 mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Topics of Interest</Text>
            <Select
              value={topicInterest}
              onChange={setTopicInterest}
              options={topicsOptions}
              placeholder="Select topic"
            />


          </View>


          {/* Save Button */}
          <TouchableOpacity
            style={twrnc`${darkMode ? 'bg-blue-600' : 'bg-blue-500'} py-4 rounded-lg items-center mb-8 shadow-lg mt-10`}
            onPress={handleSave}
          >
            <Text style={twrnc`text-white font-semibold text-lg`}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  )
}
