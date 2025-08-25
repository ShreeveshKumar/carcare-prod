"use client"

import { useState } from "react"
import { View, Text, TouchableOpacity, TextInput, ScrollView, FlatList, Image } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router } from "expo-router"
import { ArrowLeft, Paperclip, ChevronDown } from "lucide-react-native"
import { twrnc } from "./lib/twrnc"
import React from "react"
import showToast from "../../hooks/useToast"
import api from "lib/axios"
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";


export default function HelpScreen() {
  const [feedbackType, setFeedbackType] = useState("Feedback")
  const [description, setDescription] = useState("")
  const [showDropdown, setShowDropdown] = useState(false)
  const [profilePicture, setProfilePicture] = useState("");
  const [selectedFile, setselectedFile] = useState<DocumentPicker.DocumentPickerAsset[]>([]);
  const [selectPicture, setselectedPicture] = useState<string[]>([]);

  const handleBack = () => {
    router.back()
  }

  const handleSetPicture = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "image/*",
      multiple: true,
      copyToCacheDirectory: true,
    });
    if (result.canceled) return;

    const files = result.assets;
    setselectedFile(files)

    const selectedfilesuser = files.map(file =>
      file.uri
    )
    setselectedPicture(selectedfilesuser as any);
  }

  const handleUploadPicture = async () => {
    try {
      if (!selectedFile || selectedFile.length === 0) return;

      console.log("hit");


      const response = await api.post("/user/get-image-url", {
        files: selectedFile.map((file) => ({
          name: file.name,
          type: file.mimeType,
        })),
      });
      console.log("Signed URL response:", response.data);
      const signedUrls = response.data; 
     
      const uploadedFileUrls: string[] = [];

      for (let i = 0; i < selectedFile.length; i++) {
        const file = selectedFile[i];
        const { url, key } = signedUrls[i]; 

        await FileSystem.uploadAsync(url, file.uri, {
          httpMethod: "PUT",
          headers: { "Content-Type": file.mimeType as string },
          uploadType: FileSystem.FileSystemUploadType.BINARY_CONTENT,
        });

        uploadedFileUrls.push(`https://stepup-english.s3.ap-south-1.amazonaws.com/${key}`);
      }

      showToast("success", "Image(s) uploaded successfully");
      return uploadedFileUrls; 
    } catch (err) {
      console.error("Upload failed:", err);
      return err;
    }
  };




  const handleSubmit = async () => {
    try {
      const responseUris = await handleUploadPicture();
      console.log(responseUris);

      const formData = { feedbackType, description, reportImages: responseUris }
      console.log(formData);

      const response = await api.post("feedback/user-feedback", formData)

      
      console.log(response);


      if (response.data.success) {
        showToast("success", "Reported to us, Thank you"); 
        router.replace("./settings")
      }else{
        showToast("error", "Not able to report currently, Try again later")
      }


    } catch (err) {
      showToast("error", `Error uploading image as of now ${err}`)
    }
  }

  return (
    <View style={twrnc`flex-1 bg-white`}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={twrnc`pt-12 px-4 pb-4 flex-row items-center bg-white border-b border-gray-200`}>
        <TouchableOpacity
          style={twrnc`bg-gray-800 w-12 h-12 rounded-full items-center justify-center mr-4`}
          onPress={handleBack}
        >
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text style={twrnc`text-2xl font-bold text-gray-800`}>Help Center</Text>
      </View>

      <View style={twrnc`flex-1 px-4 pt-6`}>
        <Text style={twrnc`text-2xl font-bold text-gray-800 mb-6`}>Get in touch</Text>

        {/* Feedback Type */}
        <View style={twrnc`mb-4`}>
          <Text style={twrnc`text-gray-700 mb-2`}>
            Select type<Text style={twrnc`text-red-500`}>*</Text>
          </Text>
          <TouchableOpacity
            style={twrnc`bg-gray-100 rounded-lg p-4 flex-row justify-between items-center border border-gray-300`}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <Text style={twrnc`text-gray-800`}>{feedbackType}</Text>
            <ChevronDown size={18} color="#666" />
          </TouchableOpacity>

          {showDropdown && (
            <View style={twrnc`bg-white rounded-lg mt-1 border border-gray-300 shadow-sm`}>
              {["Feedback", "Bug Report", "Feature Request", "Account Issue"].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={twrnc`p-3 border-b border-gray-200`}
                  onPress={() => {
                    setFeedbackType(type)
                    setShowDropdown(false)
                  }}
                >
                  <Text style={twrnc`text-gray-800`}>{type}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Description */}
        <View style={twrnc`mb-4`}>
          <Text style={twrnc`text-gray-700 mb-2`}>
            Description<Text style={twrnc`text-red-500`}>*</Text>
          </Text>
          <TextInput
            style={twrnc`bg-gray-100 rounded-lg p-4 h-40 text-gray-800 border border-gray-300`}
            multiline
            placeholder="Write your feedback here..."
            value={description}
            onChangeText={setDescription}
            textAlignVertical="top"
          />
          <Text style={twrnc`text-right text-gray-500 mt-1`}>{description.length}/500</Text>
        </View>

        {/* Attach Image */}
        <TouchableOpacity style={twrnc`border border-gray-400 rounded-lg p-4 flex-row items-center mb-1`}
          onPress={handleSetPicture}
        >
          <Paperclip size={20} color="#666" style={twrnc`mr-2`} />
          <Text style={twrnc`text-gray-700`}>Attach Image</Text>
        </TouchableOpacity>
        <Text style={twrnc`text-gray-500 mb-8`}>Max 10MB</Text>


        {
          selectPicture.length >= 1 ?
            <View style={twrnc`flex-1`}>
              <Text style={twrnc`font-bold mb-5 `}>Selected images </Text>
              <FlatList data={selectPicture} keyExtractor={(item) => item.toString()} numColumns={3} renderItem={({ item }) => {
                return (
                  <View >
                    <Image source={{ uri: item }} style={{ width: 100, height: 100, borderRadius: 8, marginRight: 5 }} />
                  </View>
                )
              }} />
            </View>
            : null
        }


        {/* Submit Button */}
        <TouchableOpacity
          style={twrnc`bg-gray-800 py-4 rounded-lg items-center mb-8 ${!description ? "opacity-50" : ""}`}
          onPress={handleSubmit}
          disabled={!description}
        >
          <Text style={twrnc`text-white font-bold text-lg`}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
