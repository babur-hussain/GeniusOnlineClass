import React from 'react';

export const JsonLd = ({ type, data }) => {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": type,
    ...data
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(baseSchema) }}
    />
  );
};

// Common Schema Presets
export const generateLocalBusinessSchema = () => ({
  name: "Genius Online Classes",
  image: "https://geniusclasses.com/logo.png",
  "@id": "https://geniusclasses.com",
  url: "https://geniusclasses.com",
  telephone: "+919876543210",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Education Hub, Sector 45",
    addressLocality: "New Delhi",
    postalCode: "110045",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.6139,
    longitude: 77.2090
  }
});
