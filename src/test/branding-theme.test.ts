import { describe, expect, it } from "vitest";
import { brandingTheme, brandForeground, brandAccentText } from "@/lib/branding-theme";

describe("customer branding palette", () => {
  it("applies both chosen colors without discarding light colors", () => {
    const theme = brandingTheme({ gym_name: "Test Gym", logo_url: null, primary_color: "#ffffff", secondary_color: "#00703c" });
    expect(theme["--primary"]).toBe("#ffffff");
    expect(theme["--ink"]).toBe("#00703c");
    expect(theme["--ring"]).toBe("#ffffff");
    expect(theme["--accent-text"]).toBe("color-mix(in srgb, var(--primary) 22%, var(--foreground))");
  });
  it("selects readable text for light and dark panels", () => {
    expect(brandForeground("#ffffff")).toBe("var(--brand-dark-foreground)");
    expect(brandForeground("#111111")).toBe("var(--brand-light-foreground)");
  });
  it("keeps the chosen primary as accent text when it reads on a light background", () => {
    expect(brandAccentText("#e5312b")).toBe("#e5312b");
    expect(brandAccentText("#ffffff")).toBe("color-mix(in srgb, var(--primary) 22%, var(--foreground))");
  });
  it("preserves the default palette without saved branding or with invalid colors", () => {
    expect(brandingTheme(null)).toEqual({});
    expect(brandingTheme({ gym_name: "Test Gym", logo_url: null, primary_color: "invalid", secondary_color: "" })).toEqual({});
  });
});