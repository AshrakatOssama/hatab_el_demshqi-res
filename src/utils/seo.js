import { BRAND } from '../constants/brand';

export const buildPageTitle = (title) => `${title} | ${BRAND.name}`;

export const restaurantJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: `${BRAND.name} - ${BRAND.nameEn}`,
  alternateName: BRAND.nameEn,
  servesCuisine: ['Grilled Chicken', 'Charcoal Grill', 'Middle Eastern', 'Pizza', 'Sandwiches'],
  priceRange: '$',
  telephone: BRAND.phone,
  email: BRAND.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BRAND.address,
    addressCountry: 'PS',
  },
  url: BRAND.siteUrl,
  hasMap: BRAND.mapUrl,
};
