import type { CSSProperties } from "react";
import type { Branding } from "./branding-context";

type ThemeVars = CSSProperties & Record<`--${string}`, string>;

function validColor(value?: string | null): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

/** Relative luminance (0 dark → 1 light) of a #rrggbb color. */
export function brandLuminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const [r = 0, g = 0, b = 0] = channels;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Choose the more legible foreground without changing the customer's chosen color. */
export function brandForeground(hex: string): string {
  return brandLuminance(hex) > 0.179 ? "var(--brand-dark-foreground)" : "var(--brand-light-foreground)";
}

/**
 * Accent color for text/icons on light surfaces. The customer's primary is kept
 * as-is unless it is too light to read on the light app background — then it is
 * darkened while keeping a hint of the chosen hue.
 */
export function brandAccentText(hex: string): string {
  return brandLuminance(hex) > 0.72 ? "color-mix(in srgb, var(--primary) 22%, var(--foreground))" : hex;
}

/** One palette for the actual app, its previews, and portalled controls. */
export function brandingTheme(branding: Branding | null): ThemeVars {
  const vars: ThemeVars = {};
  const primary = branding?.primary_color;
  const secondary = branding?.secondary_color;
  if (validColor(primary)) {
    vars["--primary"] = primary;
    vars["--primary-foreground"] = brandForeground(primary);
    vars["--ring"] = primary;
    vars["--accent-text"] = brandAccentText(primary);
    vars["--gold"] = primary;
  }
  if (validColor(secondary)) {
    vars["--ink"] = secondary;
    vars["--ink-foreground"] = brandForeground(secondary);
    vars["--ink-soft"] = "color-mix(in srgb, var(--ink) 85%, var(--ink-foreground))";
    vars["--background"] = "color-mix(in srgb, var(--ink) 2%, var(--brand-light-foreground))";
    vars["--card"] = "var(--background)";
    vars["--popover"] = "var(--background)";
    vars["--foreground"] = "var(--brand-dark-foreground)";
    vars["--card-foreground"] = "var(--foreground)";
    vars["--popover-foreground"] = "var(--foreground)";
    vars["--secondary"] = "color-mix(in srgb, var(--ink) 6%, var(--brand-light-foreground))";
    vars["--secondary-foreground"] = "var(--foreground)";
    vars["--muted"] = "var(--secondary)";
    vars["--muted-foreground"] = "color-mix(in srgb, var(--foreground) 70%, var(--background))";
    vars["--accent"] = "color-mix(in srgb, var(--primary) 12%, var(--background))";
    vars["--accent-foreground"] = "var(--foreground)";
    vars["--border"] = "color-mix(in srgb, var(--ink) 18%, var(--background))";
    vars["--input"] = "var(--border)";
    vars["--cream"] = "var(--secondary)";
    vars["--body"] = "var(--foreground)";
  }
  return vars;
}