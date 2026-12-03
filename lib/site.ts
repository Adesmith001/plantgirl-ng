export const site = {
  name: "PLANTGIRLNG",
  wordmark: "plantgirlng",
  tagline: "BOTANICAL WELLNESS & LIVING",
  timezone: "Africa/Lagos",
  consultationFormats: ["virtual", "in-person"] as const,
  contact: { email: "", phone: "", address: "", hours: "" },
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  demo: process.env.NEXT_PUBLIC_DEMO_MODE !== "false",
};
