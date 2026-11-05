import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ maybeSingle: vi.fn(), approvedMemberAccess: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    const builder = { inputValidator: () => builder, handler: (fn: unknown) => fn };
    return builder;
  },
}));
vi.mock("@/lib/members.server", () => ({
  getAdmin: async () => ({ from: () => ({ select: () => ({ eq: () => ({ maybeSingle: mocks.maybeSingle }) }) }) }),
  approvedMemberAccess: mocks.approvedMemberAccess,
}));
import { getAccess, type Access } from "@/lib/access.functions";
const verify = getAccess as unknown as (input: { data: { token: string } }) => Promise<Access | null>;
const input = { data: { token: "a".repeat(48) } };

describe("server member access verification", () => {
  beforeEach(() => vi.resetAllMocks());
  it("throws on member lookup outages instead of reporting denied access", async () => {
    mocks.maybeSingle.mockResolvedValue({ data: null, error: { message: "temporarily unavailable" } });
    await expect(verify(input)).rejects.toThrow("Could not verify member access");
    expect(mocks.approvedMemberAccess).not.toHaveBeenCalled();
  });
  it("returns denial for a successfully verified missing member", async () => {
    mocks.maybeSingle.mockResolvedValue({ data: null, error: null });
    await expect(verify(input)).resolves.toBeNull();
  });
  it("propagates purchase verification outages", async () => {
    mocks.maybeSingle.mockResolvedValue({ data: { id: "member", email: "coach@example.com", name: "Coach" }, error: null });
    mocks.approvedMemberAccess.mockRejectedValue(new Error("Could not verify purchases"));
    await expect(verify(input)).rejects.toThrow("Could not verify purchases");
  });
  it("returns denial for a member without any approved purchase", async () => {
    mocks.maybeSingle.mockResolvedValue({ data: { id: "member" }, error: null });
    mocks.approvedMemberAccess.mockResolvedValue({ flags: { has_basic: false, has_premium: false }, monthlyUpdates: false });
    await expect(verify(input)).resolves.toBeNull();
  });
});