import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

type Row = Record<string, unknown>;

const STORAGE_KEY = "kazilink.mock_session";

const seededCategories: Row[] = [
  { id: "cat-tech", slug: "technology", name_en: "Technology", name_sw: "Teknolojia", description_en: "Software, IT and engineering roles", description_sw: "Nafasi za programu, IT na uhandisi", active: true, sort_order: 1 },
  { id: "cat-fin", slug: "finance", name_en: "Finance & Banking", name_sw: "Fedha na Benki", description_en: "Accounting, banking and finance", description_sw: "Uhasibu, benki na fedha", active: true, sort_order: 2 },
  { id: "cat-health", slug: "healthcare", name_en: "Healthcare", name_sw: "Afya", description_en: "Medical and health services", description_sw: "Huduma za matibabu na afya", active: true, sort_order: 3 },
  { id: "cat-edu", slug: "education", name_en: "Education", name_sw: "Elimu", description_en: "Teaching and training", description_sw: "Ualimu na mafunzo", active: true, sort_order: 4 },
  { id: "cat-agri", slug: "agriculture", name_en: "Agriculture", name_sw: "Kilimo", description_en: "Farming and agribusiness", description_sw: "Kilimo na biashara ya kilimo", active: true, sort_order: 5 },
  { id: "cat-const", slug: "construction", name_en: "Construction", name_sw: "Ujenzi", description_en: "Building and civil works", description_sw: "Ujenzi na kazi za kiraia", active: true, sort_order: 6 },
  { id: "cat-hosp", slug: "hospitality", name_en: "Hospitality & Tourism", name_sw: "Ukaribishaji na Utalii", description_en: "Hotels, restaurants and tourism", description_sw: "Hoteli, migahawa na utalii", active: true, sort_order: 7 },
  { id: "cat-sales", slug: "sales", name_en: "Sales & Marketing", name_sw: "Mauzo na Uuzaji", description_en: "Sales, marketing and business development", description_sw: "Mauzo, uuzaji na maendeleo ya biashara", active: true, sort_order: 8 },
  { id: "cat-log", slug: "logistics", name_en: "Logistics & Transport", name_sw: "Usafirishaji", description_en: "Transport, warehousing and supply chain", description_sw: "Usafirishaji, ghala na mnyororo wa ugavi", active: true, sort_order: 9 },
  { id: "cat-ngo", slug: "ngo", name_en: "NGO & Non-Profit", name_sw: "Mashirika Yasiyo ya Kiserikali", description_en: "Development and humanitarian roles", description_sw: "Nafasi za maendeleo na kibinadamu", active: true, sort_order: 10 },
  { id: "cat-gov", slug: "government", name_en: "Government & Public Sector", name_sw: "Serikali na Sekta ya Umma", description_en: "Public sector roles", description_sw: "Nafasi za sekta ya umma", active: true, sort_order: 11 },
  { id: "cat-other", slug: "other", name_en: "Other", name_sw: "Nyinginezo", description_en: "Other opportunities", description_sw: "Fursa nyinginezo", active: true, sort_order: 99 },
];

const nowIso = new Date().toISOString();
const dayAgoIso = new Date(Date.now() - 86400000).toISOString();
const twoDaysAgoIso = new Date(Date.now() - 2 * 86400000).toISOString();

const seededCompanies: Row[] = [
  {
    id: "comp-1",
    owner_id: "user-employer-1",
    name: "Kilimanjaro Digital Labs",
    slug: "kilimanjaro-digital-labs",
    description: "Software engineering & mobile payments studio in Dar es Salaam building fintech and logistics infrastructure across East Africa.",
    industry: "Technology",
    company_size: "11-50",
    website: "https://example.com",
    location: "Dar es Salaam",
    region: "Dar es Salaam",
    verification_status: "verified",
    created_at: twoDaysAgoIso,
  },
  {
    id: "comp-2",
    owner_id: "user-employer-1",
    name: "Serengeti AgriTech Co.",
    slug: "serengeti-agritech",
    description: "Connecting smallholder farmers in Arusha and Northern Tanzania with precision agronomy and regional buyers.",
    industry: "Agriculture",
    company_size: "51-200",
    website: "https://example.com",
    location: "Arusha",
    region: "Arusha",
    verification_status: "verified",
    created_at: twoDaysAgoIso,
  },
  {
    id: "comp-3",
    owner_id: "user-employer-1",
    name: "Pwani Logistics Group",
    slug: "pwani-logistics-group",
    description: "Port forwarding, warehousing, and cross-border freight operations serving Dar es Salaam and East African corridors.",
    industry: "Logistics",
    company_size: "51-200",
    website: "https://example.com",
    location: "Dar es Salaam",
    region: "Dar es Salaam",
    verification_status: "verified",
    created_at: twoDaysAgoIso,
  },
];

const seededJobs: Row[] = [
  {
    id: "job-1",
    company_id: "comp-1",
    category_id: "cat-tech",
    posted_by: "user-employer-1",
    title: "Full-Stack TypeScript Engineer",
    slug: "full-stack-typescript-engineer-dar",
    description: "Join our Dar es Salaam engineering team to build reliable payment and merchant tools using React, TypeScript, and PostgreSQL.",
    requirements: "3+ years with TypeScript, React, and relational databases. Strong communication in English and Swahili.",
    responsibilities: "Design, build, and maintain customer-facing web applications and backend APIs.",
    location: "Dar es Salaam",
    region: "Dar es Salaam",
    employment_type: "full_time",
    experience_level: "mid",
    salary_min: 2800000,
    salary_max: 4200000,
    currency: "TZS",
    is_remote: false,
    application_deadline: null,
    status: "published",
    published_at: nowIso,
    applications_count: 0,
    created_at: nowIso,
  },
  {
    id: "job-2",
    company_id: "comp-2",
    category_id: "cat-agri",
    posted_by: "user-employer-1",
    title: "Agronomy Field Coordinator",
    slug: "agronomy-field-coordinator-arusha",
    description: "Coordinate farmer training programs and digital yield tracking across Arusha and Manyara.",
    requirements: "Degree in Agronomy or Agricultural Economics and 2+ years field experience.",
    responsibilities: "Lead training workshops, support cooperative onboarding, and report harvest metrics.",
    location: "Arusha",
    region: "Arusha",
    employment_type: "full_time",
    experience_level: "mid",
    salary_min: 1500000,
    salary_max: 2300000,
    currency: "TZS",
    is_remote: false,
    application_deadline: null,
    status: "published",
    published_at: dayAgoIso,
    applications_count: 0,
    created_at: dayAgoIso,
  },
  {
    id: "job-3",
    company_id: "comp-3",
    category_id: "cat-log",
    posted_by: "user-employer-1",
    title: "Supply Chain & Customs Analyst",
    slug: "supply-chain-customs-analyst-dar",
    description: "Manage clearing documentation, fleet scheduling, and shipment visibility for East African freight routes.",
    requirements: "Experience in East African customs procedures, Excel/SQL reporting, and vendor coordination.",
    responsibilities: "Audit import/export manifests, optimize transit lead times, and liaise with port authorities.",
    location: "Dar es Salaam",
    region: "Dar es Salaam",
    employment_type: "full_time",
    experience_level: "junior",
    salary_min: 1400000,
    salary_max: 2100000,
    currency: "TZS",
    is_remote: false,
    application_deadline: null,
    status: "published",
    published_at: twoDaysAgoIso,
    applications_count: 0,
    created_at: twoDaysAgoIso,
  },
];

const seededJobSkills: Row[] = [
  { id: "sk-1", job_id: "job-1", skill: "TypeScript" },
  { id: "sk-2", job_id: "job-1", skill: "React" },
  { id: "sk-3", job_id: "job-1", skill: "PostgreSQL" },
  { id: "sk-4", job_id: "job-2", skill: "Agronomy" },
  { id: "sk-5", job_id: "job-2", skill: "Swahili" },
  { id: "sk-6", job_id: "job-3", skill: "Logistics" },
  { id: "sk-7", job_id: "job-3", skill: "Supply Chain" },
];

const seededJobSources: Row[] = [
  { id: "remoteok", name: "Remote OK", website: "https://remoteok.com", terms_url: "https://remoteok.com/api", enabled: true, last_status: "success", active_jobs: 2, created_at: twoDaysAgoIso },
  { id: "jobicy", name: "Jobicy", website: "https://jobicy.com", terms_url: "https://jobicy.com/jobs-rss-feed", enabled: true, last_status: "success", active_jobs: 1, created_at: twoDaysAgoIso },
];

const seededExternalJobs: Row[] = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    source_id: "remoteok",
    external_id: "rok-1001",
    dedupe_key: "senior-frontend-developer-global",
    title: "Senior Frontend Developer (Remote)",
    company: "Savanna Cloud",
    logo_url: null,
    description: "Build accessible web interfaces with React and TypeScript. Async-first distributed engineering team welcoming applicants across Africa and Europe.",
    location: "Worldwide / EMEA",
    workplace: "remote",
    eligibility: "worldwide",
    employment_type: "full_time",
    experience: "senior",
    salary_min: 65000,
    salary_max: 90000,
    currency: "USD",
    pay_unit: "yearly",
    tags: ["React", "TypeScript", "Remote"],
    source_url: "https://remoteok.com",
    apply_url: "https://remoteok.com",
    published_at: nowIso,
    imported_at: nowIso,
    last_checked_at: nowIso,
    is_expired: false,
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    source_id: "jobicy",
    external_id: "jby-2001",
    dedupe_key: "data-analyst-africa-remote",
    title: "Data & Impact Analyst",
    company: "Ubuntu Health Alliance",
    logo_url: null,
    description: "Support public health analytics across East and Southern Africa. Remote role with flexible hours.",
    location: "Africa",
    workplace: "remote",
    eligibility: "africa",
    employment_type: "contract",
    experience: "mid",
    salary_min: 3000,
    salary_max: 4500,
    currency: "USD",
    pay_unit: "monthly",
    tags: ["Analytics", "SQL", "Healthcare"],
    source_url: "https://jobicy.com",
    apply_url: "https://jobicy.com",
    published_at: dayAgoIso,
    imported_at: dayAgoIso,
    last_checked_at: nowIso,
    is_expired: false,
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    source_id: "remoteok",
    external_id: "rok-1002",
    dedupe_key: "technical-support-specialist",
    title: "Technical Support Specialist",
    company: "Borderless Pay",
    logo_url: null,
    description: "Help international merchants resolve API and payout questions. Open to applicants in Tanzania and East Africa.",
    location: "Tanzania / East Africa",
    workplace: "remote",
    eligibility: "tanzania",
    employment_type: "full_time",
    experience: "entry",
    salary_min: 1800,
    salary_max: 2500,
    currency: "USD",
    pay_unit: "monthly",
    tags: ["Support", "Fintech", "API"],
    source_url: "https://remoteok.com",
    apply_url: "https://remoteok.com",
    published_at: twoDaysAgoIso,
    imported_at: twoDaysAgoIso,
    last_checked_at: nowIso,
    is_expired: false,
  },
];

const dbState = {
  users: [
    { id: "user-employer-1", email: "employer@kazilink.tz", password: "password123", full_name: "Amina Hassan", role: "employer" },
  ] as Array<{ id: string; email: string; password: string; full_name: string; role: string }>,
  profiles: [
    { id: "user-employer-1", full_name: "Amina Hassan", preferred_language: "en", phone: "", bio: "", location: "Dar es Salaam", headline: "Hiring Manager" },
  ] as Row[],
  user_roles: [
    { id: "role-1", user_id: "user-employer-1", role: "employer", created_at: twoDaysAgoIso },
  ] as Row[],
  job_categories: [...seededCategories],
  companies: [...seededCompanies],
  jobs: [...seededJobs],
  job_skills: [...seededJobSkills],
  applications: [] as Row[],
  user_job_actions: [] as Row[],
  app_settings: [
    { key: "premium_features_enabled", value: false, updated_at: twoDaysAgoIso },
    { key: "subscriptions_enabled", value: false, updated_at: twoDaysAgoIso },
    { key: "payments_enabled", value: false, updated_at: twoDaysAgoIso },
    { key: "ai_matching_enabled", value: false, updated_at: twoDaysAgoIso },
  ] as Row[],
  audit_logs: [] as Row[],
  job_sources: [...seededJobSources],
  external_jobs: [...seededExternalJobs],
  job_sync_logs: [] as Row[],
};

type AuthListener = (event: string, session: unknown) => void;
const authListeners = new Set<AuthListener>();
let memorySession: { access_token: string; user: { id: string; email: string; user_metadata: Row } } | null = null;

function loadStoredSession() {
  if (typeof window === "undefined") return memorySession;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as typeof memorySession;
  } catch {
    return memorySession;
  }
}

function saveStoredSession(session: typeof memorySession) {
  memorySession = session;
  if (typeof window !== "undefined") {
    try {
      if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }
  for (const listener of authListeners) {
    listener(session ? "SIGNED_IN" : "SIGNED_OUT", session);
  }
}

function makeUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getTable(name: string): Row[] {
  const table = (dbState as Record<string, unknown>)[name];
  return Array.isArray(table) ? (table as Row[]) : [];
}

function buildUnifiedListings() {
  const internal = dbState.jobs
    .filter((j) => j.status === "published")
    .map((j) => {
      const comp = dbState.companies.find((c) => c.id === j.company_id);
      const cat = dbState.job_categories.find((c) => c.id === j.category_id);
      const skills = dbState.job_skills.filter((s) => s.job_id === j.id).map((s) => String(s.skill));
      return {
        listing_id: `i:${j.id}`,
        kind: "internal",
        slug: String(j.slug),
        title: String(j.title),
        company: comp ? String(comp.name) : null,
        logo_url: null,
        location: (j.location as string | null) ?? null,
        region: (j.region as string | null) ?? null,
        workplace: j.is_remote ? "remote" : "onsite",
        eligibility: j.is_remote ? "unspecified" : "tanzania",
        employment_type: (j.employment_type as string | null) ?? null,
        experience: (j.experience_level as string | null) ?? null,
        salary_min: j.salary_min != null ? Number(j.salary_min) : null,
        salary_max: j.salary_max != null ? Number(j.salary_max) : null,
        currency: (j.currency as string | null) ?? "TZS",
        pay_unit: null,
        tags: skills,
        published_at: (j.published_at as string | null) ?? null,
        discovered_at: String(j.created_at ?? nowIso),
        deadline: (j.application_deadline as string | null) ?? null,
        source_name: "KaziLink",
        apply_url: null,
        category_slug: cat ? String(cat.slug) : null,
        total_count: 0,
      };
    });

  const external = dbState.external_jobs
    .filter((e) => !e.is_expired)
    .map((e) => {
      const src = dbState.job_sources.find((s) => s.id === e.source_id);
      return {
        listing_id: `e:${e.id}`,
        kind: "external",
        slug: String(e.id),
        title: String(e.title),
        company: (e.company as string | null) ?? null,
        logo_url: (e.logo_url as string | null) ?? null,
        location: (e.location as string | null) ?? null,
        region: null,
        workplace: String(e.workplace ?? "remote"),
        eligibility: String(e.eligibility ?? "unspecified"),
        employment_type: (e.employment_type as string | null) ?? null,
        experience: (e.experience as string | null) ?? null,
        salary_min: e.salary_min != null ? Number(e.salary_min) : null,
        salary_max: e.salary_max != null ? Number(e.salary_max) : null,
        currency: (e.currency as string | null) ?? null,
        pay_unit: (e.pay_unit as string | null) ?? null,
        tags: Array.isArray(e.tags) ? (e.tags as string[]) : [],
        published_at: (e.published_at as string | null) ?? null,
        discovered_at: String(e.imported_at ?? nowIso),
        deadline: null,
        source_name: src ? String(src.name) : String(e.source_id),
        apply_url: String(e.apply_url ?? ""),
        category_slug: null,
        total_count: 0,
      };
    });

  return [...internal, ...external];
}

function hydrateRow(tableName: string, row: Row, selectCols: string): Row {
  const out = { ...row };
  if (tableName === "jobs") {
    if (selectCols.includes("companies(")) {
      const comp = dbState.companies.find((c) => c.id === row.company_id) ?? null;
      out.companies = comp;
    }
    if (selectCols.includes("job_categories(")) {
      const cat = dbState.job_categories.find((c) => c.id === row.category_id) ?? null;
      out.job_categories = cat;
    }
    if (selectCols.includes("job_skills(")) {
      out.job_skills = dbState.job_skills.filter((s) => s.job_id === row.id);
    }
  }
  if (tableName === "applications" && selectCols.includes("jobs(")) {
    const job = dbState.jobs.find((j) => j.id === row.job_id);
    if (job) {
      const comp = dbState.companies.find((c) => c.id === job.company_id) ?? null;
      out.jobs = { ...job, companies: comp };
    } else {
      out.jobs = null;
    }
  }
  return out;
}

function createQueryBuilder(tableName: string) {
  let op: "select" | "insert" | "update" | "upsert" | "delete" = "select";
  let selectCols = "*";
  let payload: Row | Row[] | null = null;
  let headOnly = false;
  let countMode: string | undefined;
  const filters: Array<(row: Row) => boolean> = [];
  let orderBy: { col: string; ascending: boolean } | null = null;
  let singleMode: "none" | "single" | "maybeSingle" = "none";

  const execute = async (): Promise<{ data: unknown; error: { message: string } | null; count?: number }> => {
    const table = getTable(tableName);

    if (op === "insert" && payload) {
      const rows: Row[] = (Array.isArray(payload) ? payload : [payload]).map((r) => ({
        id: r.id ?? makeUuid(),
        created_at: r.created_at ?? new Date().toISOString(),
        updated_at: r.updated_at ?? new Date().toISOString(),
        ...(tableName === "companies" ? { verification_status: r.verification_status ?? "pending" } : {}),
        ...(tableName === "applications" ? { status: r.status ?? "submitted", applied_at: new Date().toISOString() } : {}),
        ...(tableName === "jobs" ? { applications_count: r.applications_count ?? 0, currency: r.currency ?? "TZS" } : {}),
        ...r,
      }));
      table.push(...rows);
      if (tableName === "applications") {
        for (const r of rows) {
          const job = dbState.jobs.find((j) => j.id === r.job_id);
          if (job) job.applications_count = Number(job.applications_count ?? 0) + 1;
        }
      }
      if (singleMode === "single" || singleMode === "maybeSingle") {
        return { data: rows[0] ?? null, error: null };
      }
      return { data: rows, error: null };
    }

    if (op === "upsert" && payload) {
      const rows = Array.isArray(payload) ? payload : [payload];
      for (const r of rows) {
        const idx = table.findIndex(
          (existing) =>
            (r.id && existing.id === r.id) ||
            (r.source_id && r.external_id && existing.source_id === r.source_id && existing.external_id === r.external_id),
        );
        if (idx >= 0) table[idx] = { ...table[idx], ...r };
        else table.push({ id: makeUuid(), ...r });
      }
      return { data: rows, error: null };
    }

    if (op === "update" && payload) {
      const patch = payload as Row;
      const updated: Row[] = [];
      for (const row of table) {
        if (filters.every((fn) => fn(row))) {
          Object.assign(row, patch, { updated_at: new Date().toISOString() });
          updated.push(row);
        }
      }
      return { data: updated, error: null };
    }

    if (op === "delete") {
      for (let i = table.length - 1; i >= 0; i--) {
        if (filters.every((fn) => fn(table[i]))) table.splice(i, 1);
      }
      return { data: null, error: null };
    }

    let rows = table.filter((row) => filters.every((fn) => fn(row))).map((r) => hydrateRow(tableName, r, selectCols));
    if (orderBy) {
      const { col, ascending } = orderBy;
      rows = [...rows].sort((a, b) => {
        const av = a[col];
        const bv = b[col];
        if (av === bv) return 0;
        if (av == null) return 1;
        if (bv == null) return -1;
        return (av < bv ? -1 : 1) * (ascending ? 1 : -1);
      });
    }

    if (headOnly) {
      return { data: null, error: null, count: countMode ? rows.length : undefined };
    }
    if (singleMode === "single") {
      return rows[0] ? { data: rows[0], error: null } : { data: null, error: { message: "Row not found" } };
    }
    if (singleMode === "maybeSingle") {
      return { data: rows[0] ?? null, error: null };
    }
    return { data: rows, error: null, count: countMode ? rows.length : undefined };
  };

  const builder = {
    select(cols = "*", opts?: { count?: string; head?: boolean }) {
      if (op === "select") op = "select";
      selectCols = cols;
      countMode = opts?.count;
      headOnly = !!opts?.head;
      return builder;
    },
    insert(rows: Row | Row[]) {
      op = "insert";
      payload = rows;
      return builder;
    },
    update(patch: Row) {
      op = "update";
      payload = patch;
      return builder;
    },
    upsert(rows: Row | Row[]) {
      op = "upsert";
      payload = rows;
      return builder;
    },
    delete() {
      op = "delete";
      return builder;
    },
    eq(col: string, val: unknown) {
      filters.push((r) => r[col] === val);
      return builder;
    },
    neq(col: string, val: unknown) {
      filters.push((r) => r[col] !== val);
      return builder;
    },
    in(col: string, vals: unknown[]) {
      filters.push((r) => vals.includes(r[col]));
      return builder;
    },
    or() {
      return builder;
    },
    order(col: string, opts?: { ascending?: boolean }) {
      orderBy = { col, ascending: opts?.ascending ?? true };
      return builder;
    },
    single() {
      singleMode = "single";
      return builder;
    },
    maybeSingle() {
      singleMode = "maybeSingle";
      return builder;
    },
    then<TResult1 = unknown, TResult2 = never>(
      onfulfilled?: ((value: { data: unknown; error: { message: string } | null; count?: number }) => TResult1 | PromiseLike<TResult1>) | null,
      onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
    ) {
      return execute().then(onfulfilled, onrejected);
    },
  };

  return builder;
}

export function createMockSupabaseClient(): SupabaseClient<Database> {
  const client = {
    auth: {
      async getSession() {
        return { data: { session: loadStoredSession() }, error: null };
      },
      async getUser() {
        const s = loadStoredSession();
        return { data: { user: s?.user ?? null }, error: null };
      },
      onAuthStateChange(cb: AuthListener) {
        authListeners.add(cb);
        return { data: { subscription: { unsubscribe: () => authListeners.delete(cb) } } };
      },
      async signUp({ email, password, options }: { email: string; password: string; options?: { data?: Row } }) {
        const existing = dbState.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (existing) {
          return { data: { user: null, session: null }, error: { message: "Account already exists for this email" } };
        }
        const id = makeUuid();
        const full_name = String(options?.data?.full_name ?? email.split("@")[0]);
        const role = String(options?.data?.role ?? "job_seeker");
        dbState.users.push({ id, email, password, full_name, role });
        dbState.profiles.push({ id, full_name, preferred_language: "en", phone: "", bio: "", location: "", headline: "" });
        dbState.user_roles.push({ id: makeUuid(), user_id: id, role, created_at: new Date().toISOString() });
        const user = { id, email, user_metadata: { full_name, role } };
        const session = { access_token: `mock.${id}.token`, user };
        saveStoredSession(session);
        return { data: { user, session }, error: null };
      },
      async signInWithPassword({ email, password }: { email: string; password: string }) {
        let found = dbState.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!found) {
          // Allow seamless local sign-in in preview mode
          const id = makeUuid();
          found = { id, email, password, full_name: email.split("@")[0], role: "job_seeker" };
          dbState.users.push(found);
          dbState.profiles.push({ id, full_name: found.full_name, preferred_language: "en", phone: "", bio: "", location: "", headline: "" });
          dbState.user_roles.push({ id: makeUuid(), user_id: id, role: "job_seeker", created_at: new Date().toISOString() });
        } else if (found.password !== password) {
          return { data: { user: null, session: null }, error: { message: "Invalid email or password" } };
        }
        const user = { id: found.id, email: found.email, user_metadata: { full_name: found.full_name, role: found.role } };
        const session = { access_token: `mock.${found.id}.token`, user };
        saveStoredSession(session);
        return { data: { user, session }, error: null };
      },
      async signOut() {
        saveStoredSession(null);
        return { error: null };
      },
      async setSession(tokens: { access_token?: string }) {
        return { data: { session: loadStoredSession(), user: loadStoredSession()?.user ?? null }, error: tokens ? null : null };
      },
      async getClaims(token: string) {
        const parts = token.split(".");
        const sub = parts[1] ?? "user-employer-1";
        return { data: { claims: { sub } }, error: null };
      },
    },
    from(table: string) {
      return createQueryBuilder(table);
    },
    async rpc(fn: string, args: Row = {}) {
      if (fn === "discover_jobs") {
        const f = (args._filters as Row) ?? {};
        const session = loadStoredSession();
        const uid = session?.user?.id;
        let items = buildUnifiedListings();

        const q = typeof f.q === "string" ? f.q.trim().toLowerCase() : "";
        if (q) {
          items = items.filter((j) =>
            j.title.toLowerCase().includes(q) ||
            (j.company ?? "").toLowerCase().includes(q) ||
            (j.location ?? "").toLowerCase().includes(q) ||
            j.tags.some((tag) => tag.toLowerCase().includes(q)),
          );
        }
        if (f.category) items = items.filter((j) => j.category_slug === f.category);
        if (f.kind) items = items.filter((j) => j.kind === f.kind);
        if (f.type) items = items.filter((j) => j.employment_type === f.type);
        if (f.experience) items = items.filter((j) => j.experience === f.experience);
        if (typeof f.region === "string" && f.region.trim()) {
          const r = f.region.trim().toLowerCase();
          items = items.filter((j) => (j.region ?? "").toLowerCase().includes(r) || (j.location ?? "").toLowerCase().includes(r));
        }
        if (f.workplace) items = items.filter((j) => j.workplace === f.workplace);
        if (f.remote === true) items = items.filter((j) => j.workplace === "remote");
        if (f.eligibility) items = items.filter((j) => j.eligibility === f.eligibility);
        if (f.currency) items = items.filter((j) => j.currency === f.currency);
        if (f.pay === "not_listed") {
          items = items.filter((j) => j.salary_min == null && j.salary_max == null);
        } else if (f.pay) {
          items = items.filter((j) => j.pay_unit === f.pay);
        }
        if (f.min != null && f.min !== "") {
          const minVal = Number(f.min);
          items = items.filter((j) => (j.salary_max ?? j.salary_min ?? 0) >= minVal);
        }
        if (f.max != null && f.max !== "") {
          const maxVal = Number(f.max);
          items = items.filter((j) => (j.salary_min ?? j.salary_max ?? Infinity) <= maxVal);
        }
        if (f.days != null && f.days !== "") {
          const cutoff = Date.now() - Number(f.days) * 86400000;
          items = items.filter((j) => Date.parse(j.published_at ?? j.discovered_at) >= cutoff);
        }
        if (uid) {
          const hidden = new Set(dbState.user_job_actions.filter((a) => a.user_id === uid && a.action === "hide").map((a) => a.listing_id));
          const saved = new Set(dbState.user_job_actions.filter((a) => a.user_id === uid && a.action === "save").map((a) => a.listing_id));
          if (f.view === "hidden") items = items.filter((j) => hidden.has(j.listing_id));
          else items = items.filter((j) => !hidden.has(j.listing_id));
          if (f.view === "saved") items = items.filter((j) => saved.has(j.listing_id));
        }

        if (f.sort === "salary") {
          items.sort((a, b) => (b.salary_max ?? b.salary_min ?? -1) - (a.salary_max ?? a.salary_min ?? -1));
        } else {
          items.sort((a, b) => Date.parse(b.published_at ?? b.discovered_at) - Date.parse(a.published_at ?? a.discovered_at));
        }

        const total = items.length;
        const limit = Math.min(Math.max(Number(f.limit ?? 20), 1), 50);
        const page = Math.max(Number(f.page ?? 1), 1);
        const paged = items.slice((page - 1) * limit, page * limit);
        return { data: { jobs: paged, total }, error: null };
      }

      if (fn === "get_external_listing") {
        const job = dbState.external_jobs.find((e) => e.id === args._id);
        if (!job) return { data: [], error: null };
        const src = dbState.job_sources.find((s) => s.id === job.source_id);
        return {
          data: [{
            ...job,
            source_name: src ? src.name : job.source_id,
            source_website: src ? src.website : "",
          }],
          error: null,
        };
      }

      if (fn === "is_admin") {
        const uid = args._user_id;
        const admin = dbState.user_roles.some((r) => r.user_id === uid && (r.role === "admin" || r.role === "super_admin"));
        return { data: admin, error: null };
      }

      return { data: null, error: null };
    },
    storage: {
      from() {
        return {
          async upload(path: string) {
            return { data: { path }, error: null };
          },
          async createSignedUrl(path: string) {
            return { data: { signedUrl: `#resume-${encodeURIComponent(path)}` }, error: null };
          },
        };
      },
    },
  };

  return client as unknown as SupabaseClient<Database>;
}
