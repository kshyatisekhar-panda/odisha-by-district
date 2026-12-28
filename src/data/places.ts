import { getCollection, render } from 'astro:content';
import { districts, type District } from './districts';

export interface Place {
  name: string;
  /** Anchor of the place on its district page. */
  slug: string;
  district: District;
  href: string;
  /** Words from the place's description, so searching "Lingaraj" or "dolphin" finds it. */
  keywords: string[];
  /** The first paragraph of the place's description, as plain text. */
  summary: string;
}

// Common words that would only add noise to a search.
const STOP = new Set(
  'about above after again along also among around because been before being below between built called close could during every first from going great have here into just known later little local made many more most much near nearby never often other others over people place places really since small some still such than that their them then there these they this those through under until using very visit visitors water well were what when where which while whole with within without would years your'.split(' '),
);

/** The meaningful words in a place's description, used as search words. */
function wordsIn(text: string): string[] {
  const words = text.toLowerCase().match(/[a-z]{4,}/g) ?? [];
  return [...new Set(words.filter((w) => !STOP.has(w)))];
}

/** The first paragraph of a section, with Markdown links and emphasis removed. */
function firstParagraph(text: string): string {
  const para = text.trim().split(/\n\s*\n/)[0] ?? '';
  return para
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Splits a district guide into its ### sections, keyed by heading text. */
function sections(body: string): Map<string, string> {
  const out = new Map<string, string>();
  const parts = body.split(/^### /m).slice(1);
  for (const part of parts) {
    const [title, ...rest] = part.split('\n');
    out.set(title.trim(), rest.join('\n').split(/^## /m)[0]);
  }
  return out;
}

let cache: Place[] | undefined;

/** Every place in every district guide: the h3 headings under "Places to visit". */
export async function getPlaces(): Promise<Place[]> {
  if (cache) return cache;
  const entries = await getCollection('districts');
  const out: Place[] = [];
  for (const entry of entries) {
    const district = districts.find((d) => d.slug === entry.id);
    if (!district) continue;
    const { headings } = await render(entry);
    const text = sections(entry.body ?? '');
    let inPlaces = false;
    for (const h of headings) {
      if (h.depth === 2) inPlaces = h.text === 'Places to visit';
      else if (h.depth === 3 && inPlaces)
        out.push({
          name: h.text,
          slug: h.slug,
          district,
          href: `/districts/${district.slug}/#${h.slug}`,
          keywords: wordsIn(text.get(h.text) ?? ''),
          summary: firstParagraph(text.get(h.text) ?? ''),
        });
    }
  }
  cache = out;
  return out;
}

/** Looks up a place by its heading text and fails the build if it is missing, so links never break. */
export async function placeNamed(districtSlug: string, name: string): Promise<Place> {
  const p = (await getPlaces()).find((x) => x.district.slug === districtSlug && x.name === name);
  if (!p) throw new Error(`Place "${name}" not found in ${districtSlug}.md`);
  return p;
}
