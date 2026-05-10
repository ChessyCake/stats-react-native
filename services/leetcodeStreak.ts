type Stats = {
  questionSolved: number;
  streak: number;
};

type Submission = {
  id: string;
  title: string;
  titleSlug: string;
  timestamp: string; 
};

async function getLCData(username: string): Promise<Stats> {
  const response = await fetch("https://leetcode.com/graphql/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `
        query recentAcSubmissions($username: String!, $limit: Int!) {
          recentAcSubmissionList(username: $username, limit: $limit) {
            id
            title
            titleSlug
            timestamp
          }
        }
      `,
      variables: { username, limit: 100 },
    }),
  });

  const data = await response.json();
  const submissions: Submission[] = data.data.recentAcSubmissionList;

  const solvedProblems = new Set(submissions.map((s) => s.titleSlug));

  const uniqueDates = [
    ...new Set<number>(
      submissions.map((s) =>
        new Date(parseInt(s.timestamp) * 1000).setHours(0, 0, 0, 0)
      )
    ),
  ].sort((a, b) => a - b);

  let streak = 0;
  const today = new Date().setHours(0, 0, 0, 0);
  const yesterday = today - 86400000;

  const lastDate = uniqueDates[uniqueDates.length - 1];
  if (lastDate !== today && lastDate !== yesterday) {
    streak = 0;
  } else {
    streak = 1;
    for (let i = uniqueDates.length - 2; i >= 0; i--) {
      const diff = uniqueDates[i + 1] - uniqueDates[i];
      if (diff === 86400000) {
        streak++;
      } else {
        break;
      }
    }
  }

  return {
    questionSolved: solvedProblems.size,
    streak,
  };
}


export default getLCData