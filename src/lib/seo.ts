import type { Metadata } from 'next';
import type { Attraction } from '@/types/attraction';
import { SITE, TYPE_LABEL } from './constants';

export function attractionMetadata(a: Attraction): Metadata {
  const title = `${a.name}攻略 - ${a.tagline} | ${SITE.name}`;
  const description = `${a.name}（${a.region.province}·${a.region.city}）详细攻略：${a.tagline}。包含最佳游玩时间、交通指南、门票与预约、分日路线、打卡点、美食住宿与实用贴士。`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE.url}/attractions/${a.slug}/` },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${SITE.url}/attractions/${a.slug}/`,
      siteName: SITE.name,
      locale: SITE.locale,
      images: [{ url: a.cover.src, width: a.cover.width, height: a.cover.height, alt: a.cover.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [a.cover.src],
    },
  };
}

/** TouristAttraction 结构化数据 */
export function attractionJsonLd(a: Attraction) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: a.name,
    description: a.intro,
    url: `${SITE.url}/attractions/${a.slug}/`,
    image: [a.cover.src, ...a.gallery.map((g) => g.src)],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CN',
      addressRegion: a.region.province,
      addressLocality: a.region.city,
      streetAddress: a.region.address,
    },
    geo: { '@type': 'GeoCoordinates', latitude: a.geo.lat, longitude: a.geo.lng },
    openingHours: a.practical.openingHours,
    telephone: a.practical.contact,
    touristType: TYPE_LABEL[a.type],
    isAccessibleForFree: a.tickets.types.some((t) => t.price.includes('免费') || t.price === '¥0'),
  };
}
