import { createContext, useContext } from "react";
import type { Access } from "./access.functions";

export const AccessContext = createContext<Access | null>(null);
export function useAccess() {
  const a = useContext(AccessContext);
  if (!a) throw new Error("useAccess outside member area");
  return a;
}
