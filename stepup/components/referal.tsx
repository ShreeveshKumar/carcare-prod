import { View, Text, TouchableOpacity, Image, Share } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router } from "expo-router"
import { twrnc } from "../lib/twrnc"

export default function ReferralScreen() {
  const referralLink = "https://fluentlife.page.link/..."

  const handleBack = () => {
    router.back()
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join me on FluentLife and improve your English speaking skills! ${referralLink}`,
      })
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <View style={twrnc`flex-1 bg-gray-100`}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={twrnc`pt-12 px-4 pb-4 flex-row items-center`}>
        <TouchableOpacity
          style={twrnc`bg-gray-800 w-12 h-12 rounded-full items-center justify-center mr-4`}
          onPress={handleBack}
        >
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text style={twrnc`text-2xl font-bold text-gray-800`}>Invite</Text>
      </View>

      <View style={twrnc`flex-1 px-4`}>
        <View style={twrnc`flex-row items-center mb-4`}>
          <View style={twrnc`bg-gray-800 w-12 h-12 rounded-full items-center justify-center mr-3`}>
            <Text style={twrnc`text-white text-2xl`}>👤</Text>
          </View>
          <View>
            <Text style={twrnc`text-xl text-gray-800`}>Bring more people into the</Text>
            <Text style={twrnc`text-2xl font-bold text-gray-800`}>Fluent Life App</Text>
          </View>
        </View>

        <View style={twrnc`bg-white rounded-xl p-6 border border-yellow-400 mb-6`}>
          <View style={twrnc`items-center mb-4`}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1640951613773-54706e06851d?q=80&w=1480&auto=format&fit=crop",
              }}
              style={twrnc`w-16 h-16 rounded-full`}
            />
            <Text style={twrnc`text-2xl font-bold text-yellow-500 mt-2`}>300 coins</Text>
          </View>
          <Text style={twrnc`text-center text-gray-700 text-lg`}>
            Get 300 Coins when someone sign up using the link
          </Text>
        </View>

        <View style={twrnc`flex-row mb-6`}>
          <View style={twrnc`flex-1 bg-gray-200 rounded-l-lg p-4`}>
            <Text style={twrnc`text-gray-800 text-sm`}>{referralLink}</Text>
          </View>
          <TouchableOpacity
            style={twrnc`bg-gray-800 rounded-r-lg p-4 items-center justify-center`}
            onPress={handleShare}
          >
            <Share2 size={24} color="white" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={twrnc`bg-green-500 py-4 rounded-lg flex-row items-center justify-center mb-4`}
          onPress={handleShare}
        >
          <Text style={twrnc`text-white font-bold text-lg mr-2`}>Share on WhatsApp</Text>
          <Text style={twrnc`text-white text-xl`}>📱</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
