// /site.config.ts
export const site = {
  brand: "FreshAgro",
  baseUrl: "https://freshagro.co.ke",
  metaTitle: "FreshAgro · Potatoes & Oranges · Nairobi",
  metaDescription:
    "Farm-fresh produce in Nairobi. Currently promoting seasonal Potatoes 🥔. Order Potatoes & Oranges on WhatsApp for same-day delivery.",
  address: "Nairobi, Kenya",
  contact: {
    phone: "+254 722 881421",
    email: "hello@freshagro.co.ke",
    whatsapp: "254748699460",
  },
} as const;

export type Site = typeof site;
