import { createContext, useContext } from "react";

export type Branding = { gym_name: string; logo_url: string | null; primary_color: string | null; secondary_color: string | null };

export const BrandingContext = createContext<{ branding: Branding | null; setBranding: (b: Branding | null) => void }>({
  branding: null,
  setBranding: () => {},
});
export const useBranding = () => useContext(BrandingContext);
