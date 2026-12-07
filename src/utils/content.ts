import { getCollection, type CollectionEntry } from 'astro:content';
import type { Category } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;

// Drafts are visible in `npm run dev`, hidden on the live site.
const visible = (d: { draft: boolean }) => import.meta.env.DEV || !d.draft;

export const category = (p: Post) => p.id.split('/')[0] as Category;
export const postUrl = (p: Post) => `/blog/${p.id}/`;

export async function getPosts(cat?: Category) {
  const all = await getCollection('blog', (p) => visible(p.data));
  return all
    .filter((p) => !cat || category(p) === cat)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const all = await getCollection('projects', (p) => visible(p.data));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const projectHasPage = (p: Project) => Boolean(p.data.embed || p.body?.trim());
export const projectHref = (p: Project) =>
  projectHasPage(p) ? `/projects/${p.id}/` : p.data.link;

export const tagSlug = (t: string) => t.toLowerCase().trim().replace(/\s+/g, '-');

export async function getTags() {
  const counts = new Map<string, number>();
  for (const p of await getPosts()) for (const t of p.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

// Rough reading time: ~400 Chinese characters or ~220 English words per minute.
export function readingMinutes(text = '') {
  const cjk = (text.match(/[㐀-鿿]/g) ?? []).length;
  const words = text.replace(/[㐀-鿿]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 400 + words / 220));
}

export const fmtDate = (d: Date) => d.toISOString().slice(0, 10);

// ── Topics, library, travel ─────────────────────────────────
export type TopicMap = CollectionEntry<'topicMaps'>;
export type LibraryItem = CollectionEntry<'library'>;
export type Trip = CollectionEntry<'travel'>;

export async function getTopicMap(id: string) {
  return (await getCollection('topicMaps')).find((m) => m.id === id);
}

export async function getLibrary() {
  return (await getCollection('library', (b) => visible(b.data))).sort(
    (a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0) || a.data.title.localeCompare(b.data.title),
  );
}

export async function getTrips() {
  return (await getCollection('travel', (t) => visible(t.data))).sort((a, b) => b.data.month.valueOf() - a.data.month.valueOf());
}

export const fmtMonth = (d: Date) => d.toISOString().slice(0, 7);
