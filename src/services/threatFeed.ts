/**
 * Live vulnerability feed for the threat radar and the /live page.
 * There is no feed endpoint on our backend, so the browser reads the public sources directly:
 *  - CISA KEV  (vulnerabilities known to be exploited)
 *  - NVD       (new CVEs and their CVSS scores)
 *  - GitHub    (malicious packages)
 */

const KEV_URL =
  "https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json";
const NVD_URL = "https://services.nvd.nist.gov/rest/json/cves/2.0";
const MALWARE_URL = "https://api.github.com/advisories?type=malware&sort=published&per_page=50";

const DAY_MS = 24 * 60 * 60 * 1000;
const RECENT_DAYS = 3;
const KEV_ITEMS = 40;
const TIMEOUT_MS = 30_000;
const CACHE_KEY = "vaptfix_threat_feed_v1";

/** NVD allows about 5 calls per 30 s per visitor, so results are reused for this long. */
export const FEED_TTL_MS = 10 * 60 * 1000;

export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "UNKNOWN";
export type FeedCategory = "exploited" | "ai_ml" | "quantum_crypto" | "supply_chain";

export interface ThreatItem {
  id: string;
  title: string;
  detail: string;
  severity: Severity;
  meta: string;
  /** ISO date used for sorting and display. */
  date: string;
  url: string;
}

export interface ThreatFeed {
  /** CVEs published since local midnight; null when NVD could not be reached. */
  newToday: number | null;
  /** Added to CISA KEV in the last 7 days; null when KEV could not be reached. */
  exploitedThisWeek: number | null;
  items: Record<FeedCategory, ThreatItem[]>;
  /** Categories whose source did not answer. */
  failed: FeedCategory[];
  fetchedAt: number;
}

export const FEED_TABS: { key: FeedCategory; label: string }[] = [
  { key: "exploited", label: "Exploited" },
  { key: "ai_ml", label: "AI & ML" },
  { key: "quantum_crypto", label: "Quantum & crypto" },
  { key: "supply_chain", label: "Malicious packages" },
];

// Same palette as the admin dashboard (src/utils/severityColors.js).
export const SEVERITY_COLORS: Record<Severity, string> = {
  CRITICAL: "#b42318",
  HIGH: "#dc2626",
  MEDIUM: "#f59e0b",
  LOW: "#10b981",
  UNKNOWN: "#8E88A8",
};

const AI_PATTERN =
  /\b(LLMs?|MCP|ChatGPT|GPT-[3-9]|OpenAI|Anthropic|Claude|Copilot|LangChain|LangGraph|LlamaIndex|Ollama|vLLM|PyTorch|TensorFlow|Hugging ?Face|ComfyUI|Gradio|MLflow|AI (?:agents?|gateway|assistant|models?|chat\w*)|machine learning|prompt injection|language models?)\b/i;
const CRYPTO_PATTERN =
  /\b(cryptograph\w*|OpenSSL|wolfSSL|GnuTLS|mbed ?TLS|BoringSSL|libgcrypt|post-quantum|quantum|ML-KEM|ML-DSA|JWT signing|signing keys?|(?:encryption|private) keys?|signature verification|certificate (?:validation|verification)|predictable (?:random|seed|token)\w*|weak (?:encryption|hash\w*|cipher))\b/i;

interface KevEntry {
  cveID: string;
  vulnerabilityName: string;
  shortDescription: string;
  dateAdded: string;
}

interface NvdCve {
  id: string;
  published: string;
  vulnStatus?: string;
  descriptions?: { lang: string; value: string }[];
  metrics?: Record<string, any[]>;
}

interface NvdResponse {
  totalResults: number;
  vulnerabilities: { cve: NvdCve }[];
}

interface GithubAdvisory {
  ghsa_id: string;
  html_url: string;
  summary: string;
  published_at: string;
  vulnerabilities?: { package?: { ecosystem?: string; name?: string } }[];
}

async function getJson<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal, credentials: "omit" });
    if (!response.ok) throw new Error(`Threat feed source answered ${response.status}`);
    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

function nvdUrl(params: Record<string, string>) {
  return `${NVD_URL}?${new URLSearchParams(params)}`;
}

/** NVD timestamps are UTC but carry no zone suffix. */
function utcIso(value: string) {
  return /(?:Z|[+-]\d\d:\d\d)$/.test(value) ? value : `${value}Z`;
}

function describe(cve: NvdCve) {
  const text = cve.descriptions?.find((entry) => entry.lang === "en")?.value || "";
  return text.replace(/\s+/g, " ").trim();
}

/** Newest CVSS version first; the "Primary" score wins within a version. */
function scoreOf(cve?: NvdCve): { score: number | null; severity: Severity } {
  for (const key of ["cvssMetricV40", "cvssMetricV31", "cvssMetricV30", "cvssMetricV2"]) {
    const list = cve?.metrics?.[key];
    const metric = list?.find((entry) => entry.type === "Primary") || list?.[0];
    const score = metric?.cvssData?.baseScore;
    if (typeof score !== "number") continue;
    const severity = String(metric.cvssData.baseSeverity || metric.baseSeverity || "").toUpperCase();
    return { score, severity: severity in SEVERITY_COLORS ? (severity as Severity) : "UNKNOWN" };
  }
  return { score: null, severity: "UNKNOWN" };
}

function isActivelyExploited(cve: NvdCve) {
  return !!cve.metrics?.ssvcV203?.some((entry) =>
    entry.ssvcData?.options?.some((option: any) => option.exploitation === "active"),
  );
}

/** "Nezha before 2.9.0 contains an X vulnerability in…" → "Nezha: X". */
function titleOf(detail: string) {
  const match = detail.match(/^(.{2,120}?) (?:contains?|has) an? (.{4,90}?) vulnerabilit/i);
  if (match) {
    const product = match[1]
      .replace(/\s+(?:v?\d[\w.]*|before|through|up to|prior|versions?|from)\b.*$/i, "")
      .trim();
    if (product) return `${product}: ${match[2]}`;
  }
  const sentence = detail.split(/\.\s/)[0];
  if (sentence.length > 140) return `${sentence.slice(0, 140).replace(/\s+\S*$/, "")}…`;
  return sentence || "Details pending";
}

const nvdPage = (id: string) => `https://nvd.nist.gov/vuln/detail/${encodeURIComponent(id)}`;

function fromCve(cve: NvdCve, note = ""): ThreatItem {
  const { score, severity } = scoreOf(cve);
  const detail = describe(cve);
  const rating = score === null ? "not yet scored" : `CVSS ${score.toFixed(1)}`;
  return {
    id: cve.id,
    title: titleOf(detail),
    detail,
    severity,
    meta: note ? `${rating} · ${note}` : rating,
    date: utcIso(cve.published),
    url: nvdPage(cve.id),
  };
}

function fromKev(entry: KevEntry, cve?: NvdCve): ThreatItem {
  const { score, severity } = scoreOf(cve);
  return {
    id: entry.cveID,
    title: entry.vulnerabilityName.trim().replace(/ Vulnerability$/i, ""),
    detail: entry.shortDescription,
    severity,
    meta: score === null ? "CISA KEV" : `CVSS ${score.toFixed(1)} · CISA KEV`,
    date: entry.dateAdded,
    url: nvdPage(entry.cveID),
  };
}

function fromMalware(advisory: GithubAdvisory): ThreatItem {
  const pkg = advisory.vulnerabilities?.[0]?.package;
  const registry = pkg?.ecosystem === "pip" ? "PyPI" : pkg?.ecosystem;
  return {
    id: advisory.ghsa_id,
    title: pkg?.name ? `${pkg.name}${registry ? ` (${registry})` : ""}` : advisory.summary,
    detail: advisory.summary,
    severity: "CRITICAL",
    meta: "malicious package",
    date: advisory.published_at,
    url: advisory.html_url,
  };
}

const newestFirst = (a: ThreatItem, b: ThreatItem) => Date.parse(b.date) - Date.parse(a.date);

async function fetchFeed(): Promise<ThreatFeed> {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  const [kevResult, recentResult, malwareResult] = await Promise.allSettled([
    getJson<{ vulnerabilities: KevEntry[] }>(KEV_URL),
    getJson<NvdResponse>(
      nvdUrl({
        pubStartDate: new Date(now.getTime() - RECENT_DAYS * DAY_MS).toISOString(),
        pubEndDate: now.toISOString(),
        resultsPerPage: "2000",
      }),
    ),
    getJson<GithubAdvisory[]>(MALWARE_URL),
  ]);

  const recent =
    recentResult.status === "fulfilled"
      ? recentResult.value.vulnerabilities
          .map((entry) => entry.cve)
          .filter((cve) => cve.vulnStatus !== "Rejected")
      : null;
  const kev =
    kevResult.status === "fulfilled"
      ? [...kevResult.value.vulnerabilities].sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
      : null;

  // Scores for the listed KEV entries; many of them are older CVEs outside the recent window.
  const listedKev = kev?.slice(0, KEV_ITEMS) || [];
  const known = new Map((recent || []).map((cve) => [cve.id, cve]));
  const missing = listedKev.map((entry) => entry.cveID).filter((id) => !known.has(id));
  if (missing.length) {
    try {
      const scores = await getJson<NvdResponse>(nvdUrl({ cveIds: missing.join(",") }));
      scores.vulnerabilities.forEach(({ cve }) => known.set(cve.id, cve));
    } catch {
      /* The entries are still listed, only without a score. */
    }
  }

  const kevIds = new Set(kev?.map((entry) => entry.cveID));
  const exploited = [
    ...listedKev.map((entry) => fromKev(entry, known.get(entry.cveID))),
    ...(recent || [])
      .filter((cve) => isActivelyExploited(cve) && !kevIds.has(cve.id))
      .map((cve) => fromCve(cve, "exploitation active")),
  ];
  const matching = (pattern: RegExp) =>
    (recent || []).filter((cve) => pattern.test(describe(cve))).map((cve) => fromCve(cve));

  const failed: FeedCategory[] = [];
  if (!kev) failed.push("exploited");
  if (!recent) failed.push("ai_ml", "quantum_crypto");
  if (malwareResult.status === "rejected") failed.push("supply_chain");

  const weekAgo = now.getTime() - 7 * DAY_MS;
  return {
    newToday: recent
      ? recent.filter((cve) => Date.parse(utcIso(cve.published)) >= midnight).length
      : null,
    exploitedThisWeek: kev
      ? kev.filter((entry) => Date.parse(entry.dateAdded) >= weekAgo).length
      : null,
    items: {
      exploited: exploited.sort(newestFirst),
      ai_ml: matching(AI_PATTERN).sort(newestFirst),
      quantum_crypto: matching(CRYPTO_PATTERN).sort(newestFirst),
      supply_chain:
        malwareResult.status === "fulfilled"
          ? malwareResult.value.map(fromMalware).sort(newestFirst)
          : [],
    },
    failed,
    fetchedAt: now.getTime(),
  };
}

function readCache(): ThreatFeed | null {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null") as ThreatFeed | null;
    return cached && Date.now() - cached.fetchedAt < FEED_TTL_MS ? cached : null;
  } catch {
    return null;
  }
}

let pending: Promise<ThreatFeed> | null = null;

/** Shared by the radar and the /live page, so moving between them does not download twice. */
export function loadThreatFeed(): Promise<ThreatFeed> {
  const cached = readCache();
  if (cached) return Promise.resolve(cached);
  if (!pending) {
    pending = fetchFeed()
      .then((feed) => {
        // A partial answer is shown but not kept, so the next load tries the missing source again.
        if (!feed.failed.length) {
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify(feed));
          } catch {
            /* Storage full or blocked. */
          }
        }
        return feed;
      })
      .finally(() => {
        pending = null;
      });
  }
  return pending;
}

export function formatFeedDate(date: string) {
  // KEV gives a plain day; reading it as local time would shift it in the Americas.
  const plainDay = /^\d{4}-\d{2}-\d{2}$/.test(date);
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(plainDay ? { timeZone: "UTC" } : {}),
  });
}
