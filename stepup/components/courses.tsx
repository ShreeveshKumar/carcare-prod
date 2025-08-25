import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router } from "expo-router"
import { twrnc } from "../app/lib/twrnc"

const courses = [
  {
    id: 1,
    title: "1on1 Fluency Course",
    description: "Perfect Fluency in 2 months",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop",
    rating: 4.8,
    duration: "8 weeks",
    level: "Beginner to Advanced",
    color: "from-cyan-700 to-blue-800",
    icon: "1:1",
    iconBg: "bg-orange-200",
    iconColor: "text-orange-600",
  },
  {
    id: 2,
    title: "Business English Course",
    description: "Nail your corporate game",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1470&auto=format&fit=crop",
    rating: 4.9,
    duration: "6 weeks",
    level: "Intermediate",
    color: "from-blue-700 to-blue-900",
    icon: "B",
    iconBg: "bg-blue-200",
    iconColor: "text-blue-600",
  },
  {
    id: 3,
    title: "Career Hike Course",
    description: "30% hike in 30 days",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1470&auto=format&fit=crop",
    rating: 4.7,
    duration: "4 weeks",
    level: "Advanced",
    color: "from-teal-700 to-emerald-800",
    icon: "📈",
    iconBg: "bg-green-200",
    iconColor: "text-green-600",
  },
  {
    id: 4,
    title: "Pronunciation Mastery",
    description: "Sound like a native speaker",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1470&auto=format&fit=crop",
    rating: 4.6,
    duration: "5 weeks",
    level: "All Levels",
    color: "from-purple-700 to-indigo-800",
    icon: "P",
    iconBg: "bg-purple-200",
    iconColor: "text-purple-600",
  },
  {
    id: 5,
    title: "Interview Preparation",
    description: "Land your dream job",
    image: "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=1470&auto=format&fit=crop",
    rating: 4.9,
    duration: "3 weeks",
    level: "Intermediate",
    color: "from-red-700 to-pink-800",
    icon: "I",
    iconBg: "bg-red-200",
    iconColor: "text-red-600",
  },
]

export default function CoursesScreen() {
  const handleBack = () => {
    router.back()
  }

  const handleCourseSelect = (courseId) => {
    // Navigate to course details
    console.log("Selected course:", courseId)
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
        <Text style={twrnc`text-2xl font-bold text-gray-800`}>All Courses</Text>
      </View>

      <ScrollView style={twrnc`flex-1 px-4`}>
        {courses.map((course) => (
          <TouchableOpacity
            key={course.id}
            style={twrnc`bg-gradient-to-r ${course.color} rounded-xl p-4 mb-4 shadow-lg`}
            onPress={() => handleCourseSelect(course.id)}
            activeOpacity={0.9}
          >
            <View style={twrnc`flex-row mb-3`}>
              <View style={twrnc`${course.iconBg} w-10 h-10 rounded-full items-center justify-center mr-3 shadow-sm`}>
                <Text style={twrnc`${course.iconColor} font-bold text-lg`}>{course.icon}</Text>
              </View>
              <View style={twrnc`flex-1`}>
                <Text style={twrnc`text-white font-bold text-lg`}>{course.title}</Text>
                <Text style={twrnc`text-gray-200`}>{course.description}</Text>
              </View>
              <Image source={{ uri: course.image }} style={twrnc`w-16 h-16 rounded-lg`} />
            </View>

            <View style={twrnc`flex-row justify-between items-center`}>
              <View style={twrnc`flex-row items-center`}>
                <Star size={16} color="#FFD700" style={twrnc`mr-1`} />
                <Text style={twrnc`text-white`}>{course.rating}</Text>
              </View>
              <View style={twrnc`flex-row items-center`}>
                <Clock size={16} color="white" style={twrnc`mr-1`} />
                <Text style={twrnc`text-white`}>{course.duration}</Text>
              </View>
              <View style={twrnc`flex-row items-center`}>
                <Award size={16} color="white" style={twrnc`mr-1`} />
                <Text style={twrnc`text-white`}>{course.level}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}
