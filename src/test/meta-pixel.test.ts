import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { META_PIXEL_ID, loadMetaPixel } from "@/lib/meta-pixel";

const BASE_SCRIPT_ID = "meta-pixel-base";

function stubTrace(body: string, ok = true) {
  const fetchMock = vi.fn(async () => ({
    ok,
    status: ok ? 200 : 500,
    text: async () => body,
  }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function resetPixelState() {
  window.sessionStorage.clear();
  delete (window as Window & { __psdMetaPixelLoaded?: boolean }).__psdMetaPixelLoaded;
  delete (window as Window & { fbq?: unknown }).fbq;
  delete (window as Window & { _fbq?: unknown })._fbq;
  document.getElementById(BASE_SCRIPT_ID)?.remove();
}

beforeEach(resetPixelState);
afterEach(() => vi.unstubAllGlobals());

describe("Meta Pixel installation", () => {
  it("uses the pixel ID the owner supplied", () => {
    expect(META_PIXEL_ID).toBe("1146926887691281");
  });

  it("loads the tag and reports a page view outside consent regions", async () => {
    stubTrace("fl=1\nh=localhost\nloc=US\n");

    await expect(loadMetaPixel()).resolves.toBe(true);

    const script = document.getElementById(BASE_SCRIPT_ID);
    expect(script?.getAttribute("src")).toBe("https://connect.facebook.net/en_US/fbevents.js");

    const queue = (window as Window & { fbq?: { queue?: unknown[][] } }).fbq?.queue ?? [];
    expect(queue[0]).toEqual(["init", "1146926887691281", {}, { agent: "lovable" }]);
    expect(queue.some((args) => args[0] === "track" && args[1] === "PageView")).toBe(true);
  });

  it("keeps the tag off in a consent region", async () => {
    stubTrace("fl=1\nh=localhost\nloc=DE\n");

    await expect(loadMetaPixel()).resolves.toBe(false);

    expect(document.getElementById(BASE_SCRIPT_ID)).toBeNull();
    expect((window as Window & { fbq?: unknown }).fbq).toBeUndefined();
  });

  it("keeps the tag off when the region lookup fails", async () => {
    stubTrace("", false);

    await expect(loadMetaPixel()).resolves.toBe(false);

    expect(document.getElementById(BASE_SCRIPT_ID)).toBeNull();
  });

  it("keeps the tag off when the lookup answers for another host", async () => {
    stubTrace("h=evil.example\nloc=US\n");

    await expect(loadMetaPixel()).resolves.toBe(false);

    expect(document.getElementById(BASE_SCRIPT_ID)).toBeNull();
  });

  it("looks the region up once per page visit", async () => {
    const fetchMock = stubTrace("h=localhost\nloc=US\n");

    await expect(loadMetaPixel()).resolves.toBe(true);
    delete (window as Window & { __psdMetaPixelLoaded?: boolean }).__psdMetaPixelLoaded;
    await expect(loadMetaPixel()).resolves.toBe(true);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
