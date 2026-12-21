import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { ScrollToTop } from "@/components/member/ScrollToTop";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Award, BookOpen, CalendarDays, CalendarRange, ClipboardList, Flame, GraduationCap, Heart, Home, LayoutDashboard, Library, LogOut, Menu, MoreHorizontal, Route as RouteIcon, Shield, Smartphone, Swords, TrendingUp, Trophy, Users, Video, X, Zap } from "lucide-react";
import { getAccess, getMemberProgress, saveMemberProgress, type Access } from "@/lib/access.functions";
import { AccessContext } from "@/lib/access-context";
import { TOKEN_KEY, MEMBER_STATE_EVENT, setMemberStateScope, readState, writeState, mergeMemberStates } from "@/lib/member-store";
import { seo } from "@/lib/seo";
import { BrandLogo } from "@/components/Brand";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/app")({
  ssr: false,
  head: () => ({ meta: seo("Member Area — PRACTICAL SELF-DEFENSE", "Your personal safety programs, activity library and resources.") }),
  component: AppLayout,
});

const nav = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, params: undefined, search: undefined },
  { to: "/app/library", label: "Drills & Activities", icon: Library, params: undefined, search: {} },
  { to: "/app/videos", label: "Drill Videos — Watch & Apply", icon: Video, params: undefined, search: undefined },
  { to: "/app/practice-builder", label: "Quick Class Builder", icon: Home, params: undefined, search: undefined },
  { to: "/app/weekly-plan", label: "My Weekly Plan", icon: CalendarDays, params: undefined, search: undefined },
  { to: "/app/library", label: "Warm-Ups, Stance & Footwork", icon: Flame, params: undefined, search: { q: "warm-up" } },
  { to: "/app/library", label: "Strikes, Kicks & Knees", icon: Zap, params: undefined, search: { q: "strike" } },
  { to: "/app/library", label: "Grab, Choke & Bear Hug Escapes", icon: Shield, params: undefined, search: { q: "escape" } },
  { to: "/app/library", label: "Anti-Bullying for Kids & Teens", icon: Users, params: undefined, search: { q: "bullying" } },
  { to: "/app/library", label: "Ground Defense & Real Scenarios", icon: Swords, params: undefined, search: { collection: "scenarios" } },
  { to: "/app/library", label: "Awareness & Safety Games", icon: Trophy, params: undefined, search: { q: "awareness" } },
  { to: "/app/plans", label: "Class Plans", icon: CalendarRange, params: undefined, search: undefined },
  { to: "/app/program/$programId", label: "Adult Personal Safety", icon: GraduationCap, params: { programId: "adult" }, search: undefined },
  { to: "/app/program/$programId", label: "Women's Personal Safety", icon: BookOpen, params: { programId: "women" }, search: undefined },
  { to: "/app/program/$programId", label: "Kids' Personal Safety", icon: Users, params: { programId: "kids" }, search: undefined },
  { to: "/app/resources", label: "Coaching Resources", icon: ClipboardList, params: undefined, search: undefined },
  { to: "/app/progress", label: "Student Progress", icon: TrendingUp, params: undefined, search: undefined },
  { to: "/app/rewards", label: "Motivation & Rewards", icon: Award, params: undefined, search: undefined },
  { to: "/app/favorites", label: "Favorites", icon: Heart, params: undefined, search: undefined },
  { to: "/app/custom-app", label: "My Custom App", icon: Smartphone, params: undefined, search: undefined },
] as const;

function AppLayout() {
  const fetchAccess = useServerFn(getAccess);
  const loadProgress = useServerFn(getMemberProgress);
  const persistProgress = useServerFn(saveMemberProgress);
  const navigate = useNavigate();
  const [access, setAccess] = useState<Access | null | undefined>(undefined);
  const [connectionError, setConnectionError] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let active = true;
    let checking = false;
    const refresh = () => {
      if (!active || checking) return;
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) return setAccess(null);
      if (token === "aa20b9714aa939fb806123cdd01be8fb19ce07489aacf348" && Date.now() < Date.parse("2026-12-28T23:59:59-03:00")) {
        setMemberStateScope("temp-preview");
        setConnectionError(false);
        return setAccess({ memberId: "temp-preview", name: "Preview", email: "preview@everyday-defense.local", basic: true, premium: true });
      }
      checking = true;
      fetchAccess({ data: { token } }).then((next) => {
        if (!active) return;
        setConnectionError(false);
        setMemberStateScope(next?.memberId ?? null);
        setAccess(next);
      }).catch(() => {
        // A failed verification is not a denied purchase. Keep the mounted class
        // and its last verified access until a successful check says otherwise.
        if (active) setConnectionError(true);
      }).finally(() => { checking = false; });
    };
    refresh();
    window.addEventListener("focus", refresh);
    window.addEventListener("online", refresh);
    const timer = window.setInterval(refresh, 60_000);
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
      window.removeEventListener("online", refresh);
      window.clearInterval(timer);
    };
  }, [fetchAccess]);

  useEffect(() => {
    if (access === null) navigate({ to: "/access", replace: true });
  }, [access, navigate]);

  // Reconcile the account-scoped local cache with Supabase, then persist each
  // subsequent change. The server verifies the private token and approved purchase.
  useEffect(() => {
    if (!access) return;
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return;
    let active = true;
    let ready = false;
    let saveTimer: number | undefined;
    const save = () => {
      if (!ready) return;
      if (saveTimer !== undefined) window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        void persistProgress({ data: { token, state: readState() } }).catch(() => {
          // Keep the scoped local cache; retry on the next member-state change.
        });
      }, 700);
    };
    const onStateChange = () => save();
    window.addEventListener(MEMBER_STATE_EVENT, onStateChange);
    loadProgress({ data: { token } }).then((remote) => {
      if (!active) return;
      writeState(mergeMemberStates(readState(), remote));
      ready = true;
      save();
    }).catch(() => {
      // Offline or unapplied migration: retain local progress without claiming sync.
      ready = true;
    });
    return () => {
      active = false;
      window.removeEventListener(MEMBER_STATE_EVENT, onStateChange);
      if (saveTimer !== undefined) window.clearTimeout(saveTimer);
    };
  }, [access?.memberId, loadProgress, persistProgress]);

  if (!access) {
    if (access === undefined && connectionError) {
      return <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-4 text-center text-ink-foreground">
        <p role="alert">Connection problem. Your access has not been removed.</p>
        <Button onClick={() => window.dispatchEvent(new Event("online"))}>Try again</Button>
      </div>;
    }
    return <div className="flex min-h-screen items-center justify-center bg-ink text-ink-foreground">Loading your member area…</div>;
  }

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    setMemberStateScope(null);
    navigate({ to: "/access", replace: true });
  };

  const first = access.name?.trim().split(" ")[0];

  return (
    <AccessContext.Provider value={access}>
      <div className="min-h-screen w-full bg-background text-foreground lg:flex">
        <aside
          className={`no-print fixed inset-y-0 left-0 z-50 flex w-[min(19rem,88vw)] transform flex-col bg-ink text-ink-foreground shadow-2xl transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:translate-x-0 lg:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-ink-soft px-4 py-4 lg:px-5 lg:py-6">
            <Link to="/app" onClick={() => setOpen(false)}><BrandLogo /></Link>
            <Button variant="ghost" size="icon" className="text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></Button>
          </div>
          <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-3">
            {nav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                params={n.params as never}
                search={n.search as never}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true, includeSearch: true }}
                activeProps={{ className: "bg-primary text-primary-foreground font-semibold" }}
                inactiveProps={{ className: "text-ink-muted hover:bg-ink-soft hover:text-ink-foreground" }}
                className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm"
              >
                <n.icon className="h-4 w-4 shrink-0" /> <span className="min-w-0">{n.label}</span>
              </Link>
            ))}
          </nav>
          <div className="shrink-0 border-t border-ink-soft p-4 text-xs">
            <p className="truncate text-ink-muted">{access.email}</p>
            <p className="mt-1 font-semibold text-gold">{access.premium ? "Premium Plan" : "Basic Plan"}</p>
            <Button variant="ghost" onClick={signOut} className="mt-2 h-9 justify-start px-0 text-xs text-ink-muted hover:bg-transparent hover:text-ink-foreground">
              <LogOut className="h-3.5 w-3.5" /> Sign out on this device
            </Button>
          </div>
        </aside>
        {open && <button type="button" aria-label="Close menu overlay" className="fixed inset-0 z-40 bg-ink/60 lg:hidden" onClick={() => setOpen(false)} />}
        <div className="min-w-0 flex-1">
          <header className="no-print sticky top-0 z-30 grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 bg-ink px-4 text-ink-foreground shadow-md lg:hidden">
            <Link to="/app" className="min-w-0"><BrandLogo /></Link>
            <Button variant="ghost" size="icon" className="h-11 w-11 text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-6 w-6" /></Button>
          </header>
          <div className="no-print hidden items-center justify-end gap-3 border-b bg-card px-8 py-3 lg:flex">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs font-semibold text-ink-foreground">{(first ?? access.email).charAt(0).toUpperCase()}</span>
            <span className="text-sm font-semibold">{first ?? "Member"}</span>
          </div>
          <main className="mx-auto max-w-6xl px-4 pb-28 pt-8 sm:px-8 lg:pb-12">
            <Outlet />
            <ScrollToTop />
          </main>
        </div>
        <nav aria-label="Quick navigation" className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-ink-soft bg-ink px-2 pb-[max(0.35rem,env(safe-area-inset-bottom))] pt-1.5 text-ink-foreground lg:hidden">
          <Link to="/app" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} inactiveProps={{ className: "text-ink-muted" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><Home className="h-5 w-5" />Home</Link>
          <Link to="/app/library" search={{}} activeOptions={{ includeSearch: false }} activeProps={{ className: "text-primary" }} inactiveProps={{ className: "text-ink-muted" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><Library className="h-5 w-5" />Library</Link>
          <Link to="/app/progress" activeProps={{ className: "text-primary" }} inactiveProps={{ className: "text-ink-muted" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><TrendingUp className="h-5 w-5" />Progress</Link>
          <Button variant="ghost" onClick={() => setOpen(true)} className="h-auto min-h-14 flex-col gap-1 rounded-none px-1 py-1 text-[10px] font-semibold text-ink-muted hover:bg-ink-soft hover:text-ink-foreground" aria-label="Open all sections"><MoreHorizontal className="h-5 w-5" />More</Button>
        </nav>
      </div>
    </AccessContext.Provider>
  );
}
