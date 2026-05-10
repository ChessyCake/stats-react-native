type Stats = {
  questionSolved: number;
  streak: number;
};

async function getCFData(): Promise<Stats> {
  const response = await fetch(
    "https://codeforces.com/api/user.status?handle=_delvety&from=1&count=1000"
  );
  const data = await response.json();

  const acSubmissions = data.result.filter(
    (el: any) => el.verdict === "OK"
  );

  const solvedProblems = new Set(
    acSubmissions.map((el: any) => `${el.problem.contestId}-${el.problem.index}`)
  );

  const uniqueDates = [...new Set<number>(
    acSubmissions.map((el: any) => new Date(el.creationTimeSeconds * 1000).setHours(0, 0, 0, 0))
  )].sort((a, b) => a - b);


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

export default getCFData