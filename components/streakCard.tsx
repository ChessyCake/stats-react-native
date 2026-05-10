import { View, Text, StyleSheet } from "react-native";
import React from "react";

import { Flame } from "lucide-react-native";


type Props = {
  streak?: number;
};

export default function StreakCard({ streak }: Props) {
  return (
    <View style={styles.container}>
      
      <View style={styles.orangeGlow} />

  
      <View style={styles.streakText}>
        <Flame
          color="#FF7A00"
          fill="#FF7A00"
          size={22}
        />

        <Text style={styles.heading}>
          CURRENT STREAK
        </Text>
      </View>

    
      <View style={styles.streakDay}>
        <Text style={styles.dayCount}>
          {streak ?? 0}
        </Text>

        <Text style={styles.dayLabel}>
          days
        </Text>
      </View>

     
      <Text style={styles.subText}>
        Keep it up! Let the grind continue
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#151518",

    borderRadius: 28,

    marginHorizontal: 20,
    marginTop: 20,

    paddingVertical: 28,
    paddingHorizontal: 22,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",

    overflow: "hidden",

    position: "relative",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.28,
    shadowRadius: 24,

    elevation: 10,
  },

  orangeGlow: {
    position: "absolute",

    width: 260,
    height: 260,

    backgroundColor: "#FF7A00",

    borderRadius: 999,

    opacity: 0.14,

    top: -130,
    left: -50,

    shadowColor: "#FF7A00",
    shadowOpacity: 0.8,
    shadowRadius: 80,

    elevation: 30,
  },

  streakText: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    gap: 8,
  },

  heading: {
    fontSize: 12,

    color: "#B8B8BE",

    fontWeight: "700",

    letterSpacing: 2,
  },

  streakDay: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",

    marginTop: 14,

    gap: 8,
  },

  dayCount: {
    fontSize: 76,

    color: "#F8FAFC",

    fontWeight: "800",

    letterSpacing: -4,

    lineHeight: 82,
  },

  dayLabel: {
    color: "#D1D5DB",

    fontSize: 30,

    fontWeight: "600",

    marginBottom: 10,
  },

  subText: {
    color: "#9CA3AF",

    fontSize: 15,

    textAlign: "center",

    marginTop: 18,

    lineHeight: 24,

    paddingHorizontal: 10,
  },
});