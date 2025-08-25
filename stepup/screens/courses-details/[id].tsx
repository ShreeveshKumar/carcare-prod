"use client"

import React, { useState, useEffect, useRef } from "react"
import { View, Text, TouchableOpacity, ScrollView, Animated, Easing, Dimensions } from "react-native"
import { StatusBar } from "expo-status-bar"
import { router, useLocalSearchParams } from "expo-router"
import { twrnc } from "../lib/twrnc"
import { ArrowLeft, Award, BookOpen, ChevronDown, ChevronUp, Clock, Users } from "lucide-react-native"

const { width } = Dimensions.get("window")

const courses = {
  "1": {
    title: "English Fluency Course",
    subtitle: "Perfect Fluency in 2 months",
    image: require("../assets/course1.jpeg"),
    keyFeatures: [
      {
        icon: <Users size={20} color="#0369A1" />,
        title: "Live 1:1 Classes",
        description: "With Expert Tutors",
      },
      {
        icon: <Clock size={20} color="#0369A1" />,
        title: "Flexible Schedule",
        description: "Learn at your pace",
      },
      {
        icon: <Award size={20} color="#0369A1" />,
        title: "Certification",
        description: "Industry recognized",
      },
      {
        icon: <BookOpen size={20} color="#0369A1" />,
        title: "Personalized Path",
        description: "Customized learning",
      },
    ],
    modules: [
      {
        title: "Module 1: Conversational Speaking & Thinking",
        content: "Learn to think and speak in English without translation",
      },
      {
        title: "Module 2: Vocabulary Building & Idioms",
        content: "Expand your vocabulary with common phrases and idioms",
      },
      {
        title: "Module 3: Advanced Speaking & Social Skills",
        content: "Master the art of small talk and social interactions",
      },
      {
        title: "Module 4: Speaking & Reading Fluency & Intonation",
        content: "Perfect your pronunciation and natural speech patterns",
      },
      {
        title: "Module 5: Intermediate Speaking, Vocabulary & Grammar",
        content: "Refine your grammar and expand your vocabulary further",
      },
      {
        title: "Module 6: Advanced Speaking, Vocabulary & Grammar",
        content: "Achieve near-native fluency with advanced concepts",
      },
    ],
    skills: [
      "Conversational speaking",
      "Fluent thinking in English",
      "Vocabulary building",
      "Pronunciation mastery",
      "Advanced speaking",
      "Reading fluency",
      "Listening comprehension",
      "Grammar mastery",
      "Confidence building",
      "Public speaking",
      "Interview skills",
      "Presentation skills",
      "Accent reduction",
      "Idioms & expressions",
      "Business English",
    ],
    pricing: {
      extensive: {
        price: "₹125",
        features: [
          "Dedicated Certified Personal Trainer",
          "Assessment & Level-Based Improvement",
          "Live Video 1:1 Classes",
          "30 Minutes/3 Classes per week",
          "24/7 speaking buddy anytime on app",
        ],
        details: [
          "100% video-based learning",
          "Personalized feedback on assignments",
          "Weekly progress reports",
          "Access to learning resources",
          "Interactive exercises",
          "Mobile app access",
        ],
      },
      ultimate: {
        price: "₹155",
        features: [
          "Dedicated Certified Personal Trainer",
          "Assessment & Level-Based Improvement",
          "Live Video 1:1 Classes",
          "30 Minutes/5 Classes per week",
          "24/7 speaking buddy anytime on app",
        ],
        details: [
          "100% video-based learning",
          "Personalized feedback on assignments",
          "Daily progress reports",
          "Priority support",
          "Advanced learning resources",
          "Mobile & desktop access",
          "Personalized study plan",
        ],
      },
    },
  },
  "3": {
    title: "Career Leap",
    subtitle: "30% hike in 30 days",
    image: require("../assets/course3.jpeg"),
    keyFeatures: [
      {
        icon: <Users size={20} color="#0369A1" />,
        title: "Interview Prep",
        description: "Expert coaching",
      },
      {
        icon: <Award size={20} color="#0369A1" />,
        title: "Resume Building",
        description: "Stand out to recruiters",
      },
      {
        icon: <Clock size={20} color="#0369A1" />,
        title: "Salary Negotiation",
        description: "Maximize your worth",
      },
      {
        icon: <BookOpen size={20} color="#0369A1" />,
        title: "Career Guidance",
        description: "Strategic planning",
      },
    ],
    roadmap: [
      "Resume & LinkedIn Optimization",
      "Interview Preparation & Mock Sessions",
      "Salary & Offer Negotiations",
      "Career Planning & Strategy",
    ],
    sectors: ["IT/Tech", "Finance", "Healthcare", "Marketing", "Education", "Manufacturing"],
    profiles: {
      placed: 75,
      seeking: 25,
    },
    faqs: [
      {
        question: "How long does the program last?",
        answer: "The core program lasts for 30 days with 60 days of follow-up support.",
      },
      {
        question: "What if I don't get a job offer?",
        answer: "We offer extended support until you secure a position with your target salary.",
      },
      {
        question: "Do you help with technical interviews?",
        answer: "Yes, we have industry experts who provide domain-specific interview preparation.",
      },
    ],
    pricing: {
      standard: {
        price: "₹30,000",
        features: [
          "Resume & LinkedIn Optimization",
          "Mock Interviews with Industry Experts",
          "Salary Negotiation Training",
          "Career Planning Session",
          "Job Search Strategy",
          "30-Day Support",
        ],
      },
    },
    testimonial: {
      name: "Aditya",
      role: "Software Engineer",
      company: "Google",
      text: "After just 3 weeks in the program, I received multiple offers and negotiated a 40% salary increase!",
    },
  },
  "2": {
    title: "Master in Business Communication",
    subtitle: "Practical Office communication in 3 months",
    image: require("../assets/course2.jpeg"),
    keyFeatures: [
      {
        icon: <Users size={20} color="#0369A1" />,
        title: "Industry Experts",
        description: "Learn from the best",
      },
      {
        icon: <BookOpen size={20} color="#0369A1" />,
        title: "Real Scenarios",
        description: "Practical training",
      },
      {
        icon: <Clock size={20} color="#0369A1" />,
        title: "Personalized",
        description: "Individual feedback",
      },
      {
        icon: <Award size={20} color="#0369A1" />,
        title: "Certification",
        description: "Industry recognized",
      },
    ],
    modules: [
      {
        title: "Productivity Communication",
        content: "Master emails, memos, reports, and effective business writing",
      },
      {
        title: "Business Meetings",
        content: "Learn to lead and participate effectively in meetings",
      },
      {
        title: "Professional Presentations",
        content: "Create and deliver impactful business presentations",
      },
      {
        title: "Professional Emails",
        content: "Write clear, concise, and professional business emails",
      },
      {
        title: "Interpersonal Communication",
        content: "Develop strong workplace relationships through effective communication",
      },
      {
        title: "Networking Skills",
        content: "Build and maintain professional networks",
      },
    ],
    skills: [
      "Business writing",
      "Meeting facilitation",
      "Presentation skills",
      "Email etiquette",
      "Negotiation tactics",
      "Conflict resolution",
      "Professional networking",
      "Client communication",
    ],
    pricing: {
      extensive: {
        price: "₹225",
        features: [
          "Dedicated Certified Business Trainer",
          "Assessment & Personalized Plan",
          "Live Video 1:1 Classes",
          "45 Minutes/3 Classes per week",
          "24/7 speaking buddy anytime on app",
        ],
      },
      ultimate: {
        price: "₹255",
        features: [
          "Dedicated Certified Business Trainer",
          "Assessment & Personalized Plan",
          "Live Video 1:1 Classes",
          "45 Minutes/5 Classes per week",
          "24/7 speaking buddy anytime on app",
        ],
      },
    },
  },
}

export default function CourseDetailsScreen() {
  const { id } = useLocalSearchParams()
  const courseId = typeof id === "string" ? id : "1"
  const course = courses[courseId]

  const [expandedModule, setExpandedModule] = useState(null)
  const [expandedFaq, setExpandedFaq] = useState(null)

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(50)).current
  const scrollY = useRef(new Animated.Value(0)).current

  // Header animation
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: "clamp",
  })

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  const handleBack = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 50,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.back()
    })
  }

  const handleBookDemo = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 50,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.push("/book-demo")
    })
  }

  const toggleModule = (index: React.SetStateAction<null>) => {
    setExpandedModule(expandedModule === index ? null : index)
  }

  const toggleFaq = (index: React.SetStateAction<null>) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  const renderCourseContent = () => {
    if (courseId === "3") {
      return renderCareerLeapContent()
    } else {
      return renderStandardCourseContent()
    }
  }

  const renderStandardCourseContent = () => {
    return (
      <>
        {/* Key Features */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Key Features</Text>

          <View style={twrnc`flex-row flex-wrap justify-between`}>
            {course.keyFeatures.map((feature: { icon: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; title: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; description: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined }, index: React.Key | null | undefined) => (
              <View key={index} style={twrnc`w-[48%] mb-4 bg-blue-50 p-3 rounded-xl`}>
                <View style={twrnc`w-10 h-10 rounded-full bg-blue-100 items-center justify-center mb-2`}>
                  {feature.icon}
                </View>
                <Text style={twrnc`text-gray-800 font-bold`}>{feature.title}</Text>
                <Text style={twrnc`text-gray-600 text-sm`}>{feature.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* What You Learn */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>What you learn</Text>
          <Text style={twrnc`text-gray-600 mb-4`}>
            In a span of 2 months you will get guidance on 100% live 1:1 classes with our expert trainers
          </Text>

          {course.modules.map((module, index) => (
            <TouchableOpacity
              key={index}
              style={twrnc`mb-3 border border-gray-300 rounded-lg overflow-hidden`}
              onPress={() => toggleModule(index)}
            >
              <View style={twrnc`flex-row justify-between items-center p-4 bg-gray-50`}>
                <Text style={twrnc`text-gray-800 font-medium flex-1`}>{module.title}</Text>
                {expandedModule === index ? (
                  <ChevronUp size={20} color="#666" />
                ) : (
                  <ChevronDown size={20} color="#666" />
                )}
              </View>

              {expandedModule === index && (
                <View style={twrnc`p-4 bg-white border-t border-gray-300`}>
                  <Text style={twrnc`text-gray-600`}>{module.content}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Types of Speaking */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Types of speaking</Text>

          <View style={twrnc`flex-row flex-wrap`}>
            {course.skills.slice(0, 9).map((skill, index) => (
              <View key={index} style={twrnc`mb-3 mr-2`}>
                <View style={twrnc`flex-row items-center`}>
                  <View style={twrnc`w-2 h-2 rounded-full bg-blue-500 mr-2`} />
                  <Text style={twrnc`text-gray-700`}>{skill}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Skills You'll Develop */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Skills you develop in 3 months</Text>

          <View style={twrnc`flex-row flex-wrap`}>
            {course.skills.map((skill, index) => (
              <View key={index} style={twrnc`mb-3 mr-2`}>
                <View style={twrnc`bg-blue-100 px-3 py-1 rounded-full`}>
                  <Text style={twrnc`text-blue-800`}>{skill}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Pricing */}
        <View style={twrnc`px-4 py-6 bg-white`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Offering and Pricing</Text>

          {course.pricing.extensive && (
            <View style={twrnc`border border-gray-300 rounded-lg p-4 mb-4`}>
              <View style={twrnc`flex-row justify-between items-center mb-4`}>
                <Text style={twrnc`text-lg font-bold text-gray-800`}>Extensive</Text>
                <Text style={twrnc`text-2xl font-bold text-blue-600`}>{course.pricing.extensive.price}</Text>
              </View>

              {course.pricing.extensive.features.map((feature, index) => (
                <View key={index} style={twrnc`flex-row items-center mb-2`}>
                  <Check size={16} color="#2563eb" style={twrnc`mr-2`} />
                  <Text style={twrnc`text-gray-700`}>{feature}</Text>
                </View>
              ))}

              {course.pricing.extensive.details && (
                <View style={twrnc`mt-4 pt-4 border-t border-gray-200`}>
                  <Text style={twrnc`text-gray-800 font-medium mb-2`}>Details</Text>
                  {course.pricing.extensive.details.map((detail, index) => (
                    <View key={index} style={twrnc`flex-row items-center mb-2`}>
                      <View style={twrnc`w-1 h-1 rounded-full bg-gray-500 mr-2`} />
                      <Text style={twrnc`text-gray-600`}>{detail}</Text>
                    </View>
                  ))}
                </View>
              )}

              <TouchableOpacity style={twrnc`bg-blue-600 py-3 rounded-lg items-center mt-4`} onPress={handleBookDemo}>
                <Text style={twrnc`text-white font-bold`}>Book a Demo</Text>
              </TouchableOpacity>
            </View>
          )}

          {course.pricing.ultimate && (
            <View style={twrnc`border border-gray-300 rounded-lg p-4 mb-4`}>
              <View style={twrnc`flex-row justify-between items-center mb-4`}>
                <Text style={twrnc`text-lg font-bold text-gray-800`}>Ultimate</Text>
                <Text style={twrnc`text-2xl font-bold text-blue-600`}>{course.pricing.ultimate.price}</Text>
              </View>

              {course.pricing.ultimate.features.map((feature, index) => (
                <View key={index} style={twrnc`flex-row items-center mb-2`}>
                  <Check size={16} color="#2563eb" style={twrnc`mr-2`} />
                  <Text style={twrnc`text-gray-700`}>{feature}</Text>
                </View>
              ))}

              {course.pricing.ultimate.details && (
                <View style={twrnc`mt-4 pt-4 border-t border-gray-200`}>
                  <Text style={twrnc`text-gray-800 font-medium mb-2`}>Details</Text>
                  {course.pricing.ultimate.details.map((detail, index) => (
                    <View key={index} style={twrnc`flex-row items-center mb-2`}>
                      <View style={twrnc`w-1 h-1 rounded-full bg-gray-500 mr-2`} />
                      <Text style={twrnc`text-gray-600`}>{detail}</Text>
                    </View>
                  ))}
                </View>
              )}

              <TouchableOpacity style={twrnc`bg-blue-600 py-3 rounded-lg items-center mt-4`} onPress={handleBookDemo}>
                <Text style={twrnc`text-white font-bold`}>Book a Demo</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </>
    )
  }

  const renderCareerLeapContent = () => {
    return (
      <>
        {/* What do we offer */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>What do we offer?</Text>

          <View style={twrnc`flex-row flex-wrap justify-between`}>
            {course.keyFeatures.map((feature, index) => (
              <View key={index} style={twrnc`w-[48%] mb-4 items-center`}>
                <View style={twrnc`w-16 h-16 rounded-full bg-blue-100 items-center justify-center mb-2`}>
                  {feature.icon}
                </View>
                <Text style={twrnc`text-gray-800 font-bold text-center`}>{feature.title}</Text>
                <Text style={twrnc`text-gray-600 text-sm text-center`}>{feature.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Success Roadmap */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Your Success Roadmap</Text>

          {course.roadmap.map((step, index) => (
            <View key={index} style={twrnc`flex-row mb-4`}>
              <View style={twrnc`mr-4 items-center`}>
                <View style={twrnc`w-8 h-8 rounded-full bg-blue-600 items-center justify-center`}>
                  <Text style={twrnc`text-white font-bold`}>{index + 1}</Text>
                </View>
                {index < course.roadmap.length - 1 && <View style={twrnc`w-0.5 h-16 bg-blue-300 my-1`} />}
              </View>
              <View style={twrnc`flex-1`}>
                <Text style={twrnc`text-gray-800 font-bold mb-1`}>{step}</Text>
                <Text style={twrnc`text-gray-600`}>
                  {index === 0
                    ? "Create a standout resume and optimize your LinkedIn profile for maximum visibility."
                    : index === 1
                      ? "Practice with industry experts to master common and technical interview questions."
                      : index === 2
                        ? "Learn proven strategies to negotiate the best possible compensation package."
                        : "Develop a strategic career advancement plan tailored to your goals."}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Success Story */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Success Stories</Text>

          <View style={twrnc`bg-gray-100 p-4 rounded-xl`}>
            <Text style={twrnc`text-gray-600 italic mb-4`}>"{course.testimonial.text}"</Text>
            <View style={twrnc`flex-row items-center`}>
              <View style={twrnc`w-10 h-10 rounded-full bg-blue-200 items-center justify-center mr-3`}>
                <Text style={twrnc`text-blue-800 font-bold`}>{course.testimonial.name.charAt(0)}</Text>
              </View>
              <View>
                <Text style={twrnc`text-gray-800 font-bold`}>{course.testimonial.name}</Text>
                <Text style={twrnc`text-gray-600 text-sm`}>
                  {course.testimonial.role}, {course.testimonial.company}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Who needs Career Leap */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Who needs Career Leap?</Text>

          <View style={twrnc`flex-row flex-wrap justify-between`}>
            {["Fresh Graduates", "Career Changers", "Promotion Seekers", "Returning Professionals"].map(
              (profile, index) => (
                <View key={index} style={twrnc`w-[48%] mb-4`}>
                  <View style={twrnc`bg-gray-200 h-24 rounded-lg mb-2 items-center justify-center`}>
                    <Text style={twrnc`text-gray-500 text-4xl`}>👤</Text>
                  </View>
                  <Text style={twrnc`text-gray-800 font-medium text-center`}>{profile}</Text>
                </View>
              ),
            )}
          </View>
        </View>

        {/* Program Offering */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Program Offering</Text>

          <View style={twrnc`bg-blue-600 rounded-xl p-4 mb-4`}>
            <View style={twrnc`flex-row justify-between items-center mb-4`}>
              <Text style={twrnc`text-lg font-bold text-white`}>Standard</Text>
              <Text style={twrnc`text-2xl font-bold text-white`}>₹30,000</Text>
            </View>

            {course.pricing.standard.features.map((feature, index) => (
              <View key={index} style={twrnc`flex-row items-center mb-2`}>
                <Check size={16} color="white" style={twrnc`mr-2`} />
                <Text style={twrnc`text-white`}>{feature}</Text>
              </View>
            ))}

            <TouchableOpacity style={twrnc`bg-white py-3 rounded-lg items-center mt-4`} onPress={handleBookDemo}>
              <Text style={twrnc`text-blue-600 font-bold`}>Book a Demo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sectors */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Sectors</Text>

          <View style={twrnc`flex-row flex-wrap`}>
            {course.sectors.map((sector, index) => (
              <View key={index} style={twrnc`mb-3 mr-2`}>
                <View style={twrnc`bg-blue-100 px-3 py-1 rounded-full`}>
                  <Text style={twrnc`text-blue-800`}>{sector}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Profiles placed */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Profiles placed</Text>

          <View style={twrnc`flex-row justify-around`}>
            <View style={twrnc`items-center`}>
              <View style={twrnc`w-24 h-24 rounded-full border-8 border-blue-500 items-center justify-center mb-2`}>
                <Text style={twrnc`text-blue-500 text-xl font-bold`}>{course.profiles.placed}%</Text>
              </View>
              <Text style={twrnc`text-gray-800`}>Placed</Text>
            </View>
            <View style={twrnc`items-center`}>
              <View style={twrnc`w-24 h-24 rounded-full border-8 border-gray-300 items-center justify-center mb-2`}>
                <Text style={twrnc`text-gray-500 text-xl font-bold`}>{course.profiles.seeking}%</Text>
              </View>
              <Text style={twrnc`text-gray-800`}>Seeking</Text>
            </View>
          </View>
        </View>

        {/* FAQs */}
        <View style={twrnc`px-4 py-6 bg-white border-b border-gray-200`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>FAQs</Text>

          {course.faqs.map((faq: { question: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; answer: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined }, index: React.Key | React.SetStateAction<null> | undefined) => (
            <TouchableOpacity
              key={index}
              style={twrnc`mb-3 border border-gray-300 rounded-lg overflow-hidden`}
              onPress={() => toggleFaq(index)}
            >
              <View style={twrnc`flex-row justify-between items-center p-4 bg-gray-50`}>
                <Text style={twrnc`text-gray-800 font-medium flex-1`}>{faq.question}</Text>
                {expandedFaq === index ? <ChevronUp size={20} color="#666" /> : <ChevronDown size={20} color="#666" />}
              </View>

              {expandedFaq === index && (
                <View style={twrnc`p-4 bg-white border-t border-gray-300`}>
                  <Text style={twrnc`text-gray-600`}>{faq.answer}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Need more clarity */}
        <View style={twrnc`px-4 py-6 bg-white`}>
          <Text style={twrnc`text-xl font-bold text-gray-800 mb-4`}>Need more clarity?</Text>

          <View style={twrnc`mb-6`}>
            <Text style={twrnc`text-gray-800 font-medium mb-2`}>Reach out to our counselors</Text>
            <TouchableOpacity style={twrnc`bg-gray-100 p-3 rounded-lg flex-row items-center mb-2`}>
              <Text style={twrnc`text-blue-600 mr-2`}>📞</Text>
              <Text style={twrnc`text-gray-800`}>Call us at +91 9876543210</Text>
            </TouchableOpacity>
            <TouchableOpacity style={twrnc`bg-gray-100 p-3 rounded-lg flex-row items-center`}>
              <Text style={twrnc`text-blue-600 mr-2`}>✉️</Text>
              <Text style={twrnc`text-gray-800`}>Email us at support@fluentlife.com</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={twrnc`bg-blue-600 py-3 rounded-lg items-center mt-4`} onPress={handleBookDemo}>
            <Text style={twrnc`text-white font-bold`}>Book a Demo</Text>
          </TouchableOpacity>
        </View>
      </>
    )
  }

  return (
    <View style={twrnc`flex-1 bg-white`}>
      <StatusBar style="light" />

      {/* Animated Header */}
      <Animated.View
        style={[
          twrnc`absolute top-0 left-0 right-0 z-10 pt-12 px-4 pb-4 flex-row items-center bg-white border-b border-gray-200`,
          { opacity: headerOpacity },
        ]}
      >
        <TouchableOpacity
          style={twrnc`bg-gray-800 w-12 h-12 rounded-full items-center justify-center mr-4`}
          onPress={handleBack}
        >
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text style={twrnc`text-xl font-bold text-gray-800`} numberOfLines={1}>
          {course.title}
        </Text>
      </Animated.View>

      <ScrollView
        style={twrnc`flex-1`}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {/* Course Header */}
          <View style={twrnc`bg-blue-600 pt-12 px-4 pb-6`}>
            <TouchableOpacity
              style={twrnc`bg-white/20 w-12 h-12 rounded-full items-center justify-center mb-4`}
              onPress={handleBack}
            >
              <ArrowLeft size={20} color="white" />
            </TouchableOpacity>
            <Text style={twrnc`text-2xl font-bold text-white mb-1`}>{course.title}</Text>
            <Text style={twrnc`text-white text-opacity-90 mb-4`}>{course.subtitle}</Text>

            <TouchableOpacity style={twrnc`bg-white py-3 rounded-lg items-center mb-2`} onPress={handleBookDemo}>
              <Text style={twrnc`text-blue-600 font-bold text-lg`}>Book a Demo</Text>
            </TouchableOpacity>
          </View>

          {renderCourseContent()}
        </Animated.View>
      </ScrollView>
    </View>
  )
}
