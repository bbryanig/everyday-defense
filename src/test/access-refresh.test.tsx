import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Access } from "@/lib/access.functions";
import { TOKEN_KEY } from "@/lib/member-store";

const mocks = vi.hoisted(() => ({ fetchAccess: vi.fn(), loadProgress: vi.fn(), saveProgress: vi.fn(), navigate: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@/lib/access.functions", () => ({ getAccess: mocks.fetchAccess, getMemberProgress: mocks.loadProgress, saveMemberProgress: mocks.saveProgress }));
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
  useNavigate: () => mocks.navigate,
  Link: ({ children }: { children: ReactNode }) => <a>{children}</a>,
  Outlet: () => {
    const [round, setRound] = useState(1);
    return <button onClick={() => setRound(round + 1)}>Round {round}</button>;
  },
}));
vi.mock("@/components/member/ScrollToTop", () => ({ ScrollToTop: () => null }));
vi.mock("@/components/member/ExpansionOffer", () => ({
  ExpansionOfferProvider: ({ children }: { children: ReactNode }) => children,
  useExpansionOffer: () => vi.fn(),
}));
import { Route } from "@/routes/app";

const approved: Access = {
  memberId: "member-1", name: "Member", email: "member@example.com", basic: true, premium: false, monthly: false,
};
const Layout = Route.options.component as () => ReactNode;
const settle = async () => { await act(async () => {}); };

describe("member access verification", () => {
  beforeEach(() => {
    vi.useFakeTimers(); vi.clearAllMocks(); localStorage.clear();
    localStorage.setItem(TOKEN_KEY, "a".repeat(48));
    mocks.fetchAccess.mockReset(); mocks.fetchAccess.mockResolvedValue(approved);
    mocks.loadProgress.mockReset();
    mocks.loadProgress.mockResolvedValue({
      favorites: [], completed: [], lessons: [], recent: [], challenges: [],
      days: [], quiz: {}, checks: [], notes: {},
    });
    mocks.saveProgress.mockReset(); mocks.saveProgress.mockResolvedValue({ ok: true });
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); });

  it("preserves the open class through focus and 60-second check failures, then recovers", async () => {
    render(<Layout />); await settle();
    fireEvent.click(screen.getByRole("button", { name: "Round 1" }));
    mocks.fetchAccess.mockRejectedValue(new Error("offline"));
    fireEvent(window, new Event("focus")); await settle();
    await act(async () => { vi.advanceTimersByTime(60_000); });
    expect(mocks.fetchAccess).toHaveBeenCalledTimes(3);
    expect(screen.getByRole("button", { name: "Round 2" })).toBeInTheDocument();
    expect(mocks.navigate).not.toHaveBeenCalled();
    expect(localStorage.getItem(TOKEN_KEY)).toBe("a".repeat(48));
    mocks.fetchAccess.mockResolvedValue(approved);
    fireEvent(window, new Event("online")); await settle();
    expect(screen.getByRole("button", { name: "Round 2" })).toBeInTheDocument();
  });

  it("keeps initial connection failure gated and allows retry without email re-entry", async () => {
    mocks.fetchAccess.mockRejectedValue(new Error("offline"));
    render(<Layout />); await settle();
    expect(screen.queryByRole("button", { name: "Round 1" })).toBeNull();
    expect(mocks.navigate).not.toHaveBeenCalled();
    mocks.fetchAccess.mockResolvedValue(approved);
    fireEvent.click(screen.getByRole("button", { name: "Try again" })); await settle();
    expect(screen.getByRole("button", { name: "Round 1" })).toBeInTheDocument();
  });

  it("removes the class and redirects on confirmed revoked access, even after an outage", async () => {
    render(<Layout />); await settle();
    mocks.fetchAccess.mockRejectedValue(new Error("offline"));
    fireEvent(window, new Event("focus")); await settle();
    mocks.fetchAccess.mockResolvedValue(null);
    fireEvent(window, new Event("online")); await settle();
    expect(screen.queryByRole("button", { name: "Round 1" })).toBeNull();
    expect(mocks.navigate).toHaveBeenCalledWith({ to: "/access", replace: true });
  });

  it("redirects when no token exists without contacting the server", async () => {
    localStorage.removeItem(TOKEN_KEY);
    render(<Layout />); await settle();
    expect(mocks.fetchAccess).not.toHaveBeenCalled();
    expect(mocks.navigate).toHaveBeenCalledWith({ to: "/access", replace: true });
  });

  it("does not overlap focus and periodic checks", async () => {
    let resolve: ((value: Access | null) => void) | undefined;
    mocks.fetchAccess.mockImplementation(() => new Promise((done) => { resolve = done; }));
    render(<Layout />);
    fireEvent(window, new Event("focus"));
    await act(async () => { vi.advanceTimersByTime(60_000); });
    expect(mocks.fetchAccess).toHaveBeenCalledTimes(1);
    await act(async () => { resolve?.(approved); });
    expect(screen.getByRole("button", { name: "Round 1" })).toBeInTheDocument();
  });
});