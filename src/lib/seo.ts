export const SITE_URL = "https://sogrupos.com.br";
export const SITE_NAME = "Só Grupos TOP";

export interface MetaTagsProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  noindex?: boolean;
  nofollow?: boolean;
}

export function generateMetaTags({
  title,
  description,
  keywords,
  ogImage = `${SITE_URL}/og-image.jpg`,
  ogType = "website",
  canonical,
  noindex = false,
  nofollow = false,
}: MetaTagsProps) {
  return {
    title: `${title} | ${SITE_NAME}`,
    description: truncateText(description, 160),
    keywords,
    ogTitle: title,
    ogDescription: truncateText(description, 160),
    ogImage,
    ogType,
    ogUrl: canonical || SITE_URL,
    canonical: canonical || SITE_URL,
    robots: `${noindex ? 'noindex' : 'index'}, ${nofollow ? 'nofollow' : 'follow'}`,
  };
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

export function generateSchemaOrg(type: string, data: any) {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": type,
  };

  return {
    ...baseSchema,
    ...data,
  };
}

export function generateWebSiteSchema() {
  return generateSchemaOrg("WebSite", {
    name: SITE_NAME,
    url: SITE_URL,
    description: "Encontre os melhores grupos do WhatsApp, Telegram e Discord",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  });
}

export function generateArticleSchema(data: {
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
}) {
  return generateSchemaOrg("Article", {
    headline: data.headline,
    description: data.description,
    image: data.image,
    datePublished: data.datePublished,
    dateModified: data.dateModified || data.datePublished,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
  });
}

export function generateBlogPostingSchema(data: {
  headline: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  return generateSchemaOrg("BlogPosting", {
    headline: data.headline,
    image: data.image,
    datePublished: data.datePublished,
    dateModified: data.dateModified || data.datePublished,
    author: {
      "@type": "Person",
      name: data.author || "Equipe Só Grupos TOP",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
  });
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return generateSchemaOrg("BreadcrumbList", {
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  });
}
