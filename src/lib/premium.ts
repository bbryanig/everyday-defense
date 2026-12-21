import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPremiumContent } from "./access.functions";
import { useAccess } from "./access-context";
import { basicActivityDetails, type ActivityDetail } from "./content";
import { TOKEN_KEY } from "./member-store";

/** Premium records are fetched only after the server confirms a Premium purchase. */
export function usePremiumContent() {
  const access = useAccess();
  const load = useServerFn(getPremiumContent);
  return useQuery({
    queryKey: ["premium-content", access.email],
    enabled: access.premium,
    staleTime: Infinity,
    queryFn: async () => (await load({ data: { token: localStorage.getItem(TOKEN_KEY) ?? "" } })) ?? null,
  });
}

export function useActivityDetail(id: string): { detail: ActivityDetail | undefined; loading: boolean } {
  const premium = usePremiumContent();
  const basic = basicActivityDetails[id];
  if (basic) return { detail: basic, loading: false };
  return { detail: premium.data?.details[id], loading: premium.isLoading };
}
