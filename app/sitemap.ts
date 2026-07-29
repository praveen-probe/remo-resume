import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://example.com', lastModified: new Date() },
    { url: 'https://example.com/about', lastModified: new Date() },
    { url: 'https://example.com/services', lastModified: new Date() },
    { url: 'https://example.com/industries', lastModified: new Date() },
    { url: 'https://example.com/pricing', lastModified: new Date() },
    { url: 'https://example.com/careers', lastModified: new Date() },
    { url: 'https://example.com/blog', lastModified: new Date() },
    { url: 'https://example.com/contact', lastModified: new Date() }
  ];
}
