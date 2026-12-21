import { createFileRoute, Link } from "@tanstack/react-router";
import { activities } from "@/lib/activities";
import { useStoredList } from "@/lib/member-store";
import { ActivityCard } from "@/components/member/ActivityCard";

export const Route = createFileRoute("/app/favorites")({ component: FavoritesPage });

function FavoritesPage() {
  const fav = useStoredList("favorites");
  const done = useStoredList("completed");
  const list = activities.filter((a) => fav.has(a.id));
  return (
    <div>
      <h1 className="text-3xl">Favorite Drills</h1>
      <p className="mt-1 text-muted-foreground">Your go-to self-defense drills for adults, women, teens and kids, saved on this device.</p>
      {list.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">
          No favorites yet. Tap the heart on any drill or video — <Link to="/app/library" className="text-primary underline">Browse drills</Link>.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => <ActivityCard key={a.id} a={a} fav done={done.has(a.id)} />)}
        </div>
      )}
    </div>
  );
}
