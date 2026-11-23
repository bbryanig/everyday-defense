import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { ScrollToTop } from "@/components/member/ScrollToTop";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Award, CalendarRange, ClipboardList, Dumbbell, Flame, Heart, Home, Smartphone, LayoutDashboard, Library, LogOut, Menu, MoreHorizontal, Play, Swords, TrendingUp, Trophy, Users, X, Zap } from "lucide-react";
import { getAccess, getCustomApp, type Access } from "@/lib/access.functions";
import { BrandingContext, type Branding } from "@/lib/branding-context";
import { brandingTheme, brandLuminance } from "@/lib/branding-theme";
import { AccessContext, useAccess } from "@/lib/access-context";
import { TOKEN_KEY } from "@/lib/member-store";
import logoSrc from "@/assets/optimized/kb-logo-light.webp";
const logo = { url: logoSrc };
import { Button } from "@/components/ui/button";
import { ExpansionOfferProvider, useExpansionOffer } from "@/components/member/ExpansionOffer";

function ExpansionMenuButton({ onSelect }: { onSelect: () => void }) {
  const show = useExpansionOffer();
  const { monthlyUpdates } = useAccess();
  if (monthlyUpdates) return <Button asChild className="mb-3 h-auto min-h-12 w-full justify-start whitespace-normal px-3 py-3 text-left font-bold"><Link to="/app/videos" onClick={onSelect}><span>Monthly Updates Active ✅<span className="mt-0.5 block text-xs font-normal">New drills &amp; bonuses every month</span></span></Link></Button>;
  return <Button onClick={() => { onSelect(); show(); }} className="mb-3 h-auto min-h-12 w-full justify-start whitespace-normal px-3 py-3 text-left font-bold"><Zap className="h-5 w-5 shrink-0" /><span>Subscribe to the Expansion<span className="mt-0.5 block text-xs font-normal">150+ video drills · New updates every month</span></span></Button>;
}

export const Route = createFileRoute("/app")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Coach Area — The Training Method" },
      { name: "description", content: "Your Kids Kickboxing activity library, drills and class tools." },
      { property: "og:title", content: "Coach Area — The Training Method" },
      { property: "og:description", content: "Your Kids Kickboxing activity library, drills and class tools." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AppLayout,
});

const nav = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, search: undefined, hash: undefined },
  { to: "/app/library", label: "Drills & Activities", icon: Library, search: {}, hash: undefined },
  { to: "/app/videos", label: "Drill Videos", icon: Play, search: undefined, hash: undefined },
  { to: "/app/library", label: "Kickboxing Games", icon: Trophy, search: { category: "Games" }, hash: "activities" },
  { to: "/app/library", label: "Warm-Ups", icon: Flame, search: { category: "Warm-Ups" }, hash: "activities" },
  { to: "/app/library", label: "Movement & Coordination", icon: Zap, search: { category: "Coordination" }, hash: "activities" },
  { to: "/app/library", label: "Class Challenges", icon: Swords, search: { category: "Challenges" }, hash: "activities" },
  { to: "/app/library", label: "Pad & Partner Work", icon: Users, search: { category: "Pad Work" }, hash: "activities" },
  { to: "/app/library", label: "Conditioning", icon: Dumbbell, search: { category: "Conditioning" }, hash: "activities" },
  { to: "/app/plans", label: "Practice Plans", icon: CalendarRange, search: undefined, hash: undefined },
  { to: "/app/weekly-plan", label: "My Weekly Plan", icon: CalendarRange, search: undefined, hash: undefined },
  { to: "/app/resources", label: "Coaching Resources", icon: ClipboardList, search: undefined, hash: undefined },
  { to: "/app/progress", label: "Student Progress", icon: TrendingUp, search: undefined, hash: undefined },
  { to: "/app/rewards", label: "Motivation & Rewards", icon: Award, search: undefined, hash: undefined },
  { to: "/app/favorites", label: "Favorites", icon: Heart, search: undefined, hash: undefined },
  { to: "/app/custom-app", label: "My Custom App", icon: Smartphone, search: undefined, hash: undefined },
] as const;

function AppLayout() {
  const fetchAccess = useServerFn(getAccess);
  const navigate = useNavigate();
  const [access, setAccess] = useState<Access | null | undefined>(undefined);
  const [connectionError, setConnectionError] = useState(false);
  const [open, setOpen] = useState(false);
  const loadBrand = useServerFn(getCustomApp);
  const [branding, setBranding] = useState<Branding | null>(null);

  useEffect(() => {
    // Radix dialogs and menus render outside the layout; give them the same palette.
    const root = document.documentElement;
    const vars = brandingTheme(branding);
    const previous = Object.keys(vars).map((key) => [key, root.style.getPropertyValue(key), root.style.getPropertyPriority(key)]);
    Object.entries(vars).forEach(([key, value]) => root.style.setProperty(key, String(value)));
    return () => previous.forEach(([key = "", value = "", priority = ""]) => {
      if (value) root.style.setProperty(key, value, priority);
      else root.style.removeProperty(key);
    });
  }, [branding]);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token || !access?.customApp) return;
    loadBrand({ data: { token } }).then((r) => setBranding(r ?? null)).catch(() => {});
  }, [access, loadBrand]);

  useEffect(() => {
    let active = true;
    let checking = false;
    const refresh = () => {
      if (!active || checking) return;
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) return setAccess(null);
      checking = true;
      fetchAccess({ data: { token } }).then((next) => {
        if (!active) return;
        setConnectionError(false);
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

  if (!access) {
    if (access === undefined && connectionError) {
      return <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-4 text-center text-ink-foreground">
        <p role="alert">Connection problem. Your access has not been removed.</p>
        <Button onClick={() => window.dispatchEvent(new Event("online"))}>Try again</Button>
      </div>;
    }
    return <div className="flex min-h-screen items-center justify-center bg-ink text-ink-foreground">Loading your coach area…</div>;
  }

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    navigate({ to: "/access", replace: true });
  };

  const brandStyle = brandingTheme(branding);
  const brandLogo = (cls: string) => {
    // When the gym name renders white (dark secondary), outline it in black so it always stands out.
    const ink = branding?.secondary_color;
    const inkIsLight = !!ink && /^#[0-9a-f]{6}$/i.test(ink) && brandLuminance(ink) > 0.179;
    const nameStyle = inkIsLight ? undefined : { textShadow: "-1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000, 1.5px 1.5px 0 #000" };
    return branding?.gym_name ? (
      <span className="flex min-w-0 items-center gap-2">
        {branding.logo_url && <img src={branding.logo_url} alt={branding.gym_name} className={`${cls} w-auto max-w-20 object-contain`} />}
        <span className="truncate text-base font-bold uppercase tracking-wide" style={nameStyle}>{branding.gym_name}</span>
      </span>
    ) : (
      <img src={logo.url} alt="Kids Kickboxing Academy" width={600} height={226} className={`${cls} w-auto max-w-full object-contain object-left`} />
    );
  };

  return (
    <AccessContext.Provider value={access}>
     <BrandingContext.Provider value={{ branding, setBranding }}>
      <ExpansionOfferProvider email={access.email}>
      <div style={brandStyle} className="min-h-screen w-full bg-secondary text-foreground lg:flex">
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[min(19rem,88vw)] transform flex-col bg-ink text-ink-foreground shadow-2xl transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:translate-x-0 lg:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-ink-soft px-4 py-4 lg:px-5 lg:py-6">
            <Link to="/app" className="leading-none" onClick={() => setOpen(false)}>
              {brandLogo("h-11 lg:h-12")}
            </Link>
            <Button variant="ghost" size="icon" className="text-ink-foreground hover:bg-ink-soft hover:text-ink-foreground lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></Button>
          </div>
          <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-3">
            <ExpansionMenuButton onSelect={() => setOpen(false)} />
            {nav.filter((n) => n.to !== "/app/custom-app" || access.customApp).map((n) => (
              <Link
                key={n.label}
                to={n.to}
                search={n.search as never}
                hash={n.hash as never}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: true, includeSearch: true }}
                activeProps={{ className: "bg-primary text-primary-foreground" }}
                inactiveProps={{ className: "opacity-80 hover:bg-ink-soft hover:opacity-100" }}
                className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm"
              >
                <n.icon className="h-4 w-4 shrink-0" /> <span className="min-w-0">{n.label}</span>
              </Link>
            ))}
          </nav>
          <div className="shrink-0 border-t border-ink-soft p-4 text-xs">
            <p className="truncate opacity-70">{access.email}</p>
            <p className="mt-1 font-semibold text-gold">{access.premium ? "Premium Plan" : "Basic Plan"}</p>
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
          <div className="hidden items-center justify-end gap-4 border-b bg-card px-8 py-3 lg:flex">
            <Link to="/app/library" className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold hover:border-primary">
              <TrendingUp className="h-4 w-4 text-accent-text" /> Continue Your Progress
            </Link>
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs text-ink-foreground">{(access.name ?? "C").charAt(0).toUpperCase()}</span>
              {access.name?.split(" ")[0] ? `Coach ${access.name.split(" ")[0]}` : "Coach"}
            </span>
          </div>
          <main className="mx-auto max-w-6xl px-3 pb-24 pt-16 min-[380px]:px-4 sm:px-8 sm:pb-8 lg:pb-8">
            <Outlet />
            <ScrollToTop />
          </main>
        </div>
        <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-ink-soft bg-ink px-2 pb-[max(0.35rem,env(safe-area-inset-bottom))] pt-1.5 text-ink-foreground shadow-[0_-8px_24px_color-mix(in_oklab,var(--ink)_18%,transparent)] lg:hidden">
          <Link to="/app" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} inactiveProps={{ className: "opacity-70" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><Home className="h-5 w-5" />Home</Link>
          <Link to="/app/library" search={{}} activeOptions={{ includeSearch: false }} activeProps={{ className: "text-primary" }} inactiveProps={{ className: "opacity-70" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><Library className="h-5 w-5" />Library</Link>
          <Link to="/app/favorites" activeProps={{ className: "text-primary" }} inactiveProps={{ className: "opacity-70" }} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold"><Heart className="h-5 w-5" />Favorites</Link>
          <Button variant="ghost" onClick={() => setOpen(true)} className="min-h-14 h-auto flex-col gap-1 rounded-none px-1 py-1 text-[10px] font-semibold text-ink-foreground opacity-70 hover:bg-ink-soft hover:text-ink-foreground" aria-label="Open all tools"><MoreHorizontal className="h-5 w-5" />More</Button>
        </nav>
      </div>
      </ExpansionOfferProvider>
     </BrandingContext.Provider>
    </AccessContext.Provider>
  );
}

