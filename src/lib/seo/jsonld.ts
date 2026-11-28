export interface LocalBusinessJsonLdOptions {
  name: string;
  url: string;
  logo: string;
  telephone: string;
  email: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  geo?: {
    latitude: number;
    longitude: number;
  };
  openingHours?: string[];
  sameAs?: string[];
}

export function buildLocalBusinessJsonLd(options: LocalBusinessJsonLdOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: options.name,
    url: options.url,
    logo: options.logo,
    telephone: options.telephone,
    email: options.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: options.address.streetAddress,
      addressLocality: options.address.addressLocality,
      addressRegion: options.address.addressRegion,
      addressCountry: options.address.addressCountry,
    },
    ...(options.geo && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: options.geo.latitude,
        longitude: options.geo.longitude,
      },
    }),
    ...(options.openingHours && {
      openingHoursSpecification: options.openingHours.map((hours) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      })),
    }),
    ...(options.sameAs && { sameAs: options.sameAs }),
  };
}

export function buildArticleJsonLd(article: {
  title: string;
  excerpt: string;
  coverImageUrl: string;
  slug: string;
  publishedAt?: Date | null;
  updatedAt: Date;
  authorName?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImageUrl,
    datePublished: article.publishedAt ? article.publishedAt.toISOString() : undefined,
    dateModified: article.updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: article.authorName || "CATWALL Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "CATWALL Construction & Interiors",
      logo: {
        "@type": "ImageObject",
        url: "https://catwall.com.np/images/logo.png",
      },
    },
  };
}
