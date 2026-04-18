export type Topic = "cars" | "visint" | "cyber" | "auth" | "geo";
export type Scope = "world" | "israel" | "pa";

export interface Me {
  id: number;
  username: string;
  role: "admin" | "pm";
  topic: Topic | null;
}

export interface KPI {
  key: string;
  label: string;
  value: number;
  delta_pct: number | null;
  unit?: string | null;
}

export interface SeriesPoint {
  ts: string;
  value: number;
  lo?: number | null;
  hi?: number | null;
  kind: "history" | "forecast";
}

export interface ArticleOut {
  id: number;
  title: string;
  url: string;
  published_at: string | null;
  summary_md: string | null;
  importance: number;
  source: string | null;
}

export interface TechOut {
  name: string;
  category: "tech" | "device" | "algorithm";
  maturity: "emerging" | "current" | "mature";
  mentions: number;
}

export interface DashboardResponse {
  topic: Topic;
  scope: Scope;
  generated_at: string;
  brief_md: string | null;
  kpis: KPI[];
  series: SeriesPoint[];
  tech: TechOut[];
  articles: ArticleOut[];
}

export const TOPIC_META: Record<Topic, { label: string; blurb: string }> = {
  cars: { label: "Cars", blurb: "Autonomous, electric and connected mobility." },
  visint: { label: "Visint", blurb: "Visual intelligence, vision AI and sensing." },
  cyber: { label: "Cyberattacks", blurb: "Mobile, router and infrastructure threats." },
  auth: { label: "Authentication", blurb: "Biometrics, passkeys and credentials." },
  geo: { label: "Geolocation", blurb: "GNSS, SLAM and location intelligence." },
};

export const SCOPE_LABELS: Record<Scope, string> = {
  world: "Worldwide",
  israel: "Israel",
  pa: "Palestinian Authority",
};
