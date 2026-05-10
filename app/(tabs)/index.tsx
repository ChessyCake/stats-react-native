import { SafeAreaView } from "react-native-safe-area-context";

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";

import { useEffect, useMemo, useState } from "react";

import Card from "@/components/card";

import CFData from "@/services/codeforces";
import CCData from "@/services/codechef";
import LCData from "@/services/leetcode";

import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Contest = {
  id: string;
  platform: string;
  title: string;
  startTime: number;
  duration?: number;
  url?: string;
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function requestNotificationPermission() {
  const { status } =
    await Notifications.requestPermissionsAsync();

  if (status !== "granted") {
    alert("Notification permission denied");
  }
}

async function scheduleContestNotifications(
  contests: Contest[]
) {
  const stored = await AsyncStorage.getItem(
    "scheduledContestIds"
  );

  let scheduledIds: string[] = stored
    ? JSON.parse(stored)
    : [];

  for (const contest of contests) {

    if (scheduledIds.includes(contest.id)) {
      continue;
    }

    const contestStart = contest.startTime;

    const notifications = [
      {
        title: "Contest Tomorrow 🚀",
        body: `${contest.title} starts in 24 hours`,
        time: contestStart - 24 * 60 * 60 * 1000,
      },

      {
        title: "Contest Soon ⏰",
        body: `${contest.title} starts in 30 minutes`,
        time: contestStart - 30 * 60 * 1000,
      },

      {
        title: "Contest Started 🔥",
        body: `${contest.title} has started`,
        time: contestStart,
      },
    ];

    for (const notif of notifications) {

  
      if (notif.time < Date.now()) {
        continue;
      }

      await Notifications.scheduleNotificationAsync({
  content: {
    title: notif.title,
    body: notif.body,
  },

  trigger: {
    type: Notifications.SchedulableTriggerInputTypes.DATE,
    date: new Date(notif.time),
  },
});
    }

    scheduledIds.push(contest.id);
  }

  await AsyncStorage.setItem(
    "scheduledContestIds",
    JSON.stringify(scheduledIds)
  );
}

export default function Index() {
  const [cf, setCf] = useState<Contest[]>([]);
  const [cc, setCc] = useState<Contest[]>([]);
  const [lc, setLc] = useState<Contest[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function getData() {

      try {

        await requestNotificationPermission();

        const cfd = await CFData();
        setCf(cfd);

        const ccd = await CCData();
        setCc(ccd);

        const lcd = await LCData();
        setLc(lcd);

        const allContests = [
          ...cfd,
          ...ccd,
          ...lcd,
        ];

        await scheduleContestNotifications(
          allContests
        );

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getData();

    const interval = setInterval(() => {
      getData();
    }, 15 * 60 * 1000);

    return () => clearInterval(interval);

  }, []);

  const contests = useMemo(() => {
    return [...cf, ...cc, ...lc].sort(
      (a, b) => a.startTime - b.startTime
    );
  }, [cf, cc, lc]);

  if (loading) {
    return (
      <SafeAreaView style={styles.loaderContainer}>
        <ActivityIndicator
          size="large"
          color="#4285F4"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.logoText}>
          CP Tracker
        </Text>
      </View>

      <View style={styles.contest}>
        <Text style={styles.heading}>
          Upcoming Contests
        </Text>

        <View style={styles.filter}>
          <Text style={styles.filterText}>
            FILTER
          </Text>
        </View>
      </View>

      <FlatList
        data={contests}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        renderItem={({ item }) => (
          <Card
            platform={item.platform}
            title={item.title}
            startTime={item.startTime}
          />
        )}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0F",
  },

  loaderContainer: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#0D0D0F",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  logoText: {
    color: "#fff",

    fontSize: 22,
    fontWeight: "700",

    letterSpacing: 0.5,
  },

  contest: {
    marginTop: 28,

    paddingHorizontal: 20,
    paddingVertical: 10,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  heading: {
    color: "#fff",

    fontSize: 36,
    fontWeight: "700",

    width: "65%",

    lineHeight: 42,

    letterSpacing: -1,
  },

  filter: {
    borderWidth: 1,
    borderColor: "#2E7BFF",

    backgroundColor: "rgba(66,133,244,0.08)",

    paddingHorizontal: 18,
    paddingVertical: 10,

    borderRadius: 30,
  },

  filterText: {
    color: "#4285F4",

    fontWeight: "700",

    letterSpacing: 1,

    fontSize: 12,
  },

  scroll: {
    paddingTop: 18,
    paddingBottom: 140,
  },
});