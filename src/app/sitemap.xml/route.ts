import { getAds } from '@/services/ads.service';

const URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:9002';

export async function GET() {
  const ads = await getAds();

  const adEntries = ads.map(({ id }) => `
    <url>
      <loc>${URL}/ad/${id.split('-')[0]}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>daily</changefreq>
      <priority>0.8</priority>
    </url>
  `).join('');

  const staticPages = [
    { loc: '', priority: '1.0', changefreq: 'weekly' },
    { loc: '/about', priority: '0.5', changefreq: 'monthly' },
    { loc: '/post-ad', priority: '0.7', changefreq: 'weekly' },
    { loc: '/login', priority: '0.6', changefreq: 'monthly' },
    { loc: '/signup', priority: '0.6', changefreq: 'monthly' },
    { loc: '/terms-of-service', priority: '0.3', changefreq: 'yearly' },
    { loc: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  ];

  const staticEntries = staticPages.map(page => `
    <url>
      <loc>${URL}${page.loc}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>${page.changefreq}</changefreq>
      <priority>${page.priority}</priority>
    </url>
  `).join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticEntries}
  ${adEntries}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
