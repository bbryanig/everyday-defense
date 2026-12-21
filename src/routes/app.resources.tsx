import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext } from "react";
import { ClipboardCheck, FileText, Lock } from "lucide-react";
import { resources } from "@/lib/resources";
import { AccessContext } from "@/lib/access-context";
import { appImages } from "@/lib/technique-image";

export const Route = createFileRoute("/app/resources")({ component: ResourcesPage });

function ResourcesPage() {
  const access = useContext(AccessContext);
  return (
    <div>
      <h1 className="text-2xl min-[380px]:text-3xl">Teaching Resources</h1>
      <p className="mt-1 text-muted-foreground">
        Professional checklists and class planning sheets for leading your self-defense class. Everything saves automatically on this device — nothing to download.
      </p>
      <img src={appImages.workbook} alt="Instructor and family reviewing technique cards and class planners" className="mt-5 aspect-[21/9] w-full rounded-2xl object-cover object-[center_30%]" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((r) => {
          const locked = r.tier === "premium" && !access?.premium;
          const Icon = r.type === "checklist" ? ClipboardCheck : FileText;
          return (
            <Link
              key={r.id}
              to="/app/resource/$resourceId"
              params={{ resourceId: r.id }}
                className="group relative flex flex-col rounded-xl border border-border bg-card p-4 transition hover:border-primary min-[380px]:p-5"
            >
              {locked && (
                  <span className="mb-2 flex w-fit items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold min-[380px]:absolute min-[380px]:right-4 min-[380px]:top-4 min-[380px]:mb-0">
                  <Lock className="h-3 w-3" /> Premium
                </span>
              )}
              <span className="grid h-11 w-11 place-items-center rounded-full bg-red/10"><Icon className="h-6 w-6 text-red" /></span>
              <h2 className="mt-3 text-lg leading-snug group-hover:text-primary">{r.name}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{r.description}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {r.type === "checklist" ? `${r.items.length}-point checklist` : "Fillable class sheet"}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
