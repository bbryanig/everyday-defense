import { createFileRoute } from "@tanstack/react-router";
import { useContext, useEffect, useState } from "react";
import { Award, Calendar, Check, ChevronDown, Eye, Flame, Handshake, Heart, Lock, Plus, Shield, Sparkles, Star, Swords, Target, Trash2, TrendingUp, Users, Zap } from "lucide-react";
import { progressLevels, type Student, type SkillMap } from "@/lib/progress";
import { badges } from "@/lib/rewards";
import { AccessContext } from "@/lib/access-context";

export const Route = createFileRoute("/app/progress")({
  head: () => ({ meta: [
    { title: "Student Progress — Kids Kickboxing" },
    { name: "description", content: "Track student skills and milestones in Kids Kickboxing." },
    { property: "og:title", content: "Student Progress — Kids Kickboxing" },
    { property: "og:description", content: "Track student skills and milestones in Kids Kickboxing." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ProgressPage });

const STUDENTS_KEY = "kmt_students";
const SKILLS_KEY = "kmt_student_skills";
const BADGES_KEY = "kmt_student_badges";

const iconMap: Record<string, typeof Star> = {
  star: Star, calendar: Calendar, target: Target, zap: Zap, shield: Shield,
  users: Users, swords: Swords, flame: Flame, heart: Heart, handshake: Handshake,
  sparkles: Sparkles, eye: Eye,
};

function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "") as T;
  } catch {
    return fallback;
  }
}

function ProgressPage() {
  const access = useContext(AccessContext);
  const [students, setStudents] = useState<Student[]>([]);
  const [skills, setSkills] = useState<SkillMap>({});
  const [awarded, setAwarded] = useState<Record<string, string[]>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    setStudents(load(STUDENTS_KEY, []));
    setSkills(load(SKILLS_KEY, {}));
    setAwarded(load(BADGES_KEY, {}));
  }, []);

  const saveStudents = (next: Student[]) => {
    setStudents(next);
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(next));
  };
  const saveSkills = (next: SkillMap) => {
    setSkills(next);
    localStorage.setItem(SKILLS_KEY, JSON.stringify(next));
  };
  const saveAwarded = (next: Record<string, string[]>) => {
    setAwarded(next);
    localStorage.setItem(BADGES_KEY, JSON.stringify(next));
  };

  if (!access?.progress) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <Lock className="mx-auto h-10 w-10 text-gold" />
        <h1 className="mt-4 text-2xl">Student Progress is an add-on</h1>
        <p className="mt-2 text-muted-foreground">
          Track every student's skills across 5 levels — from first stance to team leader — with checklists you
          tick off as they grow. This tool is part of the Student Progress add-on.
        </p>
      </div>
    );
  }

  const addStudent = () => {
    const n = name.trim();
    if (!n) return;
    const s: Student = { id: crypto.randomUUID(), name: n, ageGroup: age.trim(), level: progressLevels[0]!.id };
    saveStudents([...students, s]);
    setName("");
    setAge("");
    setOpenId(s.id);
  };

  const removeStudent = (id: string) => {
    saveStudents(students.filter((s) => s.id !== id));
    const next = { ...skills };
    delete next[id];
    saveSkills(next);
    const nb = { ...awarded };
    delete nb[id];
    saveAwarded(nb);
  };

  const setLevel = (id: string, level: string) =>
    saveStudents(students.map((s) => (s.id === id ? { ...s, level } : s)));

  const toggleSkill = (studentId: string, levelId: string, idx: number) => {
    const key = `${levelId}:${idx}`;
    const cur = skills[studentId] ?? {};
    saveSkills({ ...skills, [studentId]: { ...cur, [key]: !cur[key] } });
  };

  const toggleBadge = (studentId: string, badgeId: string) => {
    const cur = awarded[studentId] ?? [];
    saveAwarded({ ...awarded, [studentId]: cur.includes(badgeId) ? cur.filter((b) => b !== badgeId) : [...cur, badgeId] });
  };

  return (
    <div>
      <h1 className="text-2xl min-[380px]:text-3xl">Student Progress</h1>
      <p className="mt-1 text-muted-foreground">
        Add your students, set their level, and tick off skills as they master them. Saved on this device.
      </p>

      <div className="mt-6 grid gap-2 rounded-xl border border-border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addStudent()}
          placeholder="Student name"
          className="min-w-0 rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm outline-none focus:border-primary"
        />
        <input
          value={age}
          onChange={(e) => setAge(e.target.value.slice(0, 10))}
          onKeyDown={(e) => e.key === "Enter" && addStudent()}
          placeholder="Age (e.g. 7)"
          inputMode="text"
          className="w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm outline-none focus:border-primary sm:w-36"
        />
        <button onClick={addStudent} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground sm:w-auto">
          <Plus className="h-4 w-4" /> Add student
        </button>
      </div>

      {students.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">
          No students yet — add your first one above and start tracking their journey.
        </p>
      ) : (
        <div className="mt-6 space-y-3">
          {students.map((s) => {
            const level = (progressLevels.find((l) => l.id === s.level) ?? progressLevels[0])!;
            const map = skills[s.id] ?? {};
            const done = level.skills.filter((_, i) => map[`${level.id}:${i}`]).length;
            const pct = Math.round((done / level.skills.length) * 100);
            const open = openId === s.id;
            return (
              <div key={s.id} className="rounded-xl border border-border bg-card">
                <button
                  onClick={() => setOpenId(open ? null : s.id)}
                  className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4 text-left"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{s.name}</span>
                      {s.ageGroup && <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-muted-foreground">Age {s.ageGroup}</span>}
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-accent-text">{level.name}</span>
                      {access?.rewards && (awarded[s.id]?.length ?? 0) > 0 && (
                        <span className="flex items-center gap-1 rounded-full bg-gold/10 px-2 py-0.5 text-xs font-semibold text-gold">
                          <Award className="h-3 w-3" /> {awarded[s.id]!.length}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                      <div className="h-1.5 min-w-0 overflow-hidden rounded-full bg-muted">
                        <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="shrink-0 text-[11px] text-muted-foreground min-[380px]:text-xs">{done}/{level.skills.length} · {pct}%</span>
                    </div>
                  </div>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                {open && (
                  <div className="border-t border-border p-4">
                    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 sm:flex sm:flex-wrap sm:gap-3">
                      <label className="text-sm text-muted-foreground">Level:</label>
                      <select
                        value={s.level}
                        onChange={(e) => setLevel(s.id, e.target.value)}
                        className="min-w-0 rounded-lg border border-border bg-secondary px-3 py-2 text-sm outline-none focus:border-primary"
                      >
                        {progressLevels.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
                      </select>
                      <button
                        onClick={() => removeStudent(s.id)}
                        className="col-span-2 flex min-h-10 items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive sm:col-auto sm:ml-auto"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{level.description}</p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {level.skills.map((skill, i) => {
                        const checked = Boolean(map[`${level.id}:${i}`]);
                        return (
                          <li key={i}>
                            <button
                              onClick={() => toggleSkill(s.id, level.id, i)}
                              className={`flex w-full items-start gap-2.5 rounded-lg border p-3 text-left text-sm transition ${
                                checked ? "border-primary/50 bg-primary/5" : "border-border hover:border-primary"
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border ${
                                  checked ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground"
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                              </span>
                              <span className={checked ? "text-muted-foreground line-through" : ""}>{skill}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    {pct === 100 && (
                      <p className="mt-4 flex items-center gap-2 rounded-lg bg-gold/10 p-3 text-sm font-semibold text-gold">
                        <TrendingUp className="h-4 w-4" /> {s.name} has completed {level.name} — ready to move up!
                      </p>
                    )}
                    <div className="mt-6 border-t border-border pt-4">
                      <h3 className="flex items-center gap-2 font-semibold"><Award className="h-4 w-4 text-accent-text" /> Awarded Badges</h3>
                      {access?.rewards ? (
                        <>
                          <p className="mt-1 text-xs text-muted-foreground">Tap a badge to award it to {s.name}. Tap again to remove.</p>
                          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                            {badges.map((b) => {
                              const Icon = iconMap[b.icon] ?? Star;
                              const has = (awarded[s.id] ?? []).includes(b.id);
                              return (
                                <button
                                  key={b.id}
                                  onClick={() => toggleBadge(s.id, b.id)}
                                  title={b.howToEarn}
                                  className={`flex min-h-12 items-center gap-2 rounded-lg border p-2.5 text-left text-xs font-semibold transition ${
                                    has ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary"
                                  }`}
                                >
                                  <Icon className="h-4 w-4 shrink-0" />
                                  <span className="leading-tight">{b.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </>
                      ) : (
                        <p className="mt-2 flex items-center gap-2 rounded-lg bg-secondary p-3 text-sm text-muted-foreground">
                          <Lock className="h-4 w-4 shrink-0 text-gold" /> Awarding badges to students is part of the Motivation & Rewards add-on.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10">
        <h2 className="text-xl">The 5 Levels</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {progressLevels.map((l) => (
            <div key={l.id} className="rounded-xl border border-border bg-card p-4">
              <p className="eyebrow text-accent-text">{l.color}</p>
              <h3 className="mt-1 font-semibold">{l.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{l.description}</p>
              <p className="mt-2 text-xs text-muted-foreground">{l.skills.length} skills to master</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
