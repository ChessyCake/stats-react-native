type Contest = {
  id: string;
  platform: string;
  title: string;
  startTime: number;
  duration?: number;
  url?: string;
};

export async function getCodeforces(): Promise<Contest[]> {
  const response = await fetch(
    "https://codeforces.com/api/contest.list?gym=false",
  );

  const data = await response.json();

  return data.result
    .filter((el: any) => el.phase === "BEFORE")
    .map((el: any) => ({
      id: `cf-${el.id}`,

      platform: "Codeforces",

      title: el.name,

      startTime: el.startTimeSeconds * 1000,

      duration: el.durationSeconds,

      url: `https://codeforces.com/contest/${el.id}`,
    }));
}

export default getCodeforces;
