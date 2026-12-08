// One "stream" entry per post, project or learning map, used by the dated
// timeline on the home page, /blog/ and /projects/ (components/Stream.astro).
import { getCollection } from 'astro:content';
import { T, type Bi } from '../data/profile';
import { topics } from '../data/topics';
import { ui } from '../i18n/ui';
import { postUrl, category, projectHref, projectHasPage, type Post, type Project } from './content';

export type Entry = {
  key: string;
  date: Date;
  kind: Bi;
  title: string | Bi;
  desc?: string | Bi;
  tags?: string[];
  href?: string;
  external?: boolean;
  topic?: string;
  lang?: 'zh' | 'en';
  twin?: boolean;   // a translation exists: show only the version matching the 中文/EN switch
  bi?: boolean;     // title/description are given in both languages
  wip?: boolean;
  yearOnly?: boolean;   // exact month/day unknown: show only the year
};

export const fromPost = (p: Post): Entry => ({
  key: `p-${p.id}`, date: p.data.date, kind: ui.stream.kinds[category(p)],
  title: p.data.title, desc: p.data.description, href: postUrl(p),
  topic: p.data.topic, lang: p.data.lang, twin: Boolean(p.data.translation),
});

export const fromProject = (p: Project): Entry => ({
  key: `j-${p.id}`, date: p.data.date, kind: ui.stream.kinds.project,
  title: p.data.titleEn ? T(p.data.titleEn, p.data.title) : p.data.title,
  desc: p.data.descriptionEn ? T(p.data.descriptionEn, p.data.description) : p.data.description,
  bi: Boolean(p.data.descriptionEn), tags: p.data.tags,
  href: p.data.status === 'wip' ? undefined : projectHref(p), external: !projectHasPage(p),
  topic: p.data.topic, lang: p.data.lang, wip: p.data.status === 'wip', yearOnly: p.data.yearOnly,
});

export async function mapEntries(): Promise<Entry[]> {
  const maps = await getCollection('topicMaps');
  return maps.filter((m) => m.data.updated).map((m) => {
    const t = topics.find((x) => x.id === m.id)!;
    return {
      key: `m-${m.id}`, date: m.data.updated!, kind: ui.stream.kinds.map, title: t.name,
      desc: m.data.coreEn ? T(m.data.coreEn, m.data.core) : m.data.core, bi: Boolean(m.data.coreEn),
      href: `/topics/${m.id}/`, topic: m.id, lang: m.data.lang,
    };
  });
}

export const newestFirst = (a: Entry, b: Entry) => b.date.valueOf() - a.date.valueOf() || a.key.localeCompare(b.key);
