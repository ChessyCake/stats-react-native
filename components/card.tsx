import {
  View,
  Text,
  StyleSheet,
  Image,
} from "react-native";

import {
  useEffect,
  useState,
} from "react";

type Contest = {
  id?: string;
  platform: string;
  title: string;
  startTime: number;
  duration?: number;
  url?: string;
};

function getPlatformColor(platform: string) {
  switch (platform.toLowerCase()) {
    case "leetcode":
      return "#FF9A3C";

    case "codeforces":
      return "#4D8DFF";

    case "atcoder":
      return "#B8B8BE";

    case "codechef":
      return "#A8795A";

    default:
      return "#71717A";
  }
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

function getTimeLeft(startTime: number) {
  const now = Date.now();

  const diff = startTime - now;

  if (diff <= 0) {
    return "LIVE";
  }

  const days = Math.floor(
    diff / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (diff % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (diff % (1000 * 60 * 60)) /
      (1000 * 60)
  );

  const seconds = Math.floor(
    (diff % (1000 * 60)) / 1000
  );

  return `${days}d ${hours
    .toString()
    .padStart(2, "0")}h ${minutes
    .toString()
    .padStart(2, "0")}m ${seconds
    .toString()
    .padStart(2, "0")}s`;
}

function formatDate(startTime: number) {
  const date = new Date(startTime);

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Card({
  platform,
  title,
  startTime,
}: Contest) {

  const [timeLeft, setTimeLeft] =
    useState(getTimeLeft(startTime));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(startTime));
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  return (
    <View style={styles.container}>
      
    
      <View style={styles.first}>

        <View
          style={[
            styles.platform,
            {
              backgroundColor:
                getPlatformColor(platform),
            },
          ]}
        >
          <Text style={styles.platformText}>
            {platform}
          </Text>
        </View>

        <Text style={styles.notification}>
          Reminder On
        </Text>
      </View>

    
      <View style={styles.second}>

        <Text
          style={styles.title}
          numberOfLines={1}
        >
          {title}
        </Text>

        <Text style={styles.time}>
          {formatDate(startTime)}
        </Text>
      </View>

    
      <View style={styles.third}>

        <Text style={styles.startsIn}>
          STARTS IN
        </Text>

        <Text
          style={styles.timer}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {timeLeft}
        </Text>
      </View>

      
      <Image
        source={getPlatformLogo(platform)}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#151518",

    padding: 22,

    marginHorizontal: 20,
    marginVertical: 10,

    borderRadius: 28,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.28,
    shadowRadius: 20,

    elevation: 10,

    position: "relative",

    overflow: "hidden",
  },

  first: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: 22,
  },

  platform: {
    paddingHorizontal: 12,
    paddingVertical: 7,

    borderRadius: 10,
  },

  platformText: {
    color: "#FFFFFF",

    fontSize: 11,
    fontWeight: "700",

    letterSpacing: 0.8,
  },

  notification: {
    color: "#9CA3AF",

    fontSize: 12,
    fontWeight: "500",
  },

  second: {
    marginBottom: 24,

    paddingRight: 80,
  },

  title: {
    color: "#F8FAFC",

    fontSize: 24,
    fontWeight: "700",

    letterSpacing: -0.8,
  },

  time: {
    color: "#9CA3AF",

    fontSize: 13,

    marginTop: 8,
  },

  third: {
    paddingRight: 90,
  },

  startsIn: {
    color: "#71717A",

    fontSize: 11,
    fontWeight: "600",

    letterSpacing: 1.4,

    marginBottom: 10,
  },

  timer: {
    color: "#22C55E",

    fontSize: 24,
    fontWeight: "800",

    letterSpacing: -0.5,
  },

  logo: {
    height: 56,
    width: 56,

    position: "absolute",

    bottom: 24,
    right: 22,

    opacity: 0.95,
  },
});