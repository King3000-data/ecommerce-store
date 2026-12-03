/** Storefront branding and demo settings, kept in one place so the shop can be renamed easily. */
export const site = {
  name: 'Waymark',
  tagline: 'Everyday gear for getting out the door.',
  description:
    'Waymark is a full-stack e-commerce demo: a Next.js storefront reading a headless admin API, with Stripe test-mode checkout.',
  freeShippingThreshold: 100,
  flatShipping: 8,
  testCard: '4242 4242 4242 4242',
  links: {
    portfolio: 'https://portfolio-jk-xi.vercel.app',
    storeRepo: 'https://github.com/King3000-data/ecommerce-store',
    adminRepo: 'https://github.com/King3000-data/ecommerce-admin',
    admin: 'https://ecommerce-admin-project.vercel.app',
  },
} as const;
