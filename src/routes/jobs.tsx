import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, ChevronLeft, ChevronRight, FileText, X } from "lucide-react";
import { toast } from "sonner";
import { AppNav } from "@/components/AppNav";
import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { discoverySchema, discoveryOptions, type DiscoveryFilters, type Listing } from "@/lib/discovery";
import { buildCvProfile, rankJobs, type MatchResult } from "@/lib/cv-match";
import { extractCvText } from "@/lib/cv-extract";
import { useAuth } from "@/lib/auth-context";
import { useT } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";

/** When a CV is loaded we rank this many of the newest jobs that match the filters. */
const CV_POOL = 100;
const PAGE_SIZE = 20;

export const Route = createFileRoute("/jobs")({
  validateSearch: discoverySchema,
  head: () => ({ meta: [
    { title: "Browse jobs — KaziLink Tanzania" },
    { name: "description", content: "Search Tanzania employer jobs and international remote opportunities with source, eligibility, salary, and experience filters." },
    { property: "og:title", content: "Browse jobs — KaziLink Tanzania" },
    { property: "og:description", content: "Discover real local and remote opportunities on KaziLink Tanzania." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: JobsPage,
});
function JobsPage() {
  const filters = Route.useSearch();
  const nav = Route.useNavigate();
  const { user } = useAuth();
  const { t, lang } = useT();
  const sw = lang === "sw";
  const [q, setQ] = useState(filters.q ?? "");

  // CV matching. The CV text only lives in this browser tab; it is never saved or uploaded.
  const [cvText, setCvText] = useState("");
  const [cvName, setCvName] = useState("");
  const [cvPaste, setCvPaste] = useState("");
  const [cvBusy, setCvBusy] = useState(false);
  const cvProfile = useMemo(() => (cvText ? buildCvProfile(cvText) : null), [cvText]);

  const jobs = useQuery(discoveryOptions(
    cvProfile ? { ...filters, page: 1, sort: "newest" } : filters,
    user?.id,
    cvProfile ? CV_POOL : PAGE_SIZE,
  ));
  const cats = useQuery({ queryKey: ["categories"], queryFn: async () => {
    const { data, error } = await supabase.from("job_categories").select("slug, name_en, name_sw").eq("active", true).order("sort_order");
    if (error) throw error; return data;
  } });
  const change = (key: keyof DiscoveryFilters, value: string | number | undefined) => {
    void nav({ search: (p: DiscoveryFilters) => ({ ...p, [key]: value, page: 1 }) });
  };
  const filter = (key: keyof DiscoveryFilters, label: string, options: [string, string][]) => (
    <div className="min-w-0 space-y-1.5" key={key}>
      <Label>{label}</Label><Select value={String(filters[key] ?? "all")} onValueChange={v => change(key, v === "all" ? undefined : key === "days" ? Number(v) : v)}>
        <SelectTrigger aria-label={label} className="w-full"><SelectValue /></SelectTrigger>
        <SelectContent><SelectItem value="all">{sw ? "Zote" : "All"}</SelectItem>{options.map(([v, name]) => <SelectItem key={v} value={v}>{name}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );

  const applyCvText = (text: string, name: string) => {
    if (!buildCvProfile(text)) {
      toast.error(sw ? "Maandishi hayatoshi. Hakikisha CV ina ujuzi na uzoefu wako." : "Not enough text to match. Make sure the CV lists your skills and experience.");
      return;
    }
    setCvText(text); setCvName(name); setCvPaste("");
    change("page", undefined);
  };
  const loadCvFile = async (file: File) => {
    setCvBusy(true);
    try { applyCvText(await extractCvText(file), file.name); }
    catch { toast.error(sw ? "Imeshindikana kusoma faili. Tumia PDF, DOCX au TXT, au bandika maandishi." : "Could not read that file. Use a PDF, DOCX or TXT, or paste the text instead."); }
    finally { setCvBusy(false); }
  };
  const clearCv = () => { setCvText(""); setCvName(""); setCvPaste(""); change("page", undefined); };

  const page = filters.page ?? 1;
  const ranked = useMemo(() => (cvProfile && jobs.data ? rankJobs(jobs.data.jobs, cvProfile) : null), [cvProfile, jobs.data]);
  const total = ranked ? ranked.length : jobs.data?.total ?? 0;
  const visible: { job: Listing; match?: MatchResult }[] = ranked
    ? ranked.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    : (jobs.data?.jobs ?? []).map(job => ({ job }));
  const periodSelected = !!filters.currency && !!filters.pay && filters.pay !== "not_listed";
  return <div className="min-h-screen bg-background"><AppNav /><main className="mx-auto max-w-7xl px-4 py-10">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm text-primary">KaziLink Tanzania</p><h1 className="mt-1 text-3xl font-semibold">{t.jobs.title}</h1></div>
      {user && <div className="flex gap-1">{([['all', sw ? 'Zote' : 'All jobs'], ['saved', sw ? 'Zilizohifadhiwa' : 'Saved'], ['hidden', sw ? 'Zilizofichwa' : 'Hidden']] as const).map(([v,label]) => <Button key={v} size="sm" variant={(filters.view ?? 'all') === v ? 'secondary' : 'ghost'} onClick={() => change('view', v)}>{label}</Button>)}</div>}
    </div>
    <form className="mt-6 flex gap-2" onSubmit={e => { e.preventDefault(); change('q', q || undefined); }}>
      <Input aria-label={t.jobs.search} value={q} onChange={e => setQ(e.target.value)} placeholder={t.jobs.search} className="min-w-0 flex-1" /><Button type="submit"><Search className="mr-2 h-4 w-4" />{sw ? "Tafuta" : "Search"}</Button>
    </form>

    <section className="mt-4 rounded-lg border bg-card p-4" aria-label={sw ? "Linganisha na CV" : "Match to my CV"}>
      {cvProfile ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2 text-sm"><FileText className="h-4 w-4 shrink-0 text-primary" /><span className="min-w-0 break-words"><strong>{sw ? "Kazi zimepangwa kulingana na CV yako" : "Jobs ranked by your CV"}</strong>{cvName ? ` — ${cvName}` : ""}</span></div>
          <Button variant="outline" size="sm" onClick={clearCv}><X className="mr-1 h-4 w-4" />{sw ? "Ondoa CV" : "Remove CV"}</Button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="text-sm font-medium">{sw ? "Linganisha kazi na CV yako" : "Match jobs to your CV"}</p><p className="text-xs text-muted-foreground">{sw ? "CV yako inasomwa kwenye kivinjari chako tu. Haipakiwi popote." : "Your CV is read in your browser only. It is never uploaded or saved."}</p></div>
            <div><Label htmlFor="cv-file" className="sr-only">{sw ? "Chagua CV" : "Choose CV"}</Label><Input id="cv-file" type="file" accept=".pdf,.docx,.txt" disabled={cvBusy} className="max-w-xs" onChange={e => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void loadCvFile(f); }} /></div>
          </div>
          <details className="text-sm"><summary className="cursor-pointer text-muted-foreground">{sw ? "Au bandika maandishi ya CV" : "Or paste your CV text"}</summary>
            <div className="mt-2 space-y-2"><Textarea aria-label={sw ? "Maandishi ya CV" : "CV text"} rows={6} value={cvPaste} onChange={e => setCvPaste(e.target.value)} /><Button size="sm" disabled={!cvPaste.trim()} onClick={() => applyCvText(cvPaste, "")}>{sw ? "Tumia maandishi haya" : "Use this text"}</Button></div>
          </details>
        </div>
      )}
    </section>

    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="grid grid-cols-2 gap-4 lg:grid-cols-1">
        {filter('category', t.jobs.filterCategory, (cats.data ?? []).map(c => [c.slug, sw ? c.name_sw : c.name_en]))}
        {filter('type', t.jobs.filterType, ['full_time','part_time','freelance','contract','internship','temporary'].map(v => [v,v.replaceAll('_',' ')]))}
        {filter('experience', sw ? 'Uzoefu' : 'Experience', ['entry','junior','mid','senior','lead','executive'].map(v => [v,v]))}
        <div className="space-y-1.5"><Label htmlFor="region">{t.jobs.location}</Label><Input id="region" placeholder="Dar es Salaam, Tanzania…" value={filters.region ?? ''} onChange={e => change('region',e.target.value || undefined)} /></div>
        {filter('workplace', sw ? 'Mahali pa kazi' : 'Workplace', [['remote','Remote'],['onsite','On-site'],['hybrid','Hybrid']])}
        {filter('eligibility', sw ? 'Ustahiki wa nchi' : 'Country eligibility', [['tanzania','Tanzania accepted'],['africa','Africa / region'],['worldwide','Worldwide'],['restricted','Country restricted'],['unspecified','Not specified']])}
        {filter('kind', sw ? 'Chanzo' : 'Source', [['internal','KaziLink employer'],['external','External opportunities']])}
        {filter('days', sw ? 'Imechapishwa' : 'Date posted', [['1','Last 24 hours'],['3','Last 3 days'],['7','Last 7 days'],['30','Last 30 days']])}
        {filter('currency', sw ? 'Sarafu' : 'Currency', [['TZS','TZS'],['USD','USD'],['EUR','EUR'],['GBP','GBP'],['CAD','CAD'],['AUD','AUD']])}
        {filter('pay', sw ? 'Kipindi cha malipo' : 'Payment period', [['hourly','Hourly'],['daily','Daily'],['monthly','Monthly'],['yearly','Yearly'],['per_task','Per task'],['not_listed','Pay not listed']])}
        <div className="space-y-1.5"><Label htmlFor="min-salary">{sw ? 'Malipo ya chini' : 'Minimum pay'}</Label><Input id="min-salary" type="number" min="0" value={filters.min ?? ''} onChange={e => change('min',e.target.value ? Number(e.target.value) : undefined)} /></div>
        <div className="space-y-1.5"><Label htmlFor="max-salary">{sw ? 'Malipo ya juu' : 'Maximum pay'}</Label><Input id="max-salary" type="number" min="0" value={filters.max ?? ''} onChange={e => change('max',e.target.value ? Number(e.target.value) : undefined)} /></div>
        <Button variant="outline" onClick={() => { setQ(''); void nav({ search: {} }); }}>{sw ? 'Ondoa vichujio' : 'Clear filters'}</Button>
      </aside>
      <section className="min-w-0">
        <div className="mb-4 flex items-center justify-between gap-4"><p aria-live="polite" className="text-sm text-muted-foreground">{jobs.isFetching ? t.empty.loading : `${total} ${sw ? 'fursa' : 'opportunities'}`}</p>
          <Select value={cvProfile ? 'cv' : (filters.sort ?? 'newest')} disabled={!!cvProfile} onValueChange={v => change('sort',v)}><SelectTrigger aria-label="Sort jobs" className="w-44"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="cv">{sw ? 'Inayolingana na CV' : 'Best CV match'}</SelectItem><SelectItem value="newest">{sw ? 'Mpya kwanza' : 'Newest first'}</SelectItem><SelectItem value="salary" disabled={!periodSelected}>{sw ? 'Malipo ya juu' : 'Highest pay'}</SelectItem></SelectContent></Select>
        </div>
        {ranked && jobs.data && jobs.data.total > jobs.data.jobs.length && <p className="mb-4 text-xs text-muted-foreground">{sw ? `Tumepanga kazi ${jobs.data.jobs.length} mpya zaidi kati ya ${jobs.data.total} zinazolingana na vichujio vyako. Ongeza vichujio ili kupunguza orodha.` : `Ranked the ${jobs.data.jobs.length} newest of ${jobs.data.total} jobs matching your filters. Add filters to narrow the list.`}</p>}
        {jobs.isError && <div className="border-l-2 border-destructive p-4 text-sm text-destructive">{t.empty.error}<Button variant="ghost" size="sm" onClick={() => jobs.refetch()}>Retry</Button></div>}
        {!jobs.isLoading && !jobs.isError && !total && <p className="border-y py-12 text-center text-sm text-muted-foreground">{t.jobs.empty}</p>}
        <div className="grid gap-4 xl:grid-cols-2">{visible.map(({ job, match }) => <ListingCard key={job.listing_id} job={job} match={match} />)}</div>
        {total > PAGE_SIZE && <nav aria-label="Job results pages" className="mt-6 flex items-center justify-center gap-4"><Button variant="outline" size="icon" aria-label="Previous page" disabled={page <= 1} onClick={() => void nav({ search: p => ({ ...p, page: page-1 }) })}><ChevronLeft className="h-4 w-4" /></Button><span className="text-sm">{page} / {Math.ceil(total/PAGE_SIZE)}</span><Button variant="outline" size="icon" aria-label="Next page" disabled={page*PAGE_SIZE >= total} onClick={() => void nav({ search: p => ({ ...p, page: page+1 }) })}><ChevronRight className="h-4 w-4" /></Button></nav>}
      </section>
    </div>
  </main></div>;
}
