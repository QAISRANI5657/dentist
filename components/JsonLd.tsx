import { SITE } from "@/lib/constants";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: "US",
    },
    openingHoursSpecification: SITE.hours
      .filter((h) => !h.time.includes("Emergency"))
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day.split(" – ")[0],
        opens: "08:00",
        closes: "18:00",
      })),
    priceRange: "$$",
    image: `${SITE.url}/og-image.jpg`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
