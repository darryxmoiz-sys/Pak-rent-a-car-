import { cars } from '@/lib/data';
const base = 'https://pakrentacar.com'; // TODO: replace with the real domain
export default function sitemap() {
  const pages = ['', '/fleet', '/weddings', '/rates', '/tours', '/faq', '/reviews', '/about', '/contact'];
  return [...pages.map((p) => ({ url: base + p })), ...cars.map((c) => ({ url: `${base}/fleet/${c.slug}` }))];
}
