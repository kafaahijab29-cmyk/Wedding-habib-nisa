import { getSupabase } from "@/lib/supabase";

export type EventRecord = {
  id: string;
  slug: string;
  bride_name: string;
  groom_name: string;
  event_date: string;
  cover_image: string | null;
  max_photos_per_guest: number;
  is_active: boolean;
};

export async function getEventBySlug(slug: string): Promise<EventRecord | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("events")
    .select("id, slug, bride_name, groom_name, event_date, cover_image, max_photos_per_guest, is_active")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("Failed to load event:", error.message);
    return null;
  }
  return data as EventRecord | null;
}
