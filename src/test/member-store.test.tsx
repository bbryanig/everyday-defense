import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useStoredList } from "@/lib/member-store";

describe("per-device activity storage", () => {
  beforeEach(() => localStorage.clear());

  it("adds, retains after remount, and removes a favorite by its existing activity ID", () => {
    const id = "the-elbow-earmuff-challenge";
    const first = renderHook(() => useStoredList("favorites"));
    act(() => first.result.current.toggle(id));
    expect(first.result.current.has(id)).toBe(true);
    first.unmount();
    const restored = renderHook(() => useStoredList("favorites"));
    expect(restored.result.current.list).toEqual([id]);
    act(() => restored.result.current.toggle(id));
    expect(JSON.parse(localStorage.getItem("kmt_favorites") ?? "null")).toEqual([]);
  });

  it("preserves completion history and legacy IDs after remount", () => {
    const id = "sensei-says-muay-thai-edition";
    const first = renderHook(() => useStoredList("completed"));
    act(() => first.result.current.toggle(id));
    first.unmount();
    const restored = renderHook(() => useStoredList("completed"));
    expect(restored.result.current.has(id)).toBe(true);
    expect(JSON.parse(localStorage.getItem("kmt_completed") ?? "null")).toEqual([id]);
  });
});