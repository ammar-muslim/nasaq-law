export const dynamic = 'force-static';
import { services } from '../lib/services';
import { cases } from '../lib/cases';
import { articles } from '../lib/articles';
import { team } from '../lib/team';

const BASE = 'https://ammar-muslim.github.io/nasaq-law';

export default function sitemap() {
  const paths = [
    '',
    '/services',
    '/pricing',
    '/how-we-work',
    '/cases',
    '/team',
    '/insights',
    '/about',
    '/contact',
    '/careers',
    '/faq',
    '/privacy',
    ...services.map((s) => '/services/' + s.slug),
    ...cases.map((c) => '/cases/' + c.slug),
    ...articles.map((a) => '/insights/' + a.slug),
    ...team.map((t) => '/team/' + t.slug),
  ];
  return paths.map((p) => ({
    url: BASE + p + '/',
    lastModified: new Date('2026-12-15'),
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.7,
  }));
}
