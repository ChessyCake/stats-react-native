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
    "https://www.codechef.com/api/list/contests/all?sort_by=START&sorting_order=asc&offset=0&mode=all"
  );

  const data = await response.json();

  return data.future_contests.map((el: any) => ({
    id: `cc-${el.contest_code}`,

    platform: "CodeChef",

    title: el.contest_name,

    startTime: new Date(
      el.contest_start_date_iso
    ).getTime(),

    duration:
      Number(el.contest_duration) * 60,

    url: `https://www.codechef.com/${el.contest_code}`,
  }));
}

export default getCodeforces