import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, ClipboardList, Lock, Users, type LucideIcon } from "lucide-react";
import { useAccess } from "@/lib/access-context";
import { seo } from "@/lib/seo";
import { PageHeader, PremiumNotice } from "@/components/member/Bits";

export const Route = createFileRoute("/app/resources")({
  head: () => ({ meta: seo("Coaching Resources — PRACTICAL SELF-DEFENSE", "Personal Safety Planner, Family Safety Workbook and the 30-Day Awareness Challenge.") }),
  component: ResourcesPage,
});

export const bonusCards: { id: string; name: string; icon: LucideIcon; text: string; includes: string[] }[] = [
  { id: "personal-safety-planner", name: "Personal Safety Planner", icon: ClipboardList, text: "An interactive, printable planner for your own safety routines.", includes: ["Personal safety assessment", "Emergency contact worksheet", "Daily safety habits", "Important locations", "Personal safety planning", "Weekly review template"] },
  { id: "family-safety-workbook", name: "Family Safety Workbook", icon: Users, text: "Worksheets and checklists to complete together as a family.", includes: ["Trusted adult worksheet", "Child safety checklist", "Family communication plan", "Emergency contacts", "Family meeting-point planning", "Home safety checklist", "Parent-child discussion activities"] },
  { id: "awareness-challenge-30", name: "30-Day Awareness Challenge", icon: CalendarCheck, text: "One short practical activity a day for thirty days.", includes: ["30 distinct daily activities", "A learning objective for each day", "Simple instructions", "Completion checkbox", "Reflection question"] },
];

function ResourcesPage() {
  const access = useAccess();
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Premium Bonuses" title="Coaching Resources">Planning worksheets, printable checklists and a daily challenge to turn lessons into habits.</PageHeader>
      {!access.premium && <PremiumNotice title="The three bonuses are part of the Premium plan" text="Premium unlocks the planner, the family workbook and the 30-day challenge." />}
      <div className="grid gap-4 md:grid-cols-3">
        {bonusCards.map((b) => {
          const body = (
            <>
              <span className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent text-accent-text"><b.icon className="h-5 w-5" /></span>
                {!access.premium && <span className="flex items-center gap-1 rounded-full bg-ink px-2 py-1 text-[11px] font-semibold text-gold"><Lock className="h-3 w-3" /> Premium</span>}
              </span>
              <h2 className="mt-4 text-lg leading-snug">{b.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">{b.includes.map((i) => <li key={i}>{i}</li>)}</ul>
              {access.premium && <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-semibold text-accent-text">Open resource <ArrowRight className="h-4 w-4" /></span>}
            </>
          );
          return access.premium
            ? <Link key={b.id} to="/app/resource/$resourceId" params={{ resourceId: b.id }} className="panel flex flex-col p-6 transition hover:border-primary">{body}</Link>
            : <div key={b.id} className="panel flex flex-col p-6 opacity-90">{body}</div>;
        })}
      </div>
    </div>
  );
}
