import { getServerSupabase } from "./supabase";
import { fallbackProjects, fallbackTestimonials } from "./data";
import type { Project, Testimonial } from "./types";

export async function getProjects(): Promise<Project[]> {
  const sb = getServerSupabase();
  if (!sb) return fallbackProjects;
  const { data, error } = await sb
    .from("projects")
    .select("*")
    .order("featured", { ascending: false })
    .order("sort_order", { ascending: true });
  if (error || !data) return fallbackProjects;
  return data as Project[];
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const sb = getServerSupabase();
  if (!sb) return fallbackTestimonials;
  const { data, error } = await sb.from("testimonials").select("*").order("sort_order", { ascending: true });
  if (error || !data) return fallbackTestimonials;
  return data as Testimonial[];
}
