import { View, Text, StyleSheet } from "react-native";
import React from "react";

import { Image } from "expo-image";
// import { ChevronUp } from "lucide-react-native";

type Props = {
  platform: string;
  solved?: number;
}

function getPlatformLogo(platform: string) {
  switch (platform.toLowerCase()) {
    case "leetcode":
      return require("@/assets/images/leetcodelogo.png");

    case "codeforces":
      return require("@/assets/images/codeforces.webp");

    case "codechef":
      return require("@/assets/images/codechef.png");
    
    case "atcoder":
    return require("@/assets/images/atcoder.svg");  

    default:
      return require("@/assets/images/leetcodelogo.png");
  }
}


export default function PlatformCard( {platform, solved}: Props) {
  return (
    <View style={styles.container}>
      

      <View style={styles.platform}>
        
        <View style={styles.left}>
          <View style={styles.logoContainer}>
            <Image
        source={getPlatformLogo(platform)} style={styles.logo} />
          </View>

          <Text style={styles.platformName}>{platform}</Text>
        </View>

        <View style={styles.sync}>
          <Text style={styles.syncText}>Synced Just Now</Text>
        </View>
      </View>

      <View style={styles.solved}>
        
        <View>
          <Text style={styles.solvedCount}>{solved}</Text>

          <Text style={styles.solvedLabel}>Solved</Text>

          {/* <View style={styles.ratingRow}>
            <ChevronUp size={14} color="#22C55E" />

            <Text style={styles.rating}>
              
            </Text>
          </View> */}
        </View>

   
        <View style={styles.graphContainer}>
          <View style={[styles.bar, { height: 18 }]} />
          <View style={[styles.bar, { height: 26 }]} />
          <View style={[styles.bar, { height: 20 }]} />
          <View style={[styles.bar, { height: 36 }]} />
          <View style={[styles.bar, { height: 48 }]} />
          <View style={[styles.bar, { height: 40 }]} />
          <View style={[styles.bar, { height: 58 }]} />
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 14,

    backgroundColor: "#151518",

    borderRadius: 24,

    padding: 18,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,

    elevation: 8,
  },

  platform: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: 26,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",

    gap: 12,
  },

  logoContainer: {
    width: 42,
    height: 42,

    borderRadius: 12,

    backgroundColor: "rgba(255,122,0,0.12)",

    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 22,
    height: 22,
  },

  platformName: {
    color: "#F8FAFC",

    fontSize: 22,
    fontWeight: "700",

    letterSpacing: -0.5,
  },

  sync: {
    backgroundColor: "rgba(255,255,255,0.05)",

    paddingHorizontal: 10,
    paddingVertical: 6,

    borderRadius: 10,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.04)",
  },

  syncText: {
    color: "#9CA3AF",

    fontSize: 12,
    fontWeight: "500",
  },

  solved: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  solvedCount: {
    color: "#FFFFFF",

    fontSize: 44,
    fontWeight: "800",

    letterSpacing: -2,
  },

  solvedLabel: {
    color: "#9CA3AF",

    fontSize: 14,

    marginTop: -2,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",

    marginTop: 8,
  },

  rating: {
    color: "#60A5FA",

    fontSize: 14,
    fontWeight: "600",
  },

  graphContainer: {
    flexDirection: "row",
    alignItems: "flex-end",

    gap: 6,

    height: 70,
  },

  bar: {
    width: 10,

    borderRadius: 999,

    backgroundColor: "#7C9DFF",

    opacity: 0.85,
  },
});