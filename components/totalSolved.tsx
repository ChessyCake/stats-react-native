import { View, Text, StyleSheet } from "react-native";
import React from "react";

import { TrendingUp } from "lucide-react-native";

type Props = {
  streaks?: number;
};


export default function TotalSolved({ streaks }: Props) {
  return (
    <View style={styles.container}>
      
      <View style={styles.topSection}>

        <View>
          <Text style={styles.heading}>
            Total Progress
          </Text>

          <Text style={styles.subHeading}>
            Across all platforms
          </Text>
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.totalSolved}>
            {streaks ?? 0}
          </Text>

          <Text style={styles.problemText}>
            Problems
          </Text>
        </View>

      </View>

      <View style={styles.bottomSection}>

        <View style={styles.quoteContainer}>
          <TrendingUp
            size={18}
            color="#FF7A00"
          />

          <Text style={styles.quote}>
            Keep Grinding
          </Text>
        </View>

        <Text style={styles.weekText}>
           solved this week
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#151518",

    marginHorizontal: 20,
    marginTop: 16,

    borderRadius: 24,

    padding: 22,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.22,
    shadowRadius: 20,

    elevation: 8,
  },

  topSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    paddingBottom: 22,

    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },

  heading: {
    color: "#F8FAFC",

    fontSize: 22,
    fontWeight: "700",

    letterSpacing: -0.7,
  },

  subHeading: {
    color: "#9CA3AF",

    fontSize: 13,

    marginTop: 4,
  },

  totalContainer: {
    alignItems: "flex-end",
  },

  totalSolved: {
    color: "#FFFFFF",

    fontSize: 34,
    fontWeight: "800",

    letterSpacing: -1.5,
  },

  problemText: {
    color: "#9CA3AF",

    fontSize: 13,

    marginTop: 2,
  },

  bottomSection: {
    paddingTop: 20,

    justifyContent: "center",
    alignItems: "center",
  },

  quoteContainer: {
    flexDirection: "row",
    alignItems: "center",

    gap: 6,
  },

  quote: {
    color: "#FF7A00",

    fontSize: 22,
    fontWeight: "700",

    letterSpacing: -0.5,
  },

  weekText: {
    color: "#9CA3AF",

    fontSize: 14,

    marginTop: 10,
  },
});