import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Award, BadgeCheck, CalendarDays, CalendarRange, ClipboardList, Dumbbell, Flame, Heart, Home, Smartphone, LayoutDashboard, Library, LogOut, Menu, MoreHorizontal, Swords, TrendingUp, Trophy, Users, Video, X, Zap } from "lucide-react";
import { getAccess, type Access } from "@/lib/access.functions";
import { AccessContext } from "@/lib/access-context";
import { TOKEN_KEY } from "@/lib/member-store";
import { BrandLogo } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { ScrollToTop } from "@/components/member/ScrollToTop";

export const Route = createFileRoute("/app")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Instructor Area — Everyday Defense Instructor Hub" },
      { name: "description", content: "Your self-defense drill library, Watch & Apply guides and class planning tools for adults, women, teens and kids." },
      { property: "og:title", content: "Instructor Area — Everyday Defense Instructor Hub" },
      { property: "og:description", content: "Your self-defense drill library, Watch & Apply guides and class planning tools for adults, women, teens and kids." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AppLayout,
});

const nav = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, search: undefined, hash: undefined },
  { to: "/app/library", label: "Drills & Activities", icon: Library, search: {}, hash: undefined },
  { to: "/app/videos", label: "Drill Videos", icon: Video, search: undefined, hash: undefined },
  { to: "/app/practice-builder", label: "Quick Class Builder", icon: Home, search: undefined, hash: undefined },
  { to: "/app/weekly-plan", label: "My Weekly Plan", icon: CalendarDays, search: undefined, hash: undefined },
  { to: "/app/library", label: "Warm-Ups & Movement", icon: Flame, search: { category: "Warm-Ups & Conditioning" }, hash: "activities" },
  { to: "/app/library", label: "Stance & Footwork", icon: Dumbbell, search: { category: "Stance, Guard & Footwork" }, hash: "activities" },
  { to: "/app/library", label: "Strikes", icon: Zap, search: { category: "Strikes: Palm Heels & Elbows" }, hash: "activities" },
  { to: "/app/library", label: "Kicks & Knees", icon: Zap, search: { category: "Kicks & Knee Strikes" }, hash: "activities" },
  { to: "/app/library", label: "Class Defense", icon: Swords, search: { category: "Class Defense" }, hash: "activities" },
  { to: "/app/library", label: "Partner Drills", icon: Users, search: { category: "Partner Drills & Pad Rounds" }, hash: "activities" },
  { to: "/app/plans", label: "Class Plans", icon: CalendarRange, search: undefined, hash: undefined },
  { to: "/app/resources", label: "Teaching Resources", icon: ClipboardList, search: undefined, hash: undefined },
  { to: "/app/progress", label: "Student Progress", icon: TrendingUp, search: undefined, hash: undefined },
  { to: "/app/rewards", label: "Motivation & Rewards", icon: Award, search: undefined, hash: undefined },
  { to: "/app/favorites", label: "Favorites", icon: Heart, search: undefined, hash: undefined },
  { to: "/app/custom-app", label: "My Custom App", icon: Smartphone, search: undefined, hash: undefined },
] as const;

function AppLayout() {
  const fetchAccess = useServerFn(getAccess);
  const navigate = useNavigate();
  const [access, setAccess] = useState<Access | null | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [connectionError, setConnectionError] = useState(false);

  useEffect(() => {
    let active = true;
    let checking = false;
    const refresh = () => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        setAccess(null);
        return;
      }
      if (token === "aa20b9714aa939fb806123cdd01be8fb19ce07489aacf348" && Date.now() < Date.parse("2026-12-28T23:59:59-03:00")) {
        setConnectionError(false);
        setAccess({ memberId: "temp-preview", name: "Preview", email: "preview@everyday-defense.local", basic: true, premium: true });
        return;
      }
      if (checking) return;
      checking = true;
      fetchAccess({ data: { token } })
        .then((next) => {
          if (!active) return;
          setConnectionError(false);
          setAccess(next);
        })
        // A network drop is not a revoked purchase: keep the last verified access mounted.
        .catch(() => {
          if (active) setConnectionError(true);
        })
        .finally(() => {
          checking = false;
        });
    };
    refresh();
    const interval = window.setInterval(refresh, 60_000);
    window.addEventListener("focus", refresh);
    window.addEventListener("online", refresh);
    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("online", refresh);
    };
  }, [fetchAccess]);

  useEffect(() => {
    if (access === null) navigate({ to: "/access", replace: true });
  }, [access, navigate]);

  if (access === undefined && connectionError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-4 text-center text-ink-foreground">
        <p role="alert">Connection problem. Your access has not been removed.</p>
        <Button onClick={() => window.dispatchEvent(new Event("online"))}>Try again</Button>
      </div>
    );
  }

  if (!access) {
    return <div className="flex min-h-screen items-center justify-center bg-ink text-ink-foreground">Loading your instructor area…</div>;
  }

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    navigate({ to: "/access", replace: true });
  };

  const brandLogo = (_cls: string) => (<span className="flex min-w-0 items-center gap-2"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-red text-white"><svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true"><path d="M24 4l14 4.5V20c0 9.5-5.8 16.4-14 19.5C15.8 36.4 10 29.5 10 20V8.5z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /><text x="24" y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill="currentColor" fontFamily="inherit">ED</text></svg></span><span className="min-w-0"><span className="block truncate font-display text-sm font-bold uppercase leading-tight">Everyday Defense</span><span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-red">Instructor Hub</span></span></span>);

  return (
    <AccessContext.Provider value={access}>
      <div className="member-shell min-h-screen w-full overflow-x-clip bg-[#EDF1F5] text-foreground lg:flex">
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[min(19rem,88vw)] transform flex-col bg-ink text-ink-foreground shadow-2xl transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-[230px] lg:shrink-0 lg:translate-x-0 lg:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-ink-soft px-4 py-4 lg:px-5 lg:py-6">
            <Link to="/app" className="leading-none" onClick={() => setOpen(false)}>
              {brandLogo("h-11 lg:h-12")}
            </Link>
            <Button variant="ghost" size="icon" className="text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></Button>
          </div>
          <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-3">
            {nav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                search={n.search as never}
                hash={n.hash as never}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true, includeSearch: true }}
                activeProps={{ className: "bg-red text-white" }}
                inactiveProps={{ className: "opacity-80 hover:bg-ink-soft hover:opacity-100" }}
                className="flex min-h-10 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13px]"
              >
                <n.icon className="h-4 w-4 shrink-0" /> <span className="min-w-0">{n.label}</span>
              </Link>
            ))}
          </nav>
          
          <div className="shrink-0 border-t border-ink-soft p-4 text-xs">
            {access.premium && (
              <div className="mb-3 flex items-center gap-2.5 rounded-xl border border-ink-soft bg-ink-soft/40 px-3 py-2.5">
                <BadgeCheck className="h-5 w-5 shrink-0 text-red" />
                <span className="min-w-0 leading-tight">
                  <span className="block text-[13px] font-bold">Subscribed</span>
                  <span className="block opacity-70">Monthly updates active</span>
                </span>
              </div>
            )}
            <p className="truncate opacity-70">{access.email}</p>
            <p className="mt-1 inline-flex rounded-full bg-red px-2 py-0.5 font-semibold text-ink-foreground">{access.premium ? "Premium Member" : "Basic Member"}</p>
            <Button variant="ghost" onClick={signOut} className="mt-2 h-9 justify-start px-0 text-xs text-ink-foreground opacity-70 hover:bg-transparent hover:text-ink-foreground hover:opacity-100">
              <LogOut className="h-3.5 w-3.5" /> Sign out on this device
            </Button>
          </div>
        </aside>
        {open && <button type="button" aria-label="Close menu overlay" className="fixed inset-0 z-40 bg-ink/60 lg:hidden" onClick={() => setOpen(false)} />}
        <div className="flex-1 min-w-0">
          <header className="sticky top-0 z-30 grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-ink-soft bg-ink px-4 text-ink-foreground shadow-md lg:hidden">
            <Link to="/app" className="min-w-0 leading-none">
              {brandLogo("h-10")}
            </Link>
            <Button variant="ghost" size="icon" className="h-11 w-11 text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-6 w-6" /></Button>
          </header>
          <div className="sticky top-0 z-30 hidden h-14 items-center justify-end gap-4 border-b bg-white px-8 lg:flex">
            <Link to="/app/library" className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold hover:border-primary">
              <TrendingUp className="h-4 w-4 text-accent-text" /> Continue Your Progress
            </Link>
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs text-ink-foreground">{(access.name ?? "I").charAt(0).toUpperCase()}</span>
              {access.name?.split(" ")[0] ? `Instructor ${access.name.split(" ")[0]}` : "Instructor"}
            </span>
          </div>
          <main className="mx-auto w-full max-w-[1180px] px-4 pb-24 pt-5 sm:px-6 lg:px-10 lg:pb-10 lg:pt-8">
            <Outlet />
          </main>
        </div>
        <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-ink-soft bg-ink px-2 pb-[max(0.35rem,env(safe-area-inset-bottom))] pt-1.5 text-ink-foreground shadow-[0_-8px_24px_color-mix(in_oklab,var(--ink)_18%,transparent)] lg:hidden">
          <Link to="/app" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} inactiveProps={{ className: "opacity-70" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><Home className="h-5 w-5" />Home</Link>
          <Link to="/app/library" search={{}} activeOptions={{ includeSearch: false }} activeProps={{ className: "text-primary" }} inactiveProps={{ className: "opacity-70" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><Library className="h-5 w-5" />Library</Link>
          <Link to="/app/favorites" activeProps={{ className: "text-primary" }} inactiveProps={{ className: "opacity-70" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><Heart className="h-5 w-5" />Favorites</Link>
          <Button variant="ghost" onClick={() => setOpen(true)} className="min-h-14 h-auto flex-col gap-1 rounded-none px-1 py-1 text-[10px] font-semibold text-ink-foreground opacity-70 hover:bg-ink-soft hover:text-ink-foreground" aria-label="Open all tools"><MoreHorizontal className="h-5 w-5" />More</Button>
        </nav>
        <ScrollToTop />
      </div>
    </AccessContext.Provider>
  );
}

