import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  type?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description, canonicalPath, type = 'website' }) => {
  // Construct absolute URL (using window.location.origin for client-side demo)
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const canonicalUrl = canonicalPath ? `${origin}${canonicalPath}` : origin;

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default SEO;
