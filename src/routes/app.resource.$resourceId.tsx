import { createFileRoute, Link } from "@tanstack/react-router";
import { useContext, useEffect, useState } from "react";
import { ArrowLeft, Check, Lock, Printer, RotateCcw } from "lucide-react";
import { TechniqueCard } from "@/components/member/TechniqueCard";
import { getResource } from "@/lib/resources";
import { AccessContext } from "@/lib/access-context";

export const Route = createFileRoute("/app/resource/$resourceId")({
  head: () => ({ meta: [
    { title: "Coaching Resource — Kids Kickboxing" },
    { name: "description", content: "Prepare your Kids Kickboxing classes with practical coaching tools." },
    { property: "og:title", content: "Coaching Resource — Kids Kickboxing" },
    { property: "og:description", content: "Prepare your Kids Kickboxing classes with practical coaching tools." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ResourceDetailPage });

function useStoredState<T>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved != null) setValue(JSON.parse(saved));
    } catch {
      /* keep initial */
    }
  }, [key]);
  const save = (v: T) => {
    setValue(v);
    localStorage.setItem(key, JSON.stringify(v));
  };
  return [value, save];
}

function ChecklistView({ id, items }: { id: string; items: string[] }) {
  const [checked, setChecked] = useStoredState<boolean[]>(`kmt_res_${id}`, []);
  const isChecked = (i: number) => Boolean(checked[i]);
  const toggle = (i: number) => {
    const next = Array.from({ length: items.length }, (_, j) => (j === i ? !isChecked(j) : isChecked(j)));
    setChecked(next);
  };
  const done = items.filter((_, i) => isChecked(i)).length;
  return (
    <div>
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm font-semibold text-muted-foreground">{done} of {items.length} done</p>
        <button onClick={() => setChecked([])} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
        <div className="h-full bg-primary transition-all" style={{ width: `${(done / items.length) * 100}%` }} />
      </div>
      <ul className="mt-6 space-y-2">
        {items.map((item, i) => (
          <li key={i}>
            <button
              onClick={() => toggle(i)}
              className={`flex w-full items-start gap-3 rounded-lg border p-4 text-left transition ${
                isChecked(i) ? "border-primary/50 bg-primary/5" : "border-border bg-card hover:border-primary"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                  isChecked(i) ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground"
                }`}
              >
                {isChecked(i) && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className={isChecked(i) ? "text-muted-foreground line-through" : ""}>{item}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlannerView({ id, fields }: { id: string; fields: { key: string; label: string; placeholder: string }[] }) {
  const [values, setValues] = useStoredState<Record<string, string>>(`kmt_res_${id}`, {});
  return (
    <div className="mt-6 space-y-4">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Check className="h-4 w-4 text-primary" /> Saved automatically on this device as you type.
      </p>
      {fields.map((f) => (
        <div key={f.key}>
          <label className="eyebrow text-muted-foreground" htmlFor={`${id}-${f.key}`}>{f.label}</label>
          <textarea
            id={`${id}-${f.key}`}
            rows={f.key === "notes" || f.key === "review" || f.key === "actions" ? 3 : 1}
            value={values[f.key] ?? ""}
            onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
            placeholder={f.placeholder}
            className="mt-1.5 w-full resize-y rounded-lg border border-border bg-card px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>
      ))}
    </div>
  );
}

function ResourceDetailPage() {
  const { resourceId } = Route.useParams();
  const access = useContext(AccessContext);
  const resource = getResource(resourceId);

  if (!resource) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted-foreground">Resource not found.</p>
        <Link to="/app/resources" className="mt-3 inline-block text-primary underline">Back to resources</Link>
      </div>
    );
  }

  if (resource.tier === "premium" && !access?.premium) {
    return (
      <div className="mx-auto max-w-lg py-12 text-center sm:py-20">
        <Lock className="mx-auto h-10 w-10 text-gold" />
        <h1 className="mt-4 text-2xl">{resource.name} is a Premium resource</h1>
        <p className="mt-2 text-muted-foreground">
          Upgrade to the Premium library to unlock this resource plus every premium activity, plan and tool.
        </p>
        <div className="mt-6 grid gap-3 sm:flex sm:justify-center">
          <a href="https://pay.hotmart.com/I108064159Q?off=wljvxlh2&checkoutMode=10" target="_blank" rel="noreferrer" className="btn-cta w-full !px-4 text-sm sm:w-auto">Upgrade to Premium</a>
          <Link to="/app/resources" className="inline-flex min-h-11 items-center justify-center rounded-lg border px-4 text-sm font-semibold">Back to resources</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/app/resources" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All resources
      </Link>
      <h1 className="mt-4 text-2xl leading-tight min-[380px]:text-3xl">{resource.name}</h1>
      <p className="mt-2 text-muted-foreground">{resource.description}</p>
      {resource.type === "card" ? (
        <div className="mt-6 space-y-4">
          <button onClick={() => window.print()} className="flex items-center gap-2 text-sm font-semibold text-primary print:hidden"><Printer className="h-4 w-4" /> Print card</button>
          <TechniqueCard card={resource} />
        </div>
      ) : resource.type === "checklist" ? (
        <ChecklistView id={resource.id} items={resource.items} />
      ) : (
        <PlannerView id={resource.id} fields={resource.fields} />
      )}
    </div>
  );
}
