type Contest = {
  id: string;
  platform: string;
  title: string;
  startTime: number;
  duration?: number;
  url?: string;
};

export async function getLeetcode(): Promise<Contest[]> {
  const response = await fetch(
    "https://leetcode.com/graphql/",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        query: `
          query contestV2UpcomingContests {
            contestV2UpcomingContests {
              titleSlug
              title
              startTime
              duration
            }
          }
        `,
      }),
    }
  );

  const data = await response.json();

  return data.data.contestV2UpcomingContests.map(
    (el: any) => ({
      id: `lc-${el.titleSlug}`,

      platform: "LeetCode",

      title: el.title,

      startTime: el.startTime * 1000,

      duration: el.duration,

      url: `https://leetcode.com/contest/${el.titleSlug}`,
    })
  );
}

export default getLeetcode;