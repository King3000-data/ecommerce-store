/** Storefront branding and demo settings, kept in one place so the shop can be renamed easily. */
export const site = {
  name: 'Vantrel',
  tagline: 'Everyday gear for getting out the door.',
  description:
    'Vantrel is a full-stack e-commerce demo: a Next.js storefront reading a headless admin API, with Stripe test-mode checkout.',
  freeShippingThreshold: 100,
  flatShipping: 8,
  testCard: '4242 4242 4242 4242',
  links: {
    portfolio: 'https://portfolio-jk-xi.vercel.app',
    storeRepo: 'https://github.com/King3000-data/ecommerce-store',
    adminRepo: 'https://github.com/King3000-data/ecommerce-admin',
    // Opens the admin's read-only demo store, no sign-in needed.
    admin: 'https://ecommerce-admin-project.vercel.app/ff8d9174-4e15-4d9b-8086-a43bff3ebabc',
  },
} as const;
