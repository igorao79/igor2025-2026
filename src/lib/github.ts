import { unstable_cache } from "next/cache";
import snapshot from "@/data/2026.json";
import { daysOfYear } from "./years";

export const username = process.env.GITHUB_USERNAME || "igorao79";

export type Project = {
  name: string;
  language: string | null;
  description: string | null;
  date: string;
  stars: number;
};

type Repository = {
  name: string;
  created_at: string;
  language: string | null;
  description: string | null;
  stargazers_count: number;
  fork: boolean;
  private: boolean;
};

type Day = { date: string; contributionCount: number };

async function request(url: string, body?: string) {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: {
      "User-Agent": "year-in-code",
      ...(body && { "Content-Type": "application/json" }),
      ...(token && url.startsWith("https://api.github.com/") && { Authorization: "Bearer " + token }),
    },
    body,
    signal: AbortSignal.timeout(6000),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("GitHub " + response.status);
  return response;
}

async function repositories(user: string, year: number) {
  const projects: Project[] = [];
  for (let page = 1; ; page++) {
    const response = await request(
      `https://api.github.com/users/${encodeURIComponent(user)}/repos?type=owner&sort=created&direction=desc&per_page=100&page=${page}`,
    );
    const items: Repository[] = await response.json();
    for (const repo of items) {
      const created = Number(repo.created_at.slice(0, 4));
      if (created < year) return projects;
      if (created !== year || repo.fork || repo.private) continue;
      projects.push({
        name: repo.name, language: repo.language, stars: repo.stargazers_count,
        date: repo.created_at.slice(0, 10), description: repo.description,
      });
    }
    if (items.length < 100) return projects;
  }
}

// Without a token, search only counts indexed public commits on default branches.
async function publicCommits(user: string, year: number) {
  const query = encodeURIComponent(`author:${user} author-date:${year}-01-01..${year}-12-31`);
  const response = await request(`https://api.github.com/search/commits?q=${query}&per_page=1`);
  const result = await response.json();
  if (result.incomplete_results || !Number.isInteger(result.total_count)) throw new Error("Incomplete search");
  return result.total_count as number;
}

// The public profile renders a table of dates and a separate list of accessible
// labels linked by id. Never substitute zeros if GitHub changes that markup.
async function publicCalendar(user: string, year: number) {
  const response = await request(
    `https://github.com/users/${encodeURIComponent(user)}/contributions?from=${year}-01-01&to=${year}-12-31`,
  );
  const html = await response.text();
  const counts = new Map<string, number>();
  for (const [, id, count] of html.matchAll(/for="(contribution-day-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g)) {
    counts.set(id, count === "No" ? 0 : Number(count.replaceAll(",", "")));
  }
  const values = new Map<string, number>();
  for (const [, date, id] of html.matchAll(/data-date="([\d-]+)"[^>]*id="(contribution-day-[^"]+)"/g)) {
    const count = counts.get(id);
    if (count !== undefined) values.set(date, count);
  }
  return orderedDays(year, values);
}

function orderedDays(year: number, values: Map<string, number>) {
  const today = new Date().toISOString().slice(0, 10);
  return daysOfYear(year).map((day) => {
    const date = day.toISOString().slice(0, 10);
    if (date > today) return 0;
    const value = values.get(date);
    if (value === undefined || !Number.isInteger(value)) throw new Error("Incomplete calendar");
    return value;
  });
}

async function contributions(user: string, year: number) {
  const query = `query($user: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $user) {
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        contributionCalendar { weeks { contributionDays { date contributionCount } } }
      }
    }
  }`;
  const variables = { user, from: year + "-01-01T00:00:00Z", to: year + "-12-31T23:59:59Z" };
  const response = await request("https://api.github.com/graphql", JSON.stringify({ query, variables }));
  const result = await response.json();
  const collection = result.data?.user?.contributionsCollection;
  if (result.errors || !collection) throw new Error("No GitHub collection");
  const weeks: { contributionDays: Day[] }[] = collection.contributionCalendar.weeks;
  const values = weeks.flatMap((week) => week.contributionDays);
  return {
    commits: collection.totalCommitContributions as number,
    days: orderedDays(year, new Map(values.map((day) => [day.date, day.contributionCount]))),
  };
}

const cacheOptions = { revalidate: 3600 };
const getProjects = unstable_cache(repositories, ["public-projects"], cacheOptions);
const getPublicCommits = unstable_cache(publicCommits, ["public-commits"], cacheOptions);
const getPublicCalendar = unstable_cache(publicCalendar, ["public-calendar"], cacheOptions);
const getContributions = unstable_cache(contributions, ["contributions"], cacheOptions);

export async function activity(year: number) {
  if (process.env.GITHUB_TOKEN) {
    try {
      return { ...await getContributions(username, year), publicOnly: false, asOf: null };
    } catch {
      // A missing scope or expired token must not break the archive.
    }
  }
  const [commits, days] = await Promise.all([
    getPublicCommits(username, year).catch(() => null),
    getPublicCalendar(username, year).catch(() => null),
  ]);
  const backup = fallback(year);
  return {
    commits: commits ?? backup?.commits ?? null,
    days: days ?? backup?.days ?? null,
    publicOnly: commits !== null,
    asOf: commits === null || !days ? backup?.asOf ?? null : null,
  };
}

function fallback(year: number) {
  return year === 2026 && username === "igorao79" ? snapshot : null;
}

export async function report(year: number) {
  const [stats, projects] = await Promise.all([
    activity(year),
    getProjects(username, year).catch(() => null),
  ]);
  const backup = fallback(year);
  return {
    ...stats,
    projects: projects ?? backup?.projects ?? null,
    asOf: stats.asOf ?? (projects === null ? backup?.asOf ?? null : null),
  };
}

export type Report = Awaited<ReturnType<typeof report>>;
