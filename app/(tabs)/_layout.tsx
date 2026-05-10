import { Tabs } from "expo-router";
import React from "react";

import {
  House,
  UserRound,
} from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: "#2E7BFF",
        tabBarInactiveTintColor: "#6B7280",

        tabBarStyle: {
          backgroundColor: "#111113",

          borderTopWidth: 1,
          borderTopColor: "rgba(255,255,255,0.06)",

          height: 72,

          paddingTop: 10,
          paddingBottom: 10,

          position: "absolute",

          marginHorizontal: 20,
          marginBottom: 20,

          borderRadius: 24,

          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 10,
          },
          shadowOpacity: 0.3,
          shadowRadius: 20,

          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",

          marginTop: 4,

          letterSpacing: 0.3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Tracker",

          tabBarIcon: ({ color, focused }) => (
            <House
              color={color}
              size={focused ? 24 : 22}
              strokeWidth={2.2}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profiles"
        options={{
          title: "Profiles",

          tabBarIcon: ({ color, focused }) => (
            <UserRound
              color={color}
              size={focused ? 24 : 22}
              strokeWidth={2.2}
            />
          ),
        }}
      />
    </Tabs>
  );
}