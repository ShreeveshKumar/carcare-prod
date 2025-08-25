  import React from "react"
  import { Tabs } from "expo-router"
  import { Home, Users, Mic, MonitorPlay, MessageCircle } from "lucide-react-native"
  import { useTheme } from "../context/ThemeContext"
  import { View } from "react-native"

  export default function TabsLayout() {

    return (
      <View style={{ flex: 1 }}>
        <Tabs
          screenOptions={{
            tabBarStyle: {
              backgroundColor:  "#FFFFFF",
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
              borderTopWidth: 1,
              borderTopColor: "#E5E7EB",
            },
            tabBarActiveTintColor: "#0369A1",
            tabBarInactiveTintColor: "#6B7280",
            tabBarLabelStyle: {
              fontFamily: "Inter-Medium",
              fontSize: 12,
            },
            headerShown: false,
            animation: "fade",
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Home",
              tabBarIcon: ({ color }) => <Home size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="friends"
            options={{
              title: "Friends & Chat",
              tabBarIcon: ({ color }) => <MessageCircle size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="speaking"
            options={{
              title: "Speaking",
              tabBarIcon: ({ color }) => <Mic size={24} color={color} />,
            }}
          />
          <Tabs.Screen
            name="masterclass"
            options={{
              title: "Masterclass",
              tabBarIcon: ({ color }) => <MonitorPlay size={24} color={color} />,
            }}
          />

        
        
        </Tabs>
      </View>
    )
  }
