import { Helmet } from "react-helmet-async";
import { absoluteUrl, siteConfig } from "../config/site";

type ArticleJsonLdProps = {
  headline: string;
  description: string;
  path: string;
  publishedTime?: string;
  image?: string;
};

export default function ArticleJsonLd({
  headline,
  description,
  path,
  publishedTime,
  image,
}: ArticleJsonLdProps) {
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : absoluteUrl(siteConfig.logoPath);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished: publishedTime,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: absoluteUrl("/"),
      jobTitle: siteConfig.seo.jobTitle,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
    image: imageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
