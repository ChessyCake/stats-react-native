import { StyleSheet, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context";

import StreakCard from "@/components/streakCard";
import SolvedCard from "@/components/totalSolved";
import PlatformCard from "@/components/platformCards";

import CFStreak from '@/services/codeforcesStreak';
import LCStreak from '@/services/leetcodeStreak';

type Stats = {
  questionSolved: number;
  streak: number;
};


export default function Profiles() {

  const [cfstreak, setCfStreak] = useState<Stats>()
  const [lcstreak, setLcStreak] = useState<Stats>()
const [totalStreak, setTotalStreak] = useState<number>(0);
const [total, setTotal] = useState<number>(0);
 
useEffect(() => {
  async function getData() {
    const cfs = await CFStreak();
    setCfStreak(cfs);

    const lcs = await LCStreak("_delvety");
    setLcStreak(lcs);

    setTotal((cfs?.questionSolved ?? 0) + (lcs?.questionSolved ?? 0));
    setTotalStreak((cfs?.streak ?? 0) + (lcs?.streak ?? 0));
  }
  getData();
}, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
       

        <StreakCard streak={totalStreak} />

        <SolvedCard streaks={total} />

        <PlatformCard platform="Codeforces" solved={cfstreak?.questionSolved} />
        <PlatformCard platform="LeetCode" solved={lcstreak?.questionSolved} />

        {/* <PlatformCard /> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0F",
  },

  scroll: {
    paddingBottom: 120,
  },
});