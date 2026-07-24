import React from 'react';
import { Helmet } from 'react-helmet-async';

export const SEO = ({ 
  title, 
  description, 
  canonicalUrl, 
  keywords, 
  author = "Genius Online Classes",
  ogType = "website",
  ogImage = "https://geniusclasses.com/og-image.jpg"
}) => {
  const siteTitle = title ? `${title} | Genius Online Classes` : 'Genius Online Classes | Transforming Dreams Into Success';
  const siteDescription = description || 'Premium online coaching for JEE, NEET, and Foundation. Learn from top educators with structured courses and comprehensive study material.';
  const siteUrl = canonicalUrl ? `https://geniusclasses.com${canonicalUrl}` : 'https://geniusclasses.com';

  return (
    <Helmet>
      {/* Basic Metadata */}
      <title>{siteTitle}</title>
      <meta name="description" content={siteDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content={author} />
      
      {/* Canonical Link */}
      <link rel="canonical" href={siteUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={ogImage} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={siteUrl} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Theme Color */}
      <meta name="theme-color" content="#2563EB" />
    </Helmet>
  );
};
