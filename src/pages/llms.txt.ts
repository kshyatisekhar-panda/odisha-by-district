import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { districts, divisions, districtsIn } from '../data/districts';
import { homeFaq } from '../data/faq';
import { foodGroups } from '../data/food';
import { worldHeritage, tentative, otherUnesco, protectedMonuments, asiEntries } from '../data/heritage';
import { author } from '../data/author';

// A plain text summary of the whole guide, following the llms.txt convention, so
// AI assistants can read what the site covers in one request.
export const GET: APIRoute = async ({ site }) => {
  const entries = new Map((await getCollection('districts')).map((e) => [e.id, e.data]));
  const url = (p: string) => new URL(p, site).href;

  const lines = [
    '# Odisha, district by district',
    '',
    '> A travel guide to all 30 districts of Odisha, a state on the east coast of India: the places worth visiting in each district, their history, the best time to go and how to get there.',
    '',
    `A personal, independent travel project, written from personal travels and reading, with personal opinions. Nothing is sponsored and there are no affiliate links. Feedback: ${author.email}`,
    '',
    '## Odisha in brief',
    '',
    ...homeFaq.map((f) => `- ${f.q} ${f.a}`),
    '',
    ...divisions.flatMap((v) => [
      `## ${v.name} (seat at ${v.seat})`,
      '',
      ...districtsIn(v.id).map((d) => {
        const e = entries.get(d.slug);
        return `- [${d.name}](${url(`/districts/${d.slug}/`)}): ${e?.intro ?? `District in the ${v.name}.`}`;
      }),
      '',
    ]),
    `## Food ([full page](${url('/food/')}))`,
    '',
    ...foodGroups.flatMap((g) => g.dishes.map((d) => `- ${d.name} (${g.title.toLowerCase()}): ${d.text}`)),
    '',
    `## Heritage ([full page](${url('/heritage/')}))`,
    '',
    ...[...worldHeritage, ...tentative, ...otherUnesco].map((h) => `- ${h.name} (${h.status}, ${h.year}): ${h.text}`),
    `- Protected monuments: the Archaeological Survey of India lists ${asiEntries} in Odisha, in ${protectedMonuments.length} districts.`,
    '',
    `## Nature: waterfalls, hills and forests ([full page](${url('/nature/')}))`,
    '',
    '## Pages',
    '',
    `- [Home: map of all ${districts.length} districts](${url('/')})`,
    `- [Sitemap](${url('/sitemap.xml')})`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
