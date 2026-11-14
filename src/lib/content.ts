import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export type Demo = { id: number; title: string; audio_url?: string | null };
export type Project = { id: number; title: string; description?: string | null; url?: string | null };
export type Skill = { id: number; name: string; category?: string | null };

// Shown until Supabase is connected (or if a request fails), so the site always has content.
export const fallbackDemos: Demo[] = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: `Demo ${String(i + 1).padStart(2, "0")}`,
}));

async function select<T>(table: "demos" | "projects" | "skills", fallback: T[]): Promise<T[]> {
  if (!supabase) return fallback;
  const { data, error } = await supabase.from(table).select("*").order("sort_order", { ascending: true });
  if (error || !data || data.length === 0) return fallback;
  return data as T[];
}

export const getDemos = () => select<Demo>("demos", fallbackDemos);
export const getProjects = () => select<Project>("projects", []);
export const getSkills = () => select<Skill>("skills", []);

// Renders the fallback first (so the static web export has content), then swaps in live data.
export function useContent<T>(load: () => Promise<T[]>, fallback: T[]): T[] {
  const [items, setItems] = useState<T[]>(fallback);
  useEffect(() => {
    let live = true;
    load()
      .then((rows) => live && setItems(rows))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [load]);
  return items;
}
