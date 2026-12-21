import { createFileRoute, Link } from "@tanstack/react-router";
import { activities } from "@/lib/content";
import { useMemberState } from "@/lib/member-store";
import { seo } from "@/lib/seo";
import { ActivityCard } from "@/components/member/ActivityCard";
import { PageHeader } from "@/components/member/Bits";

export const Route = createFileRoute("/app/favorites")({
  head: () => ({ meta: seo("Favorites — PRACTICAL SELF-DEFENSE", "Activities you saved to practise again.") }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const { favorites } = useMemberState();
  const list = activities.filter((a) => favorites.includes(a.id));
  return (
    <div>
      <PageHeader title="Favorites">Activities you saved on this device.</PageHeader>
      {list.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">No favorites yet. Open any activity and tap "Add to favorites" — <Link to="/app/library" search={{}} className="text-accent-text underline">browse the library</Link>.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ActivityCard key={a.id} a={a} />)}</div>
      )}
    </div>
  );
}
