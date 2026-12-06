const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "09030040775";
export const site = {
  name: "PLANTGIRLNG",
  wordmark: "plantgirlng",
  tagline: "BOTANICAL WELLNESS & LIVING",
  timezone: "Africa/Lagos",
  consultationFormats: ["virtual", "in-person"] as const,
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "Plantgirlng97@gmail.com",
    phone: contactPhone,
    phoneInternational: "+" + contactPhone.replace(/\D/g, "").replace(/^0/, "234"),
    address: "",
    hours: "",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2349030040775",
  demo: process.env.NEXT_PUBLIC_DEMO_MODE !== "false",
};
