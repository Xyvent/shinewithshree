import { Helmet } from "react-helmet-async";
import { absoluteUrl, siteConfig } from "../config/site";

type PageMetaProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  imageAlt?: string;
};

export default function PageMeta({
  title,
  description,
  path = "/",
  image,
  type = "website",
  publishedTime,
  imageAlt,
}: PageMetaProps) {
  const pageTitle = title ?? siteConfig.seo.defaultTitle;
  const pageDescription =
    description ?? (path === "/" ? siteConfig.seo.homeOgDescription : siteConfig.seo.defaultDescription);
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : absoluteUrl(siteConfig.logoPath);
  const alt = imageAlt ?? `${siteConfig.name} — ${siteConfig.seo.jobTitle}`;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={url} />
      <link
        rel="alternate"
        type="application/rss+xml"
        title={siteConfig.brandFull}
        href={absoluteUrl("/feed.xml")}
      />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteConfig.brandFull} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={alt} />

      <meta name="twitter:card" content={siteConfig.seo.twitterCard} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {type === "article" && publishedTime ? (
        <>
          <meta property="article:published_time" content={publishedTime} />
          <meta property="article:author" content={siteConfig.name} />
        </>
      ) : null}
    </Helmet>
  );
}
