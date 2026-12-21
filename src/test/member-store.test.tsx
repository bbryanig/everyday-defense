import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { memberActions, setMemberStateScope, useMemberState } from "@/lib/member-store";

const ANONYMOUS_STATE_KEY = "psd_state_v1:anonymous";

describe("per-device activity storage", () => {
  beforeEach(() => {
    localStorage.clear();
    setMemberStateScope(null);
  });

  it("adds, retains after remount, and removes a favorite by its activity ID", () => {
    const id = "ad-001";
    const first = renderHook(() => useMemberState());
    act(() => memberActions.toggle("favorites", id));
    expect(first.result.current.favorites).toContain(id);
    first.unmount();
    const restored = renderHook(() => useMemberState());
    expect(restored.result.current.favorites).toEqual([id]);
    act(() => memberActions.toggle("favorites", id));
    expect(JSON.parse(localStorage.getItem(ANONYMOUS_STATE_KEY) ?? "null").favorites).toEqual([]);
  });

  it("preserves completion history and existing IDs after remount", () => {
    const id = "legacy-activity-id";
    const first = renderHook(() => useMemberState());
    act(() => memberActions.toggle("completed", id));
    first.unmount();
    const restored = renderHook(() => useMemberState());
    expect(restored.result.current.completed).toContain(id);
    expect(JSON.parse(localStorage.getItem(ANONYMOUS_STATE_KEY) ?? "null").completed).toEqual([id]);
  });
});
