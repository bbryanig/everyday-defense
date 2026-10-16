import { useCallback, useEffect, useState } from "react";

export const TOKEN_KEY = "kmt_access_token";

function read(key: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]");
  } catch {
    return [];
  }
}

/** Per-device list persisted in localStorage (favorites, completed, recent). */
export function useStoredList(name: "favorites" | "completed" | "recent") {
  const key = `kmt_${name}`;
  const [list, setList] = useState<string[]>([]);
  useEffect(() => {
    setList(read(key));
    const on = () => setList(read(key));
    window.addEventListener(`kmt-${name}`, on);
    return () => window.removeEventListener(`kmt-${name}`, on);
  }, [key, name]);
  const save = useCallback(
    (next: string[]) => {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(`kmt-${name}`));
    },
    [key, name],
  );
  const toggle = useCallback((id: string) => {
    const cur = read(key);
    save(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  }, [key, save]);
  const pushRecent = useCallback((id: string) => {
    save([id, ...read(key).filter((x) => x !== id)].slice(0, 8));
  }, [key, save]);
  return { list, has: (id: string) => list.includes(id), toggle, pushRecent };
}
